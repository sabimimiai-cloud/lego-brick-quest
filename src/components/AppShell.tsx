import React from 'react';
import {
  Home,
  Compass,
  PlusSquare,
  Images,
  ClipboardList,
  User,
  Search,
  HelpCircle,
} from 'lucide-react';
import { AppTab, ExperienceMode } from '../types/brickQuest';
import { BrickStudMark } from './BrickArtwork';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onQuickSearch: () => void;
  onOpenHelp: () => void;
  experienceMode: ExperienceMode;
  activeQuestCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppTab; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', shortLabel: 'Explore', icon: Compass },
  { id: 'create', label: 'Create Quest', shortLabel: 'Create', icon: PlusSquare },
  { id: 'builds', label: 'My Builds', shortLabel: 'Builds', icon: Images },
  { id: 'quests', label: 'My Quests', shortLabel: 'Quests', icon: ClipboardList },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', icon: User },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  onQuickSearch,
  onOpenHelp,
  experienceMode,
  activeQuestCount,
  children,
}) => {
  const modeLabel: Record<ExperienceMode, string> = {
    kids: 'Kids',
    teen: 'Teen',
    adult: 'Adult',
    family: 'Family',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#202020] overflow-x-hidden">
      {/* Sticky Top Header (Desktop/Tablet 64px, Mobile compact 48px) */}
      <header className="sticky top-0 z-30 bg-[#FFFDF5]/95 backdrop-blur-md border-b border-[#202020]/10">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055BF] rounded-lg py-1"
          >
            <BrickStudMark className="w-7 h-7 shrink-0" />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#202020] whitespace-nowrap">
              BRICK QUEST
            </span>
          </button>

          {/* Zone 2: Desktop & Tablet Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-2 text-sm font-display font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055BF] ${
                    isActive
                      ? 'text-[#202020]'
                      : 'text-[#777777] hover:text-[#202020]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'quests' && activeQuestCount > 0 && (
                    <span className="ml-1.5 text-xs font-mono tabular-nums text-[#E2231A]">
                      ({activeQuestCount})
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[#F5C900]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Utility & Primary Quick Action */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onQuickSearch}
              aria-label="Search challenges"
              title="Search challenges"
              className="min-h-[40px] min-w-[40px] px-2.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold text-[#202020]/80 hover:bg-[#202020]/6 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              aria-label="How Brick Quest works"
              title="Builder guide"
              className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#202020]/80 hover:bg-[#202020]/6 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className="md:hidden min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#202020] hover:bg-[#202020]/6 transition-colors cursor-pointer"
              aria-label={`Profile (${modeLabel[experienceMode]} mode)`}
            >
              <User className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className="hidden sm:inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-lg bg-[#202020]/6 hover:bg-[#202020]/10 text-xs font-display font-bold text-[#202020] transition-colors cursor-pointer whitespace-nowrap"
              title="Change age & experience mode"
            >
              {modeLabel[experienceMode]} Mode
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12">
        {children}
      </main>

      {/* Quiet Footer (Desktop/Tablet) */}
      <footer className="hidden md:block border-t border-[#202020]/10 bg-[#FFFDF5]">
        <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-8 py-5 flex items-center justify-between gap-4 text-xs text-[#777777]">
          <span className="font-semibold text-[#202020]/75">
            INDEPENDENT CONCEPT EXPERIENCE · NOT AFFILIATED WITH LEGO.
          </span>
          <span>LEGO — BRICK QUEST · Private &amp; Saved Locally on This Browser</span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar (56px height, 5 primary destinations) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF5]/95 backdrop-blur-md border-t border-[#202020]/12"
      >
        <div className="grid grid-cols-5 h-14">
          {NAV_ITEMS.filter((item) => item.id !== 'profile').map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] relative cursor-pointer transition-colors ${
                  isActive ? 'text-[#202020]' : 'text-[#777777]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-3 right-3 h-[3px] rounded-b-full bg-[#F5C900]"
                  />
                )}
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-display font-bold mt-0.5 whitespace-nowrap">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
