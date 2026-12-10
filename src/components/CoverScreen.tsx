import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrickStudMark, CoverDioramaVisual } from './BrickArtwork';

interface CoverScreenProps {
  onStartQuest: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({ onStartQuest }) => {
  return (
    <div className="min-h-screen w-full bg-[#F5C900] text-[#202020] stud-pattern-yellow flex flex-col justify-between overflow-x-hidden">
      {/* Top independent brand row */}
      <header className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrickStudMark className="w-9 h-9 shrink-0" />
          <span className="font-display font-extrabold tracking-tight text-lg sm:text-xl whitespace-nowrap">
            LEGO — BRICK QUEST
          </span>
        </div>
        <span className="hidden sm:inline-block text-xs font-semibold tracking-wide text-[#202020]/75 whitespace-nowrap">
          INDEPENDENT CONCEPT EXPERIENCE
        </span>
      </header>

      {/* Main focal hero split */}
      <main className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-6 sm:py-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#202020]/80">
              One pile of bricks. Endless possibilities.
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.4vw,3.7rem)] leading-[1.06] tracking-tight text-[#202020] [text-wrap:balance]">
              Your next great build starts here.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#202020]/90 max-w-[46ch]">
              Pick a building challenge, grab the bricks you already have, and bring a new world to life on your table.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onStartQuest}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[52px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-base tracking-wide hover:bg-[#E2231A] active:scale-[0.99] transition-all duration-150 shadow-[0_6px_0_0_rgba(32,32,32,0.25)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020] whitespace-nowrap"
              >
                <span>START YOUR QUEST</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <span className="text-sm font-medium text-[#202020]/80 text-center sm:text-left">
                No sign-up needed · Start right away
              </span>
            </div>
          </div>

          {/* Right Brick-Built World Photo Column */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="w-full">
              <CoverDioramaVisual />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Disclaimer Bar */}
      <footer className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-5 border-t border-[#202020]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="text-xs font-bold tracking-wider uppercase text-[#202020]/85">
          INDEPENDENT CONCEPT EXPERIENCE · NOT AFFILIATED WITH LEGO.
        </p>
        <p className="text-xs text-[#202020]/75">
          Creative building prompts for your physical brick collection
        </p>
      </footer>
    </div>
  );
};
