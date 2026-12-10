import React from 'react';
import { X, Compass, Hammer, Camera, ShieldCheck } from 'lucide-react';

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#202020]/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
    >
      <div className="w-full max-w-xl bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 shadow-2xl p-6 sm:p-8 my-auto space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
              Builder Guide
            </p>
            <h2 id="help-title" className="font-display font-extrabold text-2xl text-[#202020] mt-1">
              How Brick Quest Works
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help"
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#202020]/12 hover:bg-[#202020]/5 cursor-pointer"
          >
            <X className="w-5 h-5 text-[#202020]" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#F5C900] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-[#202020]" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-[#202020]">1. Explore Challenges or Create My Quest</h3>
              <p className="text-sm text-[#777777] mt-0.5">
                Pick a challenge in Explore or answer seven quick questions in Create Quest tailored to your bricks, time, and skill level.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#0055BF] flex items-center justify-center shrink-0">
              <Hammer className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-[#202020]">2. Start Building With Your Bricks</h3>
              <p className="text-sm text-[#777777] mt-0.5">
                Every quest is an open creative prompt—not step-by-step instructions. Swap in any colours or pieces from your own pile.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#237841] flex items-center justify-center shrink-0">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-[#202020]">3. Reveal My Build &amp; Save to My Builds</h3>
              <p className="text-sm text-[#777777] mt-0.5">
                When you finish, tap Reveal My Build to name your creation, add notes, pick a date, and optionally attach a photo.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#202020]/10 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#202020]">
            <ShieldCheck className="w-4 h-4 text-[#237841]" />
            <span>Private & Local on This Device</span>
          </div>
          <p className="text-xs text-[#777777] leading-relaxed">
            There are no public profiles, chat, ads, or cloud accounts. Your quests, notes, and photos stay only inside this browser—not synced across devices—and uploaded photos are never scanned or analysed.
          </p>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#202020]/70 pt-1">
            INDEPENDENT CONCEPT EXPERIENCE · NOT AFFILIATED WITH LEGO.
          </p>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] transition-colors cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
