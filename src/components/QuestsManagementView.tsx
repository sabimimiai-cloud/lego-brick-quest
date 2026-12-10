import React, { useMemo, useState } from 'react';
import {
  Play,
  RotateCcw,
  Trash2,
  Plus,
  Eye,
  CheckCircle2,
  Bookmark,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { BuildCreation, Quest } from '../types/brickQuest';
import { formatDisplayDate } from '../utils/storage';

interface QuestsManagementViewProps {
  quests: Quest[];
  curatedCatalog: Quest[];
  builds: BuildCreation[];
  onStartOrResumeQuest: (quest: Quest) => void;
  onSaveForLater: (quest: Quest) => void;
  onMarkCompleted: (quest: Quest) => void;
  onRevealBuild: (quest: Quest) => void;
  onOpenBuildsGallery: () => void;
  onViewBrief: (quest: Quest) => void;
  onRestartQuest: (quest: Quest) => void;
  onDeleteQuest: (id: string) => void;
  onCreateQuest: () => void;
}

type TabKey = 'active' | 'saved' | 'completed' | 'available';

export const QuestsManagementView: React.FC<QuestsManagementViewProps> = ({
  quests,
  curatedCatalog,
  builds,
  onStartOrResumeQuest,
  onSaveForLater,
  onMarkCompleted,
  onRevealBuild,
  onOpenBuildsGallery,
  onViewBrief,
  onRestartQuest,
  onDeleteQuest,
  onCreateQuest,
}) => {
  const [tab, setTab] = useState<TabKey>('active');

  const activeQuests = quests.filter((q) => q.status === 'active');
  const savedQuests = quests.filter((q) => q.status === 'saved');
  const completedQuests = quests.filter((q) => q.status === 'completed');

  const trackedTitles = useMemo(
    () => new Set(quests.map((q) => q.title.toLowerCase())),
    [quests]
  );

  const availableQuests = useMemo(
    () => curatedCatalog.filter((q) => !trackedTitles.has(q.title.toLowerCase())),
    [curatedCatalog, trackedTitles]
  );

  const currentList =
    tab === 'active'
      ? activeQuests
      : tab === 'saved'
      ? savedQuests
      : tab === 'completed'
      ? completedQuests
      : availableQuests;

  const hasRevealedBuild = (quest: Quest) =>
    builds.some(
      (b) =>
        b.questId === quest.id ||
        b.questTitle.toLowerCase() === quest.title.toLowerCase()
    );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
            Quest Log
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
            My Quests
          </h1>
          <p className="text-sm sm:text-base text-[#777777] mt-1">
            Keep track of what you’re building now, quests saved for later, finished builds, and challenges ready to start.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateQuest}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create My Quest</span>
        </button>
      </div>

      {/* Four Clear Status Tabs (Responsive grid on mobile, inline on larger screens) */}
      <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1.5 bg-white rounded-xl border border-[#202020]/12 w-full sm:w-auto">
        {(
          [
            { key: 'active', label: 'Active', count: activeQuests.length },
            { key: 'saved', label: 'Saved', count: savedQuests.length },
            { key: 'completed', label: 'Completed', count: completedQuests.length },
            { key: 'available', label: 'Available', count: availableQuests.length },
          ] as { key: TabKey; label: string; count: number }[]
        ).map((item) => {
          const isSelected = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-display font-extrabold tracking-wide transition-colors cursor-pointer whitespace-nowrap text-center ${
                isSelected
                  ? 'bg-[#202020] text-[#FFFDF5]'
                  : 'text-[#777777] hover:text-[#202020]'
              }`}
            >
              {item.label}{' '}
              <span className="font-mono tabular-nums ml-1">({item.count})</span>
            </button>
          );
        })}
      </div>

      {/* Quest Rows or Empty State */}
      {currentList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#202020]/20 p-10 text-center space-y-3">
          <h2 className="font-display font-bold text-xl text-[#202020]">
            {tab === 'active'
              ? 'Your next building adventure starts here.'
              : tab === 'saved'
              ? 'No saved quests yet'
              : tab === 'completed'
              ? 'No completed quests yet'
              : 'All challenges started or saved'}
          </h2>
          <p className="text-sm text-[#777777] max-w-md mx-auto">
            {tab === 'active'
              ? 'Find a challenge or create one of your own.'
              : tab === 'saved'
              ? 'Save any challenge or custom quest for later and it will wait right here.'
              : tab === 'completed'
              ? 'Finish a build and mark it completed, then reveal your creation in My Builds.'
              : 'You have added every curated challenge to your quest list! Create your own quest anytime.'}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            {tab !== 'available' && availableQuests.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('available')}
                className="px-5 py-2.5 min-h-[44px] rounded-xl border border-[#202020]/15 bg-[#FFFDF5] text-[#202020] font-display font-bold text-sm hover:border-[#202020] transition-colors cursor-pointer"
              >
                See Available Challenges
              </button>
            )}
            <button
              type="button"
              onClick={onCreateQuest}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#F5C900] text-[#202020] border border-[#202020]/15 font-display font-bold text-sm hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
            >
              Create My Quest
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {currentList.map((quest) => {
            const cat = CATEGORIES[quest.category];
            const doneSteps = quest.checklist.filter((c) => c.done).length;
            const totalSteps = quest.checklist.length;
            const pct = Math.round((doneSteps / Math.max(totalSteps, 1)) * 100);
            const revealed = tab === 'completed' && hasRevealedBuild(quest);

            return (
              <div
                key={quest.id}
                className="bg-white rounded-2xl border border-[#202020]/12 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#777777] flex-wrap">
                    <span
                      className="font-bold uppercase tracking-wider"
                      style={{ color: cat.accentHex === '#F5C900' ? '#202020' : cat.accentHex }}
                    >
                      {cat.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{quest.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>Suggested: {quest.timeLabel}</span>
                    {quest.isFamilyCollaborative && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#237841]">
                          Shared ({quest.participants.length} builders)
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display font-bold text-xl text-[#202020]">
                    {quest.title}
                  </h2>

                  <p className="text-sm text-[#777777] line-clamp-2 max-w-2xl">
                    {quest.objective}
                  </p>

                  {tab === 'active' && (
                    <div className="pt-1 flex items-center gap-3 max-w-sm">
                      <div className="flex-1 h-2 rounded-full bg-[#202020]/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#237841]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#202020] tabular-nums">
                        {doneSteps}/{totalSteps}
                      </span>
                    </div>
                  )}

                  {tab === 'completed' && (
                    <p className="text-xs font-semibold text-[#237841]">
                      {quest.completedAt
                        ? `Completed on ${formatDisplayDate(quest.completedAt)}`
                        : 'Completed'}
                      {revealed ? ' · Saved in My Builds' : ' · Ready to reveal'}
                    </p>
                  )}
                </div>

                {/* Row Actions */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {tab === 'available' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStartOrResumeQuest(quest)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#202020] text-white font-display font-bold text-xs hover:bg-[#237841] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Start Building</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSaveForLater(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-xs font-display font-bold text-[#202020] hover:border-[#202020] cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>Save This Quest</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewBrief(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-xs font-display font-bold text-[#202020] hover:border-[#0055BF] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Open Challenge</span>
                      </button>
                    </>
                  )}

                  {tab === 'active' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStartOrResumeQuest(quest)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#202020] text-white font-display font-bold text-xs hover:bg-[#0055BF] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Resume Building</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkCompleted(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#237841] text-white text-xs font-display font-bold hover:bg-[#202020] transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Completed</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuest(quest.id)}
                        aria-label={`Remove ${quest.title}`}
                        className="min-h-[42px] min-w-[42px] rounded-xl border border-[#202020]/12 flex items-center justify-center text-[#777777] hover:text-[#E2231A] hover:border-[#E2231A]/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {tab === 'saved' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStartOrResumeQuest(quest)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#202020] text-white font-display font-bold text-xs hover:bg-[#237841] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Start Building</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewBrief(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-xs font-display font-bold text-[#202020] hover:border-[#202020] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Open Challenge</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuest(quest.id)}
                        aria-label={`Remove saved quest ${quest.title}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/12 text-xs font-display font-bold text-[#777777] hover:text-[#E2231A] hover:border-[#E2231A]/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </>
                  )}

                  {tab === 'completed' && (
                    <>
                      {revealed ? (
                        <button
                          type="button"
                          onClick={onOpenBuildsGallery}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#EFF7F2] border border-[#237841]/40 text-[#237841] text-xs font-display font-bold hover:bg-[#237841] hover:text-white transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>View in My Builds</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRevealBuild(quest)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#F5C900] text-[#202020] border border-[#202020]/20 text-xs font-display font-extrabold hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Reveal My Build</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onViewBrief(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-xs font-display font-bold text-[#202020] hover:border-[#202020] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Open Challenge</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRestartQuest(quest)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-xs font-display font-bold text-[#202020] hover:border-[#0055BF] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Rebuild</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuest(quest.id)}
                        aria-label={`Delete ${quest.title}`}
                        className="min-h-[42px] min-w-[42px] rounded-xl border border-[#202020]/12 flex items-center justify-center text-[#777777] hover:text-[#E2231A] hover:border-[#E2231A]/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
