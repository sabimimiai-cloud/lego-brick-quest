import React, { useState } from 'react';
import { ShieldCheck, Users, Sparkles, Compass, Wrench, Lock } from 'lucide-react';
import { EXPERIENCE_MODES } from '../data/catalog';
import { ExperienceMode } from '../types/brickQuest';

interface OnboardingModalProps {
  initialMode: ExperienceMode;
  initialName: string;
  onComplete: (
    mode: ExperienceMode,
    displayName: string,
    guardianAllowPhoto: boolean,
    guardianPin?: string
  ) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  initialMode,
  initialName,
  onComplete,
}) => {
  const [selectedMode, setSelectedMode] = useState<ExperienceMode>(initialMode);
  const [nickname, setNickname] = useState(
    initialName === 'Master Builder' || initialName === 'Brick Builder' ? '' : initialName
  );
  const [guardianAllowPhoto, setGuardianAllowPhoto] = useState(true);
  const [guardianPin, setGuardianPin] = useState('');
  const [pinError, setPinError] = useState('');

  const modeIcons: Record<ExperienceMode, React.ReactNode> = {
    kids: <Sparkles className="w-5 h-5 text-[#202020]" />,
    teen: <Compass className="w-5 h-5 text-white" />,
    adult: <Wrench className="w-5 h-5 text-white" />,
    family: <Users className="w-5 h-5 text-white" />,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPin = guardianPin.trim();
    if (selectedMode === 'kids' && cleanedPin.length > 0 && cleanedPin.length !== 4) {
      setPinError('Please enter a 4-digit passcode or leave it blank.');
      return;
    }
    const cleanedName =
      nickname.trim() || (selectedMode === 'family' ? 'Our Family Table' : 'Brick Builder');
    onComplete(
      selectedMode,
      cleanedName,
      selectedMode === 'kids' ? guardianAllowPhoto : true,
      selectedMode === 'kids' && cleanedPin.length === 4 ? cleanedPin : undefined
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#202020]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-heading"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 shadow-2xl p-6 sm:p-8 my-auto space-y-6"
      >
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
            Welcome to Brick Quest
          </p>
          <h2 id="onboarding-heading" className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
            Who is building today?
          </h2>
          <p className="text-sm sm:text-base text-[#777777]">
            Pick an experience mode so quests match your skill level, tone, and building time. You can switch anytime in Profile.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {EXPERIENCE_MODES.map((mode) => {
            const active = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setSelectedMode(mode.id);
                  setPinError('');
                }}
                className={`text-left p-4 rounded-xl border-2 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055BF] ${
                  active
                    ? 'border-[#202020] bg-white shadow-sm'
                    : 'border-[#202020]/12 bg-[#FFFDF5] hover:border-[#202020]/35'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: mode.accentHex }}
                  >
                    {modeIcons[mode.id]}
                  </div>
                  <span className="text-xs font-semibold text-[#777777]">{mode.ageBand}</span>
                </div>
                <div className="font-display font-bold text-base text-[#202020]">{mode.title}</div>
                <p className="text-xs sm:text-sm text-[#777777] mt-1 leading-snug">{mode.description}</p>
              </button>
            );
          })}
        </div>

        {/* Kids Guardian Notice (No DOB, no sensitive info) */}
        {selectedMode === 'kids' && (
          <div className="p-4 rounded-xl bg-[#FEF9E2] border border-[#F5C900] space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#202020] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#202020]">Parent-Guided Kids Mode</p>
                <p className="text-xs text-[#202020]/80 leading-relaxed">
                  We never ask for birthdays, real names, or personal details. Everything stays privately in this browser with no public profiles, chat, or ads.
                </p>
              </div>
            </div>

            <label className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#202020] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={guardianAllowPhoto}
                onChange={(e) => setGuardianAllowPhoto(e.target.checked)}
                className="w-4 h-4 accent-[#202020]"
              />
              <span>Allow saving optional build photos on this device</span>
            </label>

            <div className="pt-2 border-t border-[#202020]/10 space-y-1.5">
              <label
                htmlFor="onboarding-guardian-pin"
                className="flex items-center gap-1.5 text-xs font-bold text-[#202020]"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Optional 4-digit parent passcode (locks mode switching on this browser)</span>
              </label>
              <input
                id="onboarding-guardian-pin"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={guardianPin}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setGuardianPin(digits);
                  setPinError('');
                }}
                placeholder="4 digits (optional)"
                className="w-44 px-3 py-2 rounded-lg bg-white border border-[#202020]/20 text-sm font-mono tracking-widest text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
              {pinError && <p className="text-xs font-semibold text-[#E2231A]">{pinError}</p>}
            </div>
          </div>
        )}

        {/* Nickname field */}
        <div className="space-y-1.5">
          <label htmlFor="builder-nickname" className="block text-sm font-semibold text-[#202020]">
            Builder Nickname <span className="font-normal text-[#777777]">(Optional · Avoid full names)</span>
          </label>
          <input
            id="builder-nickname"
            type="text"
            maxLength={28}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder={selectedMode === 'family' ? 'e.g. The Kitchen Table Crew' : 'e.g. Captain Brick'}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#202020]/20 text-sm sm:text-base text-[#202020] placeholder:text-[#777777]/60 focus:outline-none focus:border-[#0055BF]"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
          <p className="text-xs text-[#777777]">
            Saved only on this device · No sign-up required
          </p>
          <button
            type="submit"
            className="px-6 py-3 min-h-[48px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm sm:text-base hover:bg-[#0055BF] transition-colors cursor-pointer whitespace-nowrap"
          >
            Enter Brick Quest
          </button>
        </div>
      </form>
    </div>
  );
};
