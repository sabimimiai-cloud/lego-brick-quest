import React, { useState } from 'react';
import {
  Play,
  RefreshCw,
  Bookmark,
  ArrowLeft,
  CheckSquare,
  Square,
  Plus,
  Users,
} from 'lucide-react';
import { CATEGORIES, BUILD_MODES, BRICK_CATEGORIES } from '../data/catalog';
import { Quest } from '../types/brickQuest';
import { CategoryThumbnail } from './BrickArtwork';

interface QuestResultsViewProps {
  quest: Quest;
  isSaved: boolean;
  onStartBuilding: (quest: Quest) => void;
  onSaveQuest: (quest: Quest) => void;
  onRegenerate: () => void;
  onEditPreferences: () => void;
  onBackToExplore: () => void;
  onUpdateQuest: (updated: Quest) => void;
}

export const QuestResultsView: React.FC<QuestResultsViewProps> = ({
  quest,
  isSaved,
  onStartBuilding,
  onSaveQuest,
  onRegenerate,
  onEditPreferences,
  onBackToExplore,
  onUpdateQuest,
}) => {
  const [newStepText, setNewStepText] = useState('');
  const cat = CATEGORIES[quest.category];
  const modeLabel = BUILD_MODES.find((m) => m.id === quest.buildMode)?.label || quest.buildMode;

  const toggleChecklist = (id: string) => {
    const nextChecklist = quest.checklist.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    onUpdateQuest({ ...quest, checklist: nextChecklist });
  };

  const addChecklistStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStepText.trim()) return;
    const nextItem = {
      id: `custom-${Date.now()}`,
      text: newStepText.trim(),
      done: false,
    };
    onUpdateQuest({ ...quest, checklist: [...quest.checklist, nextItem] });
    setNewStepText('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Top back bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <button
          type="button"
          onClick={quest.source === 'curated' ? onBackToExplore : onEditPreferences}
          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#777777] hover:text-[#202020] min-h-[44px] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{quest.source === 'curated' ? 'Back to Challenges' : 'Back to Step 7'}</span>
        </button>

        <span className="text-xs font-medium text-[#777777]">
          {quest.source === 'curated'
            ? 'Swap in any bricks or colours you have at home'
            : 'Your custom quest is ready to build!'}
        </span>
      </div>

      {/* Mission Hero Card */}
      <section className="bg-white rounded-3xl border border-[#202020]/12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto">
            <CategoryThumbnail category={quest.category} className="lg:h-full" />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              {/* Unboxed Metadata */}
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#777777] flex-wrap">
                <span style={{ color: cat.accentHex === '#F5C900' ? '#202020' : cat.accentHex }}>
                  {cat.title}
                </span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{quest.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Suggested: {quest.timeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{modeLabel}</span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#202020] leading-tight [text-wrap:balance]">
                {quest.title}
              </h1>

              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                {quest.story}
              </p>

              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/70">
                  What to build
                </p>
                <p className="text-base font-medium text-[#202020] mt-1 leading-relaxed">
                  {quest.objective}
                </p>
              </div>
            </div>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#202020]/10">
              <button
                type="button"
                onClick={() => onStartBuilding(quest)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm sm:text-base hover:bg-[#237841] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4" />
                <span>Start Building</span>
              </button>

              <button
                type="button"
                onClick={() => onSaveQuest(quest)}
                className={`inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isSaved
                    ? 'border-[#237841] bg-[#EFF7F2] text-[#237841]'
                    : 'border-[#202020]/15 bg-[#FFFDF5] text-[#202020] hover:border-[#202020]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{isSaved ? 'Saved in My Quests' : 'Save This Quest'}</span>
              </button>

              {quest.source !== 'curated' && (
                <>
                  <button
                    type="button"
                    onClick={onRegenerate}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-[#202020]/15 bg-[#FFFDF5] font-display font-bold text-sm text-[#202020] hover:border-[#202020] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Try Another Quest</span>
                  </button>
                  <button
                    type="button"
                    onClick={onEditPreferences}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-[#202020]/15 bg-[#FFFDF5] font-display font-bold text-sm text-[#202020] hover:border-[#202020] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Edit My Choices</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Requirements, Constraints, Bonus & Story */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#202020]">
              Your build should include
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#202020]">
              {quest.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono font-bold text-xs text-[#0055BF] mt-1 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#202020]">
              Suggested building constraints
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#202020]">
              {quest.constraints.map((c, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-sm bg-[#E2231A] mt-2 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-[#FEF9E2] rounded-2xl border border-[#F5C900] p-6 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/70">
                Optional Bonus Challenge
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#202020] mt-1">
                {quest.bonusChallenge}
              </p>
            </div>
            <div className="pt-3 border-t border-[#202020]/12">
              <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/70">
                Story Spark
              </p>
              <p className="text-sm sm:text-base italic text-[#202020] mt-1">
                “{quest.storyPrompt}”
              </p>
            </div>
          </section>
        </div>

        {/* Right: Suggested Materials, Step-by-step Guidance + Optional Family Roles */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#202020]">
              Suggested materials &amp; bricks
            </h2>
            <ul className="space-y-2 text-sm text-[#202020]">
              {(quest.brickTypes.length ? quest.brickTypes : ['basic']).map((bId) => {
                const meta = BRICK_CATEGORIES.find((c) => c.id === bId);
                return (
                  <li key={bId} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-sm bg-[#0055BF] mt-2 shrink-0" />
                    <div>
                      <span className="font-semibold">{meta?.label || bId}</span>
                      {meta?.detail && (
                        <span className="text-[#777777]"> — {meta.detail}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            {quest.customPiecesNote && (
              <p className="text-xs font-semibold text-[#202020] bg-[#FEF9E2] border border-[#F5C900] rounded-xl px-3 py-2">
                Star piece included: {quest.customPiecesNote}
              </p>
            )}
            <p className="text-xs text-[#777777] pt-1">
              {quest.hasMixedBox
                ? 'Mixed box friendly: swap in any colours or shapes from your own brick pile.'
                : 'Focus on these brick types first, and substitute spares anytime you run low.'}
            </p>
          </section>

          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
            <div>
              <h2 className="font-display font-bold text-lg text-[#202020]">
                Step-by-step building guidance
              </h2>
              <p className="text-xs text-[#777777] mt-0.5">
                Check off or add your own steps before or during building.
              </p>
            </div>

            <ul className="space-y-2">
              {quest.checklist.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    className="w-full text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FFFDF5] transition-colors cursor-pointer min-h-[44px]"
                  >
                    {item.done ? (
                      <CheckSquare className="w-5 h-5 text-[#237841] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-[#777777] shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-sm ${
                        item.done ? 'line-through text-[#777777]' : 'text-[#202020]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={addChecklistStep} className="flex gap-2 pt-2">
              <input
                type="text"
                value={newStepText}
                onChange={(e) => setNewStepText(e.target.value)}
                placeholder="Add your own building step..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
              <button
                type="submit"
                aria-label="Add step"
                className="px-3.5 py-2 min-h-[40px] rounded-xl bg-[#202020] text-white hover:bg-[#0055BF] transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>
          </section>

          {quest.isFamilyCollaborative && quest.participants.length > 0 && (
            <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#237841]" />
                <h2 className="font-display font-bold text-base text-[#202020]">
                  Shared Team Roles ({quest.participants.length})
                </h2>
              </div>
              <p className="text-xs text-[#777777]">
                You can rename builders and tweak roles once you tap Start Building.
              </p>
              <ul className="space-y-2.5 pt-1">
                {quest.participants.map((p) => (
                  <li
                    key={p.id}
                    className="p-3 rounded-xl bg-[#FFFDF5] border border-[#202020]/8 text-sm"
                  >
                    <div className="font-display font-bold text-[#202020]">
                      {p.name} · {p.role}
                    </div>
                    <p className="text-xs text-[#777777] mt-0.5">{p.objective}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
