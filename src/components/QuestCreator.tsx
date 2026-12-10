import React from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Shuffle, PenLine, RotateCcw } from 'lucide-react';
import {
  BRICK_CATEGORIES,
  BUILD_MODES,
  CATEGORY_LIST,
  QUEST_PREFERENCES,
  TIME_OPTIONS,
} from '../data/catalog';
import {
  BrickCategory,
  DifficultyLevel,
  ExperienceMode,
  QuestGeneratorInput,
  ThemeChoice,
} from '../types/brickQuest';

interface QuestCreatorProps {
  step: number;
  form: QuestGeneratorInput;
  experienceMode: ExperienceMode;
  isGenerating: boolean;
  onChangeStep: (step: number) => void;
  onChangeForm: (next: QuestGeneratorInput) => void;
  onResetDraft: () => void;
  onGenerate: (input: QuestGeneratorInput) => void;
  onCancel: () => void;
}

const TOTAL_STEPS = 7;

export const QuestCreator: React.FC<QuestCreatorProps> = ({
  step,
  form,
  experienceMode,
  isGenerating,
  onChangeStep,
  onChangeForm,
  onResetDraft,
  onGenerate,
  onCancel,
}) => {
  const toggleBrickType = (id: BrickCategory) => {
    const exists = form.brickTypes.includes(id);
    const next = exists
      ? form.brickTypes.filter((b) => b !== id)
      : [...form.brickTypes, id];
    onChangeForm({ ...form, brickTypes: next });
  };

  const canAdvance = () => {
    if (step === 1 && form.theme === 'custom' && !form.customIdea.trim()) {
      return false;
    }
    if (step === 4 && !form.hasMixedBox && form.brickTypes.length === 0) {
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS && canAdvance()) {
      onChangeStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      onChangeStep(step - 1);
    } else {
      onCancel();
    }
  };

  const stepLabels = [
    'Idea',
    'Level',
    'Time',
    'Bricks',
    'Builders',
    'Style',
    'Review',
  ];

  const themeOptions: { id: ThemeChoice; title: string; subtitle: string; accent: string }[] = [
    ...CATEGORY_LIST.map((c) => ({
      id: c.id as ThemeChoice,
      title: c.id === 'everyday' ? 'Everyday Magic' : c.title,
      subtitle: c.shortDescription,
      accent: c.accentHex,
    })),
    {
      id: 'surprise',
      title: 'Surprise Me',
      subtitle: 'Pick a random world and build something unexpected.',
      accent: '#237841',
    },
    {
      id: 'custom',
      title: 'My Own Idea',
      subtitle: 'Type your own creature, place, gadget, or story.',
      accent: '#0055BF',
    },
  ];

  const difficultyOptions: { id: DifficultyLevel; title: string; desc: string }[] = [
    {
      id: 'beginner',
      title: 'Beginner',
      desc: 'Simple shapes, clear steps, and sturdy building.',
    },
    {
      id: 'intermediate',
      title: 'Intermediate',
      desc: 'Extra details, fun angles, and helpful building rules.',
    },
    {
      id: 'advanced',
      title: 'Advanced',
      desc: 'Tricky shapes, layered textures, and bigger creative challenges.',
    },
  ];

  if (isGenerating) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#E2231A] border-2 border-[#202020] animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-8 h-8 rounded-lg bg-[#F5C900] border-2 border-[#202020] animate-bounce" style={{ animationDelay: '120ms' }} />
          <span className="w-8 h-8 rounded-lg bg-[#0055BF] border-2 border-[#202020] animate-bounce" style={{ animationDelay: '240ms' }} />
          <span className="w-8 h-8 rounded-lg bg-[#237841] border-2 border-[#202020] animate-bounce" style={{ animationDelay: '360ms' }} />
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
          Crafting your building quest...
        </h2>
        <p className="text-sm sm:text-base text-[#777777] max-w-md mx-auto">
          Pairing ideas, building rules, and steps for your{' '}
          <span className="font-semibold text-[#202020]">{experienceMode}</span> session.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header & Step Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#777777] hover:text-[#202020] min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{step === 1 ? 'Back to Home' : 'Previous Step'}</span>
          </button>

          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={onResetDraft}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#777777] hover:text-[#E2231A] min-h-[36px] cursor-pointer"
                title="Clear answers and start at Step 1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start over</span>
              </button>
            )}
            <span className="text-xs font-mono font-bold text-[#777777] tabular-nums">
              STEP {step} OF {TOTAL_STEPS}
            </span>
          </div>
        </div>

        {/* Clickable step bar */}
        <div className="grid grid-cols-7 gap-1.5" aria-label="Quest creator progress">
          {stepLabels.map((label, idx) => {
            const stepNum = idx + 1;
            const completed = stepNum < step;
            const active = stepNum === step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (stepNum <= step) onChangeStep(stepNum);
                }}
                disabled={stepNum > step}
                className="text-left group cursor-pointer disabled:cursor-default min-h-[32px]"
              >
                <div
                  className={`h-2 rounded-full transition-colors ${
                    active
                      ? 'bg-[#F5C900] ring-1 ring-[#202020]/30'
                      : completed
                      ? 'bg-[#237841]'
                      : 'bg-[#202020]/10'
                  }`}
                />
                <span
                  className={`hidden sm:block text-[11px] font-bold mt-1.5 truncate ${
                    active ? 'text-[#202020]' : 'text-[#777777]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="bg-white rounded-3xl border border-[#202020]/12 p-5 sm:p-8 space-y-6">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                What would you like to build?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                Pick a world below, spin a surprise theme, or write your own idea. This sets the setting for your quest.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themeOptions.map((opt) => {
                const selected = form.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, theme: opt.id })}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/60'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{ backgroundColor: opt.accent }}
                        />
                        <span className="font-display font-bold text-base text-[#202020]">
                          {opt.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#777777] leading-relaxed">{opt.subtitle}</p>
                    </div>
                    {opt.id === 'surprise' && <Shuffle className="w-4 h-4 text-[#237841] shrink-0 mt-1" />}
                    {opt.id === 'custom' && <PenLine className="w-4 h-4 text-[#0055BF] shrink-0 mt-1" />}
                  </button>
                );
              })}
            </div>

            {form.theme === 'custom' && (
              <div className="pt-2 space-y-2">
                <label htmlFor="custom-idea-input" className="block text-sm font-bold text-[#202020]">
                  What is your idea?
                </label>
                <input
                  id="custom-idea-input"
                  type="text"
                  maxLength={80}
                  value={form.customIdea}
                  onChange={(e) => onChangeForm({ ...form, customIdea: e.target.value })}
                  placeholder="e.g. A floating tea shop carried by hot-air balloons"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFDF5] border border-[#202020]/20 text-sm sm:text-base text-[#202020] focus:outline-none focus:border-[#0055BF]"
                />
                {!form.customIdea.trim() && (
                  <p className="text-xs text-[#E2231A]">
                    Type a short idea above before continuing.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                How tricky should it be?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                Pick a skill level so your building steps and constraints feel fun—not frustrating.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {difficultyOptions.map((opt) => {
                const selected = form.difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, difficulty: opt.id })}
                    className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/60'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div>
                      <div className="font-display font-bold text-lg text-[#202020]">{opt.title}</div>
                      <p className="text-sm text-[#777777] mt-0.5">{opt.desc}</p>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#202020] bg-[#202020] text-white' : 'border-[#202020]/25'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                How much time do you have?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                This shapes how big the build will be—just a gentle guide, so take as long as you want.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TIME_OPTIONS.map((t) => {
                const selected = form.timeTarget === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, timeTarget: t.id })}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer min-h-[84px] ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/70'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div className="font-display font-bold text-base sm:text-lg text-[#202020]">
                      {t.label}
                    </div>
                    <div className="text-xs text-[#777777] mt-1">{t.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                What bricks do you have?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                No need to count pieces—pick what is in front of you so your quest fits your pile.
              </p>
            </div>

            {/* Prominent Mixed Box Toggle */}
            <button
              type="button"
              onClick={() => onChangeForm({ ...form, hasMixedBox: !form.hasMixedBox })}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                form.hasMixedBox
                  ? 'border-[#237841] bg-[#EFF7F2]'
                  : 'border-[#202020]/15 bg-[#FFFDF5]'
              }`}
            >
              <div>
                <div className="font-display font-bold text-base text-[#202020]">
                  I have a mixed box of bricks
                </div>
                <p className="text-xs sm:text-sm text-[#777777] mt-0.5">
                  Best for tubs of loose bricks where you want to swap colours freely.
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                  form.hasMixedBox
                    ? 'border-[#237841] bg-[#237841] text-white'
                    : 'border-[#202020]/30'
                }`}
              >
                {form.hasMixedBox && <Check className="w-4 h-4" />}
              </div>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BRICK_CATEGORIES.map((b) => {
                const selected = form.brickTypes.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBrickType(b.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/60'
                        : 'border-[#202020]/12 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div>
                      <div className="font-display font-bold text-sm text-[#202020]">{b.label}</div>
                      <div className="text-xs text-[#777777]">{b.detail}</div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#202020] bg-[#202020] text-white' : 'border-[#202020]/25'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-1">
              <label htmlFor="unusual-pieces" className="block text-sm font-bold text-[#202020]">
                Got a special piece to build around? <span className="font-normal text-[#777777]">(Optional)</span>
              </label>
              <input
                id="unusual-pieces"
                type="text"
                maxLength={80}
                value={form.customPiecesNote}
                onChange={(e) => onChangeForm({ ...form, customPiecesNote: e.target.value })}
                placeholder="e.g. A clear dome, dinosaur tail, or pirate flag"
                className="w-full px-4 py-3 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
            </div>

            {!form.hasMixedBox && form.brickTypes.length === 0 && (
              <p className="text-xs font-semibold text-[#E2231A]">
                Pick at least one brick type or select “I have a mixed box of bricks” to continue.
              </p>
            )}
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                Who is building today?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                Build solo or split the quest into shared roles for everyone at the table.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUILD_MODES.map((m) => {
                const selected = form.buildMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, buildMode: m.id })}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/60'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div className="font-display font-bold text-base text-[#202020]">{m.label}</div>
                    <p className="text-xs sm:text-sm text-[#777777] mt-1">{m.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                What kind of quest sounds fun?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                Pick the twist that shapes your building rules and story spark.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUEST_PREFERENCES.map((p) => {
                const selected = form.preference === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, preference: p.id })}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#202020] bg-[#FEF9E2]/60'
                        : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                    }`}
                  >
                    <div className="font-display font-bold text-base text-[#202020]">{p.label}</div>
                    <p className="text-xs sm:text-sm text-[#777777] mt-1">{p.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 7 */}
        {step === 7 && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
                Ready to create your quest?
              </h1>
              <p className="text-sm sm:text-base text-[#777777] mt-1">
                Review your choices below, or tap Edit on anything you want to change.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FFFDF5] border border-[#202020]/10 text-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">What to build</dt>
                  <dd className="font-display font-bold text-[#202020] mt-0.5 capitalize">
                    {form.theme === 'custom' && form.customIdea.trim()
                      ? form.customIdea.trim()
                      : themeOptions.find((t) => t.id === form.theme)?.title || form.theme}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(1)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer">
                  Edit
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">Difficulty</dt>
                  <dd className="font-display font-bold text-[#202020] mt-0.5 capitalize">
                    {form.difficulty}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(2)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer">
                  Edit
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">Suggested Time</dt>
                  <dd className="font-display font-bold text-[#202020] mt-0.5">
                    {TIME_OPTIONS.find((t) => t.id === form.timeTarget)?.label}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(3)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer">
                  Edit
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">Builders</dt>
                  <dd className="font-display font-bold text-[#202020] mt-0.5">
                    {BUILD_MODES.find((b) => b.id === form.buildMode)?.label}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(5)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer">
                  Edit
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">Bricks</dt>
                  <dd className="font-medium text-[#202020] mt-0.5">
                    {form.hasMixedBox ? 'Mixed box' : 'Picked types'}
                    {form.brickTypes.length > 0
                      ? ` · ${form.brickTypes
                          .map((id) => BRICK_CATEGORIES.find((c) => c.id === id)?.label || id)
                          .slice(0, 3)
                          .join(', ')}${form.brickTypes.length > 3 ? ` +${form.brickTypes.length - 3}` : ''}`
                      : ''}
                    {form.customPiecesNote.trim() ? ` · Star piece: "${form.customPiecesNote.trim()}"` : ''}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(4)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer shrink-0">
                  Edit
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#777777]">Quest Style</dt>
                  <dd className="font-display font-bold text-[#202020] mt-0.5">
                    {QUEST_PREFERENCES.find((p) => p.id === form.preference)?.label}
                  </dd>
                </div>
                <button type="button" onClick={() => onChangeStep(6)} className="text-xs font-bold text-[#0055BF] hover:underline cursor-pointer">
                  Edit
                </button>
              </div>
            </dl>

            <button
              type="button"
              disabled={isGenerating || (form.theme === 'custom' && !form.customIdea.trim())}
              onClick={() => onGenerate(form)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[54px] rounded-xl bg-[#F5C900] text-[#202020] border-2 border-[#202020] font-display font-extrabold text-base hover:bg-[#202020] hover:text-[#FFFDF5] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Create My Quest</span>
            </button>
          </div>
        )}

        {/* Footer Navigation (Steps 1–6) */}
        {step < TOTAL_STEPS && (
          <div className="pt-4 border-t border-[#202020]/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              className="px-4 py-2.5 min-h-[44px] rounded-xl border border-[#202020]/15 font-display font-bold text-sm text-[#202020] hover:bg-[#202020]/5 cursor-pointer"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canAdvance()}
              className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
