import React from 'react';
import { ArrowRight, Play, Plus, Award, Layers, Sparkles } from 'lucide-react';
import { CATEGORIES, CATEGORY_LIST } from '../data/catalog';
import { BuildCreation, CategoryId, Quest, UserProfile } from '../types/brickQuest';
import { computeRealStreak, formatDisplayDate } from '../utils/storage';
import { BuildPlaceholderIllustration, CategoryThumbnail } from './BrickArtwork';

interface HomeDashboardProps {
  profile: UserProfile;
  activeQuest: Quest | null;
  completedCount: number;
  todaysSampleQuest: Quest;
  latestBuilds: BuildCreation[];
  onCreateQuest: () => void;
  onExploreAll: () => void;
  onExploreCategory: (category: CategoryId) => void;
  onResumeActiveQuest: (quest: Quest) => void;
  onOpenQuestBrief: (quest: Quest) => void;
  onOpenBuildsGallery: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  activeQuest,
  completedCount,
  todaysSampleQuest,
  latestBuilds,
  onCreateQuest,
  onExploreAll,
  onExploreCategory,
  onResumeActiveQuest,
  onOpenQuestBrief,
  onOpenBuildsGallery,
}) => {
  const realStreak = computeRealStreak(profile.activeDays);

  const milestones: { label: string; achieved: boolean }[] = [
    { label: 'First Quest Completed', achieved: completedCount >= 1 },
    { label: 'First Build Saved', achieved: latestBuilds.length >= 1 },
    { label: 'Three-Quest Explorer', achieved: completedCount >= 3 },
  ];

  const activeProgress = activeQuest
    ? Math.round(
        (activeQuest.checklist.filter((c) => c.done).length /
          Math.max(activeQuest.checklist.length, 1)) *
          100
      )
    : 0;

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-[#F5C900] stud-pattern-yellow border border-[#202020]/12 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#202020]/75">
              Welcome back, {profile.displayName}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-tight text-[#202020] [text-wrap:balance]">
              What will you build today?
            </h1>
            <p className="text-base sm:text-lg text-[#202020]/85 max-w-[48ch]">
              Tip out a pile of bricks and start a hands-on building quest made for your table.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCreateQuest}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm sm:text-base hover:bg-[#E2231A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Create My Quest</span>
              </button>
              <button
                type="button"
                onClick={onExploreAll}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#FFFDF5] text-[#202020] border border-[#202020]/20 font-display font-bold text-sm sm:text-base hover:border-[#202020] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Challenges</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* A. Continue Your Quest Card inside hero right column */}
          <div className="lg:col-span-5">
            {activeQuest ? (
              <div className="bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-5 sm:p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#E2231A]">
                  <span>Active Quest</span>
                  <span className="font-mono tabular-nums text-[#202020]">
                    {activeProgress}%
                  </span>
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#202020]">
                    {activeQuest.title}
                  </h2>
                  <p className="text-xs font-medium text-[#777777] mt-1">
                    {CATEGORIES[activeQuest.category].title} ·{' '}
                    <span className="capitalize">{activeQuest.difficulty}</span> ·{' '}
                    Suggested: {activeQuest.timeLabel}
                  </p>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#202020]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#237841] transition-all duration-300"
                    style={{ width: `${activeProgress}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onResumeActiveQuest(activeQuest)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#0055BF] text-white font-display font-bold text-sm hover:bg-[#202020] transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Resume Building</span>
                </button>
              </div>
            ) : (
              <div className="bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-5 sm:p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                  Your Building Desk
                </p>
                <h2 className="font-display font-bold text-lg text-[#202020]">
                  Ready for a new quest
                </h2>
                <p className="text-sm text-[#777777] leading-relaxed">
                  Create a personalised quest in seven quick steps, or pick any world below to get started.
                </p>
                <button
                  type="button"
                  onClick={onCreateQuest}
                  className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#0055BF] hover:underline min-h-[40px] cursor-pointer"
                >
                  <span>Create My Quest</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* B. Pick Your Adventure — 6 Illustrated Category Cards */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
              Pick Your Adventure
            </h2>
            <p className="text-sm sm:text-base text-[#777777] mt-1">
              Six creative worlds adapted to your selected experience mode.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#0055BF] hover:underline min-h-[40px] self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>Explore all 30 challenges</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onExploreCategory(cat.id)}
              className="group text-left bg-white rounded-2xl border border-[#202020]/10 overflow-hidden hover:border-[#202020]/30 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-[#0055BF]"
            >
              <div className="w-full aspect-[4/3] overflow-hidden relative">
                <CategoryThumbnail
                  category={cat.id}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: cat.accentHex }}
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[#202020] group-hover:text-[#0055BF] transition-colors">
                      {cat.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#202020] shrink-0" />
                  </div>
                  <p className="text-sm text-[#777777] mt-1.5 leading-relaxed">
                    {cat.shortDescription}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#777777] pt-2 border-t border-[#202020]/6">
                  {cat.difficultyRange}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* C. Today's Challenge + D. Builder Progress */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#202020]/12 overflow-hidden flex flex-col sm:flex-row">
          <div className="sm:w-5/12 aspect-[4/3] sm:aspect-auto shrink-0">
            <CategoryThumbnail category={todaysSampleQuest.category} />
          </div>
          <div className="p-6 flex flex-col justify-between space-y-4 flex-1">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
                Today’s Challenge
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#202020]">
                {todaysSampleQuest.title}
              </h2>
              <p className="text-xs font-medium text-[#777777]">
                {CATEGORIES[todaysSampleQuest.category].title} ·{' '}
                <span className="capitalize">{todaysSampleQuest.difficulty}</span> ·{' '}
                Suggested: {todaysSampleQuest.timeLabel}
              </p>
              <p className="text-sm text-[#777777] leading-relaxed pt-1">
                {todaysSampleQuest.objective}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuestBrief(todaysSampleQuest)}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Challenge</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* D. Builder Progress (Real app activity only) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#202020]/12 p-6 flex flex-col justify-between space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
              Builder Progress
            </p>
            <h2 className="font-display font-bold text-xl text-[#202020] mt-1">
              Your Progress
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#202020]/8">
            <div>
              <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
                {completedCount}
              </div>
              <div className="text-xs text-[#777777] mt-0.5">Quests done</div>
            </div>
            <div>
              <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
                {latestBuilds.length}
              </div>
              <div className="text-xs text-[#777777] mt-0.5">Builds saved</div>
            </div>
            <div>
              <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
                {realStreak}d
              </div>
              <div className="text-xs text-[#777777] mt-0.5">Active streak</div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
              Personal Milestones
            </p>
            <ul className="space-y-2">
              {milestones.map((m) => (
                <li
                  key={m.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className={m.achieved ? 'text-[#202020] font-semibold' : 'text-[#777777]'}>
                    {m.label}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      m.achieved ? 'text-[#237841]' : 'text-[#777777]/70'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    {m.achieved ? 'Unlocked' : 'Locked'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* E. My Builds Preview */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-[#202020]">
              My Builds
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Your personal shelf of completed physical creations, saved only on this browser.
            </p>
          </div>
          {latestBuilds.length > 0 && (
            <button
              type="button"
              onClick={onOpenBuildsGallery}
              className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#0055BF] hover:underline min-h-[40px] cursor-pointer whitespace-nowrap"
            >
              <span>Open My Builds</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {latestBuilds.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-[#202020]/20 p-8 sm:p-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#FEF9E2] mx-auto flex items-center justify-center">
              <Layers className="w-6 h-6 text-[#202020]" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#202020]">
              Your creation shelf is waiting.
            </h3>
            <p className="text-sm text-[#777777] max-w-md mx-auto">
              Finish your first build and give it a place here.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onCreateQuest}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Create My Quest</span>
              </button>
              <button
                type="button"
                onClick={onOpenBuildsGallery}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#FFFDF5] border border-[#202020]/20 text-[#202020] font-display font-bold text-sm hover:border-[#202020] transition-colors cursor-pointer"
              >
                <span>Open My Builds</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestBuilds.slice(0, 3).map((build) => (
              <button
                key={build.id}
                type="button"
                onClick={onOpenBuildsGallery}
                className="group text-left bg-white rounded-2xl border border-[#202020]/10 overflow-hidden hover:border-[#202020]/30 transition-all cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F5EA]">
                  {build.photoDataUrl ? (
                    <img
                      src={build.photoDataUrl}
                      alt={build.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <BuildPlaceholderIllustration category={build.category} />
                  )}
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#777777]">
                    {CATEGORIES[build.category].title} · {formatDisplayDate(build.completedAt)}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#202020] truncate">
                    {build.title}
                  </h3>
                  <p className="text-sm text-[#777777] line-clamp-1">{build.questTitle}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
