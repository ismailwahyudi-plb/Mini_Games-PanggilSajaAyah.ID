import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../utils/sound';

interface VendorDocument extends Document {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface VendorElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

interface VendorNavigator extends Navigator {
  standalone?: boolean;
}

type LockableScreenOrientation = {
  lock?: (orientation: 'landscape' | 'portrait' | 'any') => Promise<void>;
};

function detectBrowserFullscreenSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  // Hide fullscreen button if already running as an installed standalone/fullscreen app
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    Boolean((window.navigator as VendorNavigator).standalone);

  if (isStandalone) {
    return false;
  }

  const doc = document as VendorDocument;
  const root = document.documentElement as VendorElement;

  const hasEnabledFlag = Boolean(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
  const hasRequestMethod =
    typeof root.requestFullscreen === 'function' ||
    typeof root.webkitRequestFullscreen === 'function';

  return hasEnabledFlag && hasRequestMethod;
}

function readIsFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as VendorDocument;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

export function useFullscreen() {
  const [canFullscreen, setCanFullscreen] = useState<boolean>(() => detectBrowserFullscreenSupport());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => readIsFullscreen());

  useEffect(() => {
    const syncState = () => {
      setIsFullscreen(readIsFullscreen());
      setCanFullscreen(detectBrowserFullscreenSupport());
    };

    document.addEventListener('fullscreenchange', syncState);
    document.addEventListener('webkitfullscreenchange', syncState);

    const standaloneQuery = window.matchMedia?.('(display-mode: standalone)');
    standaloneQuery?.addEventListener?.('change', syncState);

    return () => {
      document.removeEventListener('fullscreenchange', syncState);
      document.removeEventListener('webkitfullscreenchange', syncState);
      standaloneQuery?.removeEventListener?.('change', syncState);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    soundEngine.playPop();
    const doc = document as VendorDocument;
    const root = document.documentElement as VendorElement;

    try {
      if (!readIsFullscreen()) {
        if (typeof root.requestFullscreen === 'function') {
          await root.requestFullscreen();
        } else if (typeof root.webkitRequestFullscreen === 'function') {
          await root.webkitRequestFullscreen();
        }

        // Gently prefer 16:9 landscape on mobile browsers that allow orientation lock in fullscreen
        try {
          const orientation = window.screen?.orientation as LockableScreenOrientation | undefined;
          await orientation?.lock?.('landscape');
        } catch {
          // Orientation lock is optional and unsupported on desktop/iOS
        }
      } else {
        if (typeof doc.exitFullscreen === 'function') {
          await doc.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
      }
    } catch {
      // Gracefully ignore blocked fullscreen requests (e.g., restricted sandbox)
    }
  }, []);

  return { canFullscreen, isFullscreen, toggleFullscreen };
}
