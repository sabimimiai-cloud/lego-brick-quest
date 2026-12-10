import React, { useState } from 'react';
import {
  Play,
  Pause,
  CheckCircle2,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Users,
  ArrowLeft,
  Clock,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, DEFAULT_FAMILY_ROLES, BRICK_CATEGORIES } from '../data/catalog';
import { Quest } from '../types/brickQuest';
import { formatDurationClock } from '../utils/storage';
import { FamilyCollabPanel } from './FamilyCollabPanel';

interface ActiveQuestViewProps {
  quest: Quest;
  onUpdateQuest: (updated: Quest) => void;
  onMarkCompletedOnly: (quest: Quest) => void;
  onCompleteMission: (quest: Quest) => void;
  onAbandonQuest: (questId: string) => void;
  onBackToQuests: () => void;
}

export const ActiveQuestView: React.FC<ActiveQuestViewProps> = ({
  quest,
  onUpdateQuest,
  onMarkCompletedOnly,
  onCompleteMission,
  onAbandonQuest,
  onBackToQuests,
}) => {
  const [newStep, setNewStep] = useState('');
  const [confirmAbandon, setConfirmAbandon] = useState(false);

  const cat = CATEGORIES[quest.category];
  const checkedCount = quest.checklist.filter((c) => c.done).length;
  const progressPercent = Math.round(
    (checkedCount / Math.max(quest.checklist.length, 1)) * 100
  );

  const toggleChecklist = (id: string) => {
    const next = quest.checklist.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    onUpdateQuest({ ...quest, checklist: next });
  };

  const handleAddChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStep.trim()) return;
    onUpdateQuest({
      ...quest,
      checklist: [
        ...quest.checklist,
        { id: `step-${Date.now()}`, text: newStep.trim(), done: false },
      ],
    });
    setNewStep('');
  };

  const toggleTimer = () => {
    onUpdateQuest({ ...quest, timerRunning: !quest.timerRunning });
  };

  const enableFamilyMode = () => {
    const roles = DEFAULT_FAMILY_ROLES[quest.category].slice(0, 3).map((r, i) => ({
      id: `part-${Date.now()}-${i}`,
      name: `Builder ${i + 1}`,
      role: r.role,
      objective: r.objective,
      done: false,
    }));
    onUpdateQuest({
      ...quest,
      isFamilyCollaborative: true,
      buildMode: 'family',
      participants: quest.participants.length ? quest.participants : roles,
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onUpdateQuest({ ...quest, timerRunning: false });
            onBackToQuests();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#777777] hover:text-[#202020] min-h-[40px] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Quests</span>
        </button>

        <div className="flex items-center gap-2">
          {!quest.isFamilyCollaborative && (
            <button
              type="button"
              onClick={enableFamilyMode}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#202020]/15 bg-white text-xs font-display font-bold text-[#202020] hover:border-[#237841] cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#237841]" />
              <span>Build Together (Team Mode)</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setConfirmAbandon(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#202020]/12 text-xs font-display font-bold text-[#777777] hover:text-[#E2231A] hover:border-[#E2231A]/40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Abandon</span>
          </button>
        </div>
      </div>

      {/* Workspace Hero Header */}
      <section className="bg-white rounded-3xl border border-[#202020]/12 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#237841]">
              {quest.status === 'completed' ? 'Completed Quest' : 'Building Workspace'} · {cat.title}
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
              {quest.title}
            </h1>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              {quest.objective}
            </p>
          </div>

          {/* Genuine Pausable Build Timer (Non-punishing) */}
          <div className="bg-[#FFFDF5] rounded-2xl border border-[#202020]/12 p-4 sm:min-w-[250px] space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#777777]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                Session Timer
              </span>
              <span>Suggested: {quest.timeLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
                {formatDurationClock(quest.elapsedSeconds)}
              </span>
              <button
                type="button"
                onClick={toggleTimer}
                className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl font-display font-bold text-xs transition-colors cursor-pointer ${
                  quest.timerRunning
                    ? 'bg-[#F5C900] text-[#202020]'
                    : 'bg-[#202020] text-[#FFFDF5]'
                }`}
              >
                {quest.timerRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{quest.elapsedSeconds > 0 ? 'Resume' : 'Start Timer'}</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] text-[#777777]">
              No rush—pause anytime and take as long as you like.
            </p>
          </div>
        </div>

        {/* Checklist Progress Bar */}
        <div className="space-y-2 pt-2 border-t border-[#202020]/8">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#777777] uppercase tracking-wider">
              Build Progress
            </span>
            <span className="font-mono text-[#202020] tabular-nums">
              {checkedCount} / {quest.checklist.length} steps ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#202020]/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#237841] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Checklist & Family Collaboration */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#202020]">
              Building Checklist
            </h2>
            <ul className="space-y-2">
              {quest.checklist.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer min-h-[46px] ${
                      item.done
                        ? 'border-[#237841]/30 bg-[#EFF7F2]/60'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    {item.done ? (
                      <CheckSquare className="w-5 h-5 text-[#237841] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-[#777777] shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-sm sm:text-base ${
                        item.done ? 'line-through text-[#777777]' : 'text-[#202020]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddChecklist} className="flex gap-2 pt-2">
              <input
                type="text"
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                placeholder="Add a building step..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-[#202020] text-white font-display font-bold text-xs hover:bg-[#0055BF] transition-colors cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>
          </section>

          {quest.isFamilyCollaborative && (
            <FamilyCollabPanel
              participants={quest.participants}
              onChangeParticipants={(next) =>
                onUpdateQuest({ ...quest, participants: next })
              }
            />
          )}
        </div>

        {/* Right: Requirements, Constraints, Notes & Complete CTA */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#202020]">
              What to include
            </h2>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                Your build should include
              </p>
              <ul className="space-y-1.5 text-sm text-[#202020]">
                {quest.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono font-bold text-xs text-[#0055BF] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#202020]/8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                Suggested materials
              </p>
              <p className="text-sm text-[#202020]">
                {(quest.brickTypes.length ? quest.brickTypes : ['basic'])
                  .map((bId) => BRICK_CATEGORIES.find((c) => c.id === bId)?.label || bId)
                  .join(', ')}
                {quest.customPiecesNote ? ` · Star piece: ${quest.customPiecesNote}` : ''}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#202020]/8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                Suggested constraints
              </p>
              <ul className="space-y-1.5 text-sm text-[#202020]">
                {quest.constraints.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2231A] mt-2 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#202020]/8 text-xs text-[#777777]">
              <strong className="text-[#202020]">Bonus:</strong> {quest.bonusChallenge}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-3">
            <label htmlFor="builder-notes" className="block font-display font-bold text-lg text-[#202020]">
              Builder Notes
            </label>
            <p className="text-xs text-[#777777]">
              Write down piece swaps, ideas, or changes you made while building.
            </p>
            <textarea
              id="builder-notes"
              rows={4}
              value={quest.notes}
              onChange={(e) => onUpdateQuest({ ...quest, notes: e.target.value })}
              placeholder="e.g. Used clear orange cones for dragon lanterns..."
              className="w-full px-3.5 py-3 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
            />
          </section>

          {quest.status === 'completed' ? (
            <div className="bg-[#EFF7F2] rounded-2xl border-2 border-[#237841] p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#237841]">
                Quest Completed!
              </p>
              <p className="text-sm font-semibold text-[#202020]">
                Ready to add your creation to My Builds?
              </p>
              <button
                type="button"
                onClick={() => onCompleteMission({ ...quest, timerRunning: false })}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[52px] rounded-xl bg-[#F5C900] text-[#202020] border-2 border-[#202020] font-display font-extrabold text-base hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Reveal My Build</span>
              </button>
            </div>
          ) : (
            <div className="bg-[#FEF9E2] rounded-2xl border border-[#F5C900] p-5 space-y-3">
              <p className="text-sm font-semibold text-[#202020]">
                Finished building with your bricks?
              </p>
              <button
                type="button"
                onClick={() => onCompleteMission({ ...quest, timerRunning: false })}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[52px] rounded-xl bg-[#237841] text-white font-display font-extrabold text-base hover:bg-[#202020] transition-colors cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Complete &amp; Reveal My Build</span>
              </button>
              <button
                type="button"
                onClick={() => onMarkCompletedOnly({ ...quest, timerRunning: false })}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-white border border-[#202020]/20 text-[#202020] font-display font-bold text-sm hover:border-[#202020] transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#237841]" />
                <span>Mark Completed</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Abandon Confirmation Modal */}
      {confirmAbandon && (
        <div
          className="fixed inset-0 z-50 bg-[#202020]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-6 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-xl text-[#202020]">
              Abandon this quest?
            </h3>
            <p className="text-sm text-[#777777]">
              This will remove "{quest.title}" from your active quests. You can always start a fresh one later.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmAbandon(false)}
                className="px-4 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
              >
                Keep Building
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmAbandon(false);
                  onAbandonQuest(quest.id);
                }}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-[#E2231A] text-white text-sm font-display font-bold cursor-pointer"
              >
                Abandon Quest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
