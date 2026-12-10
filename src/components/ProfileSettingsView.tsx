import React, { useState } from 'react';
import { ShieldCheck, Check, RotateCcw, Lock, Unlock } from 'lucide-react';
import { CATEGORY_LIST, EXPERIENCE_MODES } from '../data/catalog';
import { CategoryId, DifficultyLevel, ExperienceMode, UserProfile } from '../types/brickQuest';
import { computeRealStreak } from '../utils/storage';

interface ProfileSettingsViewProps {
  profile: UserProfile;
  completedCount: number;
  savedCount: number;
  buildsCount: number;
  onUpdateProfile: (next: UserProfile) => void;
  onResetAllData: () => void;
}

const INTEREST_OPTIONS = [
  'Creative Storytelling',
  'Architectural Builds',
  'Mechanical Tinkering',
  'Space & Sci-Fi',
  'Animals & Habitats',
  'Family Table Play',
];

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  profile,
  completedCount,
  savedCount,
  buildsCount,
  onUpdateProfile,
  onResetAllData,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  // Local parent passcode verification for Kids Mode controls
  const [guardianUnlocked, setGuardianUnlocked] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinAttempt, setPinAttempt] = useState('');
  const [pinAttemptError, setPinAttemptError] = useState('');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [newPinError, setNewPinError] = useState('');

  const realStreak = computeRealStreak(profile.activeDays);
  const isKidsLocked =
    profile.experienceMode === 'kids' &&
    profile.guardianPinEnabled &&
    Boolean(profile.guardianPin) &&
    !guardianUnlocked;

  const flashSaved = () => {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 1800);
  };

  const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    onUpdateProfile({ ...profile, [key]: value });
    flashSaved();
  };

  const toggleThemePref = (id: CategoryId) => {
    const exists = profile.preferredThemes.includes(id);
    const next = exists
      ? profile.preferredThemes.filter((t) => t !== id)
      : [...profile.preferredThemes, id];
    updateField('preferredThemes', next);
  };

  const toggleInterest = (interest: string) => {
    const exists = profile.interests.includes(interest);
    const next = exists
      ? profile.interests.filter((i) => i !== interest)
      : [...profile.interests, interest];
    updateField('interests', next);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinAttempt === profile.guardianPin) {
      setGuardianUnlocked(true);
      setPinModalOpen(false);
      setPinAttempt('');
      setPinAttemptError('');
    } else {
      setPinAttemptError('That passcode does not match. Please try again.');
    }
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPinDraft.length !== 4) {
      setNewPinError('Please enter a 4-digit passcode.');
      return;
    }
    onUpdateProfile({
      ...profile,
      guardianPin: newPinDraft,
      guardianPinEnabled: true,
    });
    setNewPinDraft('');
    setNewPinError('');
    setGuardianUnlocked(false);
    flashSaved();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
            Builder Profile & Settings
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
            {profile.displayName}
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Your preferences, quests, and builds are saved only in this browser on this device.
          </p>
        </div>

        {savedBanner && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237841]">
            <Check className="w-4 h-4" />
            Settings saved
          </span>
        )}
      </div>

      {/* Real Stats Strip */}
      <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
            {completedCount}
          </div>
          <div className="text-xs text-[#777777] mt-0.5">Quests completed</div>
        </div>
        <div>
          <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
            {buildsCount}
          </div>
          <div className="text-xs text-[#777777] mt-0.5">Saved builds</div>
        </div>
        <div>
          <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
            {savedCount}
          </div>
          <div className="text-xs text-[#777777] mt-0.5">Saved quests</div>
        </div>
        <div>
          <div className="font-mono font-bold text-2xl text-[#202020] tabular-nums">
            {realStreak}d
          </div>
          <div className="text-xs text-[#777777] mt-0.5">Active streak</div>
        </div>
      </section>

      {/* Display Name & Experience Mode */}
      <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-6">
        <div className="space-y-2">
          <label htmlFor="profile-display-name" className="block font-display font-bold text-base text-[#202020]">
            Builder Nickname
          </label>
          <p className="text-xs text-[#777777]">
            Use a playful nickname. Never enter real full names, birthdays, addresses, or school names.
          </p>
          <input
            id="profile-display-name"
            type="text"
            maxLength={28}
            value={profile.displayName}
            onChange={(e) => updateField('displayName', e.target.value)}
            className="w-full max-w-md px-4 py-2.5 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm font-medium text-[#202020]"
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-[#202020]/8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-base text-[#202020]">
              Experience Mode
            </h2>
            {isKidsLocked && (
              <button
                type="button"
                onClick={() => {
                  setPinAttempt('');
                  setPinAttemptError('');
                  setPinModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#FEF9E2] border border-[#F5C900] text-xs font-display font-bold text-[#202020] cursor-pointer hover:bg-[#F5C900]/40"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock Kids Mode Settings</span>
              </button>
            )}
            {profile.experienceMode === 'kids' && profile.guardianPinEnabled && guardianUnlocked && (
              <button
                type="button"
                onClick={() => setGuardianUnlocked(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#237841]/10 text-xs font-display font-bold text-[#237841] cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Parent unlocked · Re-lock</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EXPERIENCE_MODES.map((m) => {
              const active = profile.experienceMode === m.id;
              const lockedOut = isKidsLocked && m.id !== 'kids';
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    if (lockedOut) {
                      setPinAttempt('');
                      setPinAttemptError('');
                      setPinModalOpen(true);
                      return;
                    }
                    onUpdateProfile({
                      ...profile,
                      experienceMode: m.id as ExperienceMode,
                      preferredDifficulty: m.defaultDifficulty,
                    });
                    flashSaved();
                  }}
                  className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    lockedOut ? 'opacity-60' : ''
                  } ${
                    active
                      ? 'border-[#202020] bg-[#FEF9E2]/60'
                      : 'border-[#202020]/10 bg-[#FFFDF5] hover:border-[#202020]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-[#202020]">
                      {m.title}
                    </span>
                    <span className="text-[11px] font-medium text-[#777777]">
                      {m.ageBand}
                    </span>
                  </div>
                  <p className="text-xs text-[#777777] mt-1">{m.tagline}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Preferred Difficulty, Themes & Interests */}
      <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-6">
        <div className="space-y-2">
          <h2 className="font-display font-bold text-base text-[#202020]">
            Default Difficulty
          </h2>
          <div className="inline-flex flex-wrap gap-2">
            {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => updateField('preferredDifficulty', lvl)}
                className={`px-4 py-2 min-h-[40px] rounded-xl text-xs font-display font-bold capitalize cursor-pointer ${
                  profile.preferredDifficulty === lvl
                    ? 'bg-[#202020] text-white'
                    : 'bg-[#FFFDF5] border border-[#202020]/15 text-[#202020]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-[#202020]/8">
          <h2 className="font-display font-bold text-base text-[#202020]">
            Favourite Worlds
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((cat) => {
              const active = profile.preferredThemes.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleThemePref(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-display font-bold cursor-pointer ${
                    active
                      ? 'bg-[#0055BF] text-white'
                      : 'bg-[#FFFDF5] border border-[#202020]/15 text-[#202020]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-[#202020]/8">
          <h2 className="font-display font-bold text-base text-[#202020]">
            What You Enjoy Building
          </h2>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = profile.interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-display font-bold cursor-pointer ${
                    active
                      ? 'bg-[#237841] text-white'
                      : 'bg-[#FFFDF5] border border-[#202020]/15 text-[#202020]'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Privacy & Parent/Guardian Controls */}
      <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#237841]" />
          <h2 className="font-display font-bold text-lg text-[#202020]">
            Privacy & Parent Controls
          </h2>
        </div>

        <div className="space-y-3 text-sm">
          <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FFFDF5] border border-[#202020]/10 cursor-pointer">
            <input
              type="checkbox"
              checked={profile.guardianAllowPhotoUpload}
              onChange={(e) => {
                if (isKidsLocked) {
                  setPinAttempt('');
                  setPinAttemptError('');
                  setPinModalOpen(true);
                  return;
                }
                updateField('guardianAllowPhotoUpload', e.target.checked);
              }}
              className="w-4 h-4 mt-0.5 accent-[#202020]"
            />
            <div>
              <div className="font-bold text-[#202020]">
                Allow saving optional build photos on this device
              </div>
              <p className="text-xs text-[#777777] mt-0.5">
                Photos stay only in this browser’s storage. They are never uploaded, scanned, or shared with anyone.
              </p>
            </div>
          </label>

          {profile.experienceMode === 'kids' && (
            <div className="p-4 rounded-xl bg-[#FEF9E2] border border-[#F5C900] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#202020]">
                    Parent Passcode Lock (Kids Mode)
                  </div>
                  <p className="text-xs text-[#202020]/80 mt-0.5">
                    {profile.guardianPinEnabled && profile.guardianPin
                      ? 'Active on this browser. A 4-digit passcode is required to switch modes or change photo permissions.'
                      : 'Set a 4-digit passcode so young builders stay in Kids Mode on this browser.'}
                  </p>
                </div>

                {profile.guardianPinEnabled && profile.guardianPin && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!guardianUnlocked) {
                        setPinAttempt('');
                        setPinAttemptError('');
                        setPinModalOpen(true);
                        return;
                      }
                      onUpdateProfile({
                        ...profile,
                        guardianPinEnabled: false,
                        guardianPin: '',
                      });
                      setGuardianUnlocked(false);
                      flashSaved();
                    }}
                    className="px-3.5 py-2 min-h-[38px] rounded-lg bg-white border border-[#202020]/20 text-xs font-display font-bold text-[#202020] cursor-pointer hover:border-[#202020]"
                  >
                    {guardianUnlocked ? 'Remove Passcode Lock' : 'Unlock to Remove'}
                  </button>
                )}
              </div>

              {(!profile.guardianPinEnabled || !profile.guardianPin || guardianUnlocked) && (
                <form onSubmit={handleSaveNewPin} className="flex flex-wrap items-center gap-2 pt-1">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={newPinDraft}
                    onChange={(e) => {
                      setNewPinDraft(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setNewPinError('');
                    }}
                    placeholder={profile.guardianPin ? 'New 4-digit PIN' : 'Set 4-digit PIN'}
                    aria-label="Set 4-digit parent passcode"
                    className="w-40 px-3 py-2 rounded-lg bg-white border border-[#202020]/20 text-sm font-mono tracking-widest text-[#202020]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 min-h-[38px] rounded-lg bg-[#202020] text-[#FFFDF5] text-xs font-display font-bold cursor-pointer hover:bg-[#0055BF]"
                  >
                    {profile.guardianPin ? 'Update Passcode' : 'Lock with Passcode'}
                  </button>
                  {newPinError && (
                    <span className="text-xs font-semibold text-[#E2231A]">{newPinError}</span>
                  )}
                </form>
              )}
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-[#FFFDF5] border border-[#202020]/10 text-xs text-[#777777] leading-relaxed space-y-1.5">
          <p className="font-bold text-[#202020]">How Storage & Privacy Work</p>
          <p>
            Brick Quest stores your profile, quests, notes, and photos locally inside this browser only—there is no account login, cloud sync, public profile, chat, or advertising. The Kids Mode passcode lock only guards settings on this browser and is not a certified parental-control account.
          </p>
        </div>
      </section>

      {/* About & Independent Disclaimer */}
      <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-4">
        <h2 className="font-display font-bold text-lg text-[#202020]">
          About Brick Quest
        </h2>
        <p className="text-sm text-[#777777] leading-relaxed">
          LEGO — Brick Quest is an independent creative companion built to inspire hands-on building with physical bricks you already own. It offers imaginative building quests rather than official step-by-step instructions.
        </p>
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#202020]">
          INDEPENDENT CONCEPT EXPERIENCE. NOT AFFILIATED WITH LEGO.
        </p>

        <div className="pt-4 border-t border-[#202020]/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#777777]">
            Clear all saved quests, gallery builds, and preferences on this browser
          </span>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl border border-[#E2231A]/40 text-xs font-display font-bold text-[#E2231A] hover:bg-[#E2231A]/5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Data</span>
          </button>
        </div>
      </section>

      {/* Guardian PIN Unlock Modal */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#202020]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pin-unlock-title"
        >
          <form
            onSubmit={handleUnlockSubmit}
            className="w-full max-w-sm bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center gap-2 text-[#202020]">
              <Lock className="w-5 h-5" />
              <h3 id="pin-unlock-title" className="font-display font-bold text-xl">
                Parent Passcode
              </h3>
            </div>
            <p className="text-sm text-[#777777]">
              Enter your 4-digit parent passcode to unlock Kids Mode settings on this browser.
            </p>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              autoFocus
              value={pinAttempt}
              onChange={(e) => {
                setPinAttempt(e.target.value.replace(/\D/g, '').slice(0, 4));
                setPinAttemptError('');
              }}
              placeholder="4 digits"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#202020]/20 text-center text-lg font-mono tracking-[0.4em] text-[#202020] focus:outline-none focus:border-[#0055BF]"
            />
            {pinAttemptError && (
              <p className="text-xs font-semibold text-[#E2231A]">{pinAttemptError}</p>
            )}
            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                className="px-4 py-2 min-h-[42px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 min-h-[42px] rounded-xl bg-[#202020] text-[#FFFDF5] text-sm font-display font-bold hover:bg-[#0055BF] cursor-pointer"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reset Local Data Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-[#202020]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-6 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-xl text-[#202020]">
              Reset all local data?
            </h3>
            <p className="text-sm text-[#777777]">
              This will erase your saved quests, My Builds gallery, and settings on this browser and return to the cover screen.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 min-h-[42px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAllData();
                }}
                className="px-4 py-2 min-h-[42px] rounded-xl bg-[#E2231A] text-white text-sm font-display font-bold cursor-pointer"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
