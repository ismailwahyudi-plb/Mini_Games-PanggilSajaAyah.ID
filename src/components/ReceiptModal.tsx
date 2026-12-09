import React from 'react';
import { RazettaAvatar } from './Characters';

interface ReceiptModalProps {
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#3B2A20]/45 p-3 compact-landscape:p-2 tall-landscape:p-4 animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
    >
      <div className="relative w-full max-w-md compact-landscape:max-w-lg max-h-[94dvh] overflow-y-auto rounded-3xl compact-landscape:rounded-2xl bg-[#FFFDF8] border-4 border-[#F59E0B] shadow-2xl p-4 compact-landscape:p-3.5 tall-landscape:p-6 text-[#3B2A20]">
        {/* Header with Razetta */}
        <div className="flex items-center gap-3 compact-landscape:gap-2.5 mb-3.5 compact-landscape:mb-2 tall-landscape:mb-4">
          <RazettaAvatar className="w-12 h-12 compact-landscape:w-10 compact-landscape:h-10 tall-landscape:w-14 tall-landscape:h-14 shrink-0" />
          <div>
            <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-bold text-[#B45309]">
              Kaca Pembesar Razetta
            </p>
            <h2
              id="receipt-modal-title"
              className="font-display text-lg compact-landscape:text-base tall-landscape:text-xl font-extrabold text-[#3B2A20]"
            >
              Struk Martabak Manis!
            </h2>
          </div>
        </div>

        {/* Storybook Paper Receipt */}
        <div className="bg-white border-2 border-dashed border-[#D97706] rounded-2xl compact-landscape:rounded-xl p-4 compact-landscape:p-3 tall-landscape:p-5 mb-4 compact-landscape:mb-2.5 tall-landscape:mb-5 shadow-inner font-medium">
          <div className="text-center border-b-2 border-dashed border-[#FDE68A] pb-2.5 compact-landscape:pb-1.5 tall-landscape:pb-3 mb-2.5 compact-landscape:mb-2 tall-landscape:mb-3">
            <p className="font-display text-base compact-landscape:text-sm tall-landscape:text-lg font-extrabold text-[#B45309]">
              MARTABAK MANIS CERIA
            </p>
            <p className="text-xs compact-landscape:text-[11px] text-[#785A46]">Jl. Keluarga Bahagia No. 7</p>
          </div>
          <div className="space-y-1.5 tall-landscape:space-y-2 text-xs tall-landscape:text-sm text-[#3B2A20]">
            <div className="flex justify-between gap-2">
              <span>1x Martabak Cokelat Keju</span>
              <span className="font-bold tabular-nums shrink-0">Rp 35.000</span>
            </div>
            <div className="flex justify-between gap-2 text-[#785A46] text-xs">
              <span>Pembeli</span>
              <span className="font-bold text-[#3B2A20]">Ayah Ismail</span>
            </div>
          </div>
          <div className="mt-3 compact-landscape:mt-2 tall-landscape:mt-4 pt-2.5 compact-landscape:pt-2 tall-landscape:pt-3 border-t-2 border-dashed border-[#FDE68A] bg-[#FEF3C7] rounded-xl p-2.5 compact-landscape:p-2 tall-landscape:p-3 text-center">
            <p className="text-xs compact-landscape:text-[11px] font-bold text-[#B45309] mb-0.5 tall-landscape:mb-1">
              Catatan Kecil di Bawah Struk:
            </p>
            <p className="text-sm compact-landscape:text-xs tall-landscape:text-sm font-extrabold text-[#78350F]">
              &ldquo;Kotak martabak ditaruh di dekat TV ya!&rdquo;
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 compact-landscape:py-2 tall-landscape:py-3.5 px-5 tall-landscape:px-6 min-h-[46px] compact-landscape:min-h-[38px] rounded-2xl compact-landscape:rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white font-display text-base compact-landscape:text-sm tall-landscape:text-lg font-bold shadow-md transition-transform cursor-pointer leading-snug"
        >
          Aha! Cek Kotak Martabak Dekat TV!
        </button>
      </div>
    </div>
  );
};
