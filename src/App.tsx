import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_LIST,
  DEFAULT_FAMILY_ROLES,
  EXPERIENCE_MODES,
  generateDeterministicQuest,
  getCuratedCatalog,
  getTimeMeta,
} from './data/catalog';
import {
  AppTab,
  BuildCreation,
  CategoryId,
  ExperienceMode,
  Quest,
  QuestGeneratorInput,
  UserProfile,
} from './types/brickQuest';
import {
  clearAllBrickQuestData,
  clearCreatorDraft,
  DEFAULT_PROFILE,
  deletePhotoFromIndexedDb,
  getTodayIsoDate,
  hydrateBuildPhotos,
  loadBuilds,
  loadCreatorDraft,
  loadProfile,
  loadUserQuests,
  saveBuilds,
  saveCreatorDraft,
  saveProfile,
  saveUserQuests,
} from './utils/storage';
import { CoverScreen } from './components/CoverScreen';
import { OnboardingModal } from './components/OnboardingModal';
import { AppShell } from './components/AppShell';
import { HomeDashboard } from './components/HomeDashboard';
import { ExploreFilters, ExploreView } from './components/ExploreView';
import { QuestCreator } from './components/QuestCreator';
import { QuestResultsView } from './components/QuestResultsView';
import { ActiveQuestView } from './components/ActiveQuestView';
import { BuildRevealModal } from './components/BuildRevealModal';
import { MyBuildsGallery } from './components/MyBuildsGallery';
import { QuestsManagementView } from './components/QuestsManagementView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { HelpModal } from './components/HelpModal';

function makeDefaultCreatorInput(prof: UserProfile): QuestGeneratorInput {
  return {
    theme: 'fantasy',
    customIdea: '',
    difficulty: prof.preferredDifficulty,
    timeTarget: prof.experienceMode === 'kids' ? '20m' : prof.experienceMode === 'adult' ? '45m' : '30m',
    brickTypes: ['basic', 'plates', 'slopes'],
    hasMixedBox: true,
    customPiecesNote: '',
    buildMode: prof.experienceMode === 'family' ? 'family' : 'solo',
    preference: 'creative',
  };
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [userQuests, setUserQuests] = useState<Quest[]>(() => loadUserQuests());
  const [builds, setBuilds] = useState<BuildCreation[]>(() => loadBuilds());

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [enteringApp, setEnteringApp] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  // Active sub-views
  const [resultQuest, setResultQuest] = useState<Quest | null>(null);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [revealModalState, setRevealModalState] = useState<{
    open: boolean;
    quest: Quest | null;
  }>({ open: false, quest: null });
  const [isGenerating, setIsGenerating] = useState(false);
  const [recentGeneratedTitles, setRecentGeneratedTitles] = useState<string[]>([]);

  const [exploreFilters, setExploreFilters] = useState<ExploreFilters>({
    query: '',
    category: 'all',
    difficulty: 'all',
    time: 'all',
    mode: 'all',
  });

  // Persistent 7-step Quest Creator draft
  const [initialDraft] = useState(() => loadCreatorDraft());
  const [creatorStep, setCreatorStep] = useState<number>(
    () => initialDraft?.step || 1
  );
  const [generatorInput, setGeneratorInput] = useState<QuestGeneratorInput>(
    () => initialDraft?.input || makeDefaultCreatorInput(loadProfile())
  );

  // Hydrate photos stored in IndexedDB after initial load
  useEffect(() => {
    let active = true;
    hydrateBuildPhotos(loadBuilds()).then((hydrated) => {
      if (!active) return;
      setBuilds((prev) => {
        const photoMap = new Map(hydrated.map((b) => [b.id, b.photoDataUrl]));
        let changed = false;
        const next = prev.map((b) => {
          const restored = photoMap.get(b.id);
          if (!b.photoDataUrl && restored) {
            changed = true;
            return { ...b, photoDataUrl: restored };
          }
          return b;
        });
        return changed ? next : prev;
      });
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist changes locally and surface any storage quota errors honestly
  useEffect(() => {
    const res = saveProfile(profile);
    if (!res.ok && res.error) setStorageWarning(res.error);
  }, [profile]);

  useEffect(() => {
    const res = saveUserQuests(userQuests);
    if (!res.ok && res.error) setStorageWarning(res.error);
  }, [userQuests]);

  useEffect(() => {
    const res = saveBuilds(builds);
    if (!res.ok && res.error) setStorageWarning(res.error);
  }, [builds]);

  useEffect(() => {
    saveCreatorDraft({ step: creatorStep, input: generatorInput });
  }, [creatorStep, generatorInput]);

  // Genuine 1-second timer tick for running active quests
  useEffect(() => {
    const anyRunning = userQuests.some(
      (q) => q.status === 'active' && q.timerRunning
    );
    if (!anyRunning) return;

    const timer = window.setInterval(() => {
      setUserQuests((prev) =>
        prev.map((q) =>
          q.status === 'active' && q.timerRunning
            ? { ...q, elapsedSeconds: q.elapsedSeconds + 1 }
            : q
        )
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [userQuests]);

  const curatedCatalog = useMemo(
    () => getCuratedCatalog(profile.experienceMode),
    [profile.experienceMode]
  );

  const todaysSampleQuest = useMemo(
    () => curatedCatalog.find((q) => q.isTodaysSample) || curatedCatalog[0],
    [curatedCatalog]
  );

  const activeQuests = useMemo(
    () => userQuests.filter((q) => q.status === 'active'),
    [userQuests]
  );
  const savedQuests = useMemo(
    () => userQuests.filter((q) => q.status === 'saved'),
    [userQuests]
  );
  const completedQuests = useMemo(
    () => userQuests.filter((q) => q.status === 'completed'),
    [userQuests]
  );

  const primaryActiveQuest = activeQuests[0] || null;
  const workspaceQuest =
    userQuests.find((q) => q.id === activeWorkspaceId) || null;

  const availableQuestsForReveal = useMemo(() => {
    const unseenCurated = curatedCatalog.filter(
      (c) => !userQuests.some((u) => u.title === c.title)
    );
    return [...userQuests, ...unseenCurated];
  }, [userQuests, curatedCatalog]);

  const findExistingNonCompletedQuest = (quest: Quest): Quest | undefined => {
    const sourceKey = quest.sourceQuestId || quest.id;
    return userQuests.find((q) => {
      if (q.id === quest.id) return true;
      if (q.status === 'completed') return false;
      if (quest.source === 'curated') {
        return (
          q.sourceQuestId === sourceKey ||
          q.title.toLowerCase() === quest.title.toLowerCase()
        );
      }
      return false;
    });
  };

  const recordActiveDay = () => {
    const today = getTodayIsoDate();
    setProfile((prev) =>
      prev.activeDays.includes(today)
        ? prev
        : { ...prev, activeDays: [...prev.activeDays, today] }
    );
  };

  const navigateToTab = (tab: AppTab) => {
    setResultQuest(null);
    setActiveWorkspaceId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCover = () => {
    setEnteringApp(true);
    window.setTimeout(() => {
      setProfile((prev) => ({ ...prev, hasEnteredApp: true }));
      setEnteringApp(false);
    }, 220);
  };

  const handleCompleteOnboarding = (
    mode: ExperienceMode,
    displayName: string,
    guardianAllowPhoto: boolean,
    guardianPin?: string
  ) => {
    const modeInfo = EXPERIENCE_MODES.find((m) => m.id === mode);
    const defaultDiff = modeInfo?.defaultDifficulty || 'intermediate';
    setProfile((prev) => ({
      ...prev,
      experienceMode: mode,
      displayName,
      guardianAllowPhotoUpload: guardianAllowPhoto,
      guardianPinEnabled: mode === 'kids' && Boolean(guardianPin),
      guardianPin: guardianPin || '',
      preferredDifficulty: defaultDiff,
      onboardingCompleted: true,
    }));
    setGeneratorInput((prev) => ({
      ...prev,
      difficulty: defaultDiff,
      timeTarget: mode === 'kids' ? '20m' : mode === 'adult' ? '45m' : '30m',
      buildMode: mode === 'family' ? 'family' : 'solo',
    }));
  };

  const openCreatorFlow = (presetCategory?: CategoryId) => {
    setResultQuest(null);
    setActiveWorkspaceId(null);
    if (presetCategory) {
      setGeneratorInput((prev) => ({
        ...prev,
        theme: presetCategory,
        difficulty: profile.preferredDifficulty,
        buildMode: profile.experienceMode === 'family' ? 'family' : prev.buildMode,
      }));
      setCreatorStep(1);
    }
    setActiveTab('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetCreatorDraft = () => {
    clearCreatorDraft();
    setCreatorStep(1);
    setGeneratorInput(makeDefaultCreatorInput(profile));
  };

  const handleGenerateQuest = async (input: QuestGeneratorInput) => {
    setGeneratorInput(input);
    setIsGenerating(true);

    const avoidTitles = Array.from(
      new Set([
        ...userQuests.map((q) => q.title),
        ...recentGeneratedTitles,
        ...(resultQuest ? [resultQuest.title] : []),
      ])
    );

    const resolvedCategory: CategoryId =
      input.theme === 'surprise'
        ? CATEGORY_LIST[Math.floor(Math.random() * CATEGORY_LIST.length)].id
        : input.theme === 'custom'
        ? 'everyday'
        : input.theme;

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 7000);
      const res = await fetch('/api/generate-quest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          theme: resolvedCategory,
          customIdea: input.theme === 'custom' ? input.customIdea : '',
          difficulty: input.difficulty,
          timeLabel: getTimeMeta(input.timeTarget).label,
          brickTypes: input.brickTypes,
          hasMixedBox: input.hasMixedBox,
          customPiecesNote: input.customPiecesNote,
          buildMode: input.buildMode,
          preference: input.preference,
          experienceMode: profile.experienceMode,
          avoidTitles,
        }),
      });
      window.clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data?.mode === 'ai' && data?.quest?.title) {
          const aiQ = data.quest;
          const timeMeta = getTimeMeta(input.timeTarget);
          const id = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
          const isFamily = input.buildMode !== 'solo';
          const rolesSource: { role: string; objective: string }[] =
            Array.isArray(aiQ.familyRoles) && aiQ.familyRoles.length > 0
              ? aiQ.familyRoles
              : DEFAULT_FAMILY_ROLES[resolvedCategory];
          const count = input.buildMode === 'friend' ? 2 : 4;

          const generated: Quest = {
            id,
            title: String(aiQ.title),
            category: resolvedCategory,
            difficulty: input.difficulty,
            timeTarget: input.timeTarget,
            timeLabel: timeMeta.label,
            timeMinutes: timeMeta.minutes,
            buildMode: input.buildMode,
            preference: input.preference,
            brickTypes: input.brickTypes,
            hasMixedBox: input.hasMixedBox,
            customPiecesNote: input.customPiecesNote || undefined,
            customIdea: input.theme === 'custom' ? input.customIdea : undefined,
            story: String(aiQ.story || ''),
            objective: String(aiQ.objective || ''),
            requirements: Array.isArray(aiQ.requirements) ? aiQ.requirements.map(String) : [],
            constraints: Array.isArray(aiQ.constraints) ? aiQ.constraints.map(String) : [],
            bonusChallenge: String(aiQ.bonusChallenge || ''),
            storyPrompt: String(aiQ.storyPrompt || ''),
            checklist: (Array.isArray(aiQ.checklist) && aiQ.checklist.length
              ? aiQ.checklist
              : ['Sort starter bricks', 'Build main structure', 'Add constraints & test']
            ).map((text: string, idx: number) => ({
              id: `${id}-chk-${idx + 1}`,
              text: String(text),
              done: false,
            })),
            status: 'draft',
            notes: '',
            elapsedSeconds: 0,
            timerRunning: false,
            createdAt: new Date().toISOString(),
            isFamilyCollaborative: isFamily,
            participants: isFamily
              ? rolesSource.slice(0, count).map((r, idx) => ({
                  id: `part-${idx + 1}`,
                  name: `Builder ${idx + 1}`,
                  role: String(r.role),
                  objective: String(r.objective),
                  done: false,
                }))
              : [],
            source: 'ai',
          };

          setRecentGeneratedTitles((prev) => [generated.title, ...prev].slice(0, 15));
          setResultQuest(generated);
          setIsGenerating(false);
          return;
        }
      }
    } catch {
      // Fall through cleanly to deterministic engine
    }

    await new Promise((r) => window.setTimeout(r, 350));
    const fallbackQuest = generateDeterministicQuest(
      input,
      profile.experienceMode,
      avoidTitles
    );
    setRecentGeneratedTitles((prev) => [fallbackQuest.title, ...prev].slice(0, 15));
    setResultQuest(fallbackQuest);
    setIsGenerating(false);
  };

  const upsertUserQuest = (quest: Quest) => {
    setUserQuests((prev) => {
      const idx = prev.findIndex((q) => q.id === quest.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = quest;
        return copy;
      }
      return [quest, ...prev];
    });
  };

  const handleStartBuilding = (quest: Quest) => {
    recordActiveDay();
    const existing = findExistingNonCompletedQuest(quest);
    const activeInstance: Quest = existing
      ? {
          ...existing,
          checklist:
            existing.id === quest.id ? quest.checklist : existing.checklist,
          status: 'active',
        }
      : {
          ...quest,
          id: quest.source === 'curated' ? `${quest.id}-${Date.now()}` : quest.id,
          sourceQuestId: quest.source === 'curated' ? quest.id : quest.sourceQuestId,
          status: 'active',
          createdAt: new Date().toISOString(),
        };

    upsertUserQuest(activeInstance);
    setResultQuest(null);
    setActiveWorkspaceId(activeInstance.id);
    setActiveTab('quests');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveQuest = (quest: Quest) => {
    const existing = findExistingNonCompletedQuest(quest);
    if (existing) {
      const merged: Quest = {
        ...existing,
        checklist:
          existing.id === quest.id ? quest.checklist : existing.checklist,
        status: existing.status === 'active' ? 'active' : 'saved',
      };
      upsertUserQuest(merged);
      if (resultQuest?.id === quest.id) {
        setResultQuest(merged);
      }
      return;
    }

    const savedInstance: Quest = {
      ...quest,
      id: quest.source === 'curated' ? `${quest.id}-saved-${Date.now()}` : quest.id,
      sourceQuestId: quest.source === 'curated' ? quest.id : quest.sourceQuestId,
      status: 'saved',
      createdAt: new Date().toISOString(),
    };
    upsertUserQuest(savedInstance);
    if (resultQuest?.id === quest.id) {
      setResultQuest(savedInstance);
    }
  };

  const handleMarkQuestCompleted = (quest: Quest) => {
    recordActiveDay();
    const existing = userQuests.find((q) => q.id === quest.id) || findExistingNonCompletedQuest(quest);
    const completedInstance: Quest = existing
      ? {
          ...existing,
          ...quest,
          id: existing.id,
          status: 'completed',
          timerRunning: false,
          completedAt: existing.completedAt || quest.completedAt || getTodayIsoDate(),
        }
      : {
          ...quest,
          id: quest.source === 'curated' ? `${quest.id}-done-${Date.now()}` : quest.id,
          sourceQuestId: quest.source === 'curated' ? quest.id : quest.sourceQuestId,
          status: 'completed',
          timerRunning: false,
          completedAt: getTodayIsoDate(),
          createdAt: quest.createdAt || new Date().toISOString(),
        };
    upsertUserQuest(completedInstance);
  };

  const handleSaveCreationFromReveal = (
    creation: BuildCreation,
    linkedQuest: Quest | null
  ) => {
    recordActiveDay();
    if (linkedQuest) {
      const existing =
        userQuests.find((q) => q.id === linkedQuest.id) ||
        findExistingNonCompletedQuest(linkedQuest);
      const completedQuest: Quest = existing
        ? {
            ...existing,
            status: 'completed',
            timerRunning: false,
            completedAt:
              creation.completedAt || existing.completedAt || getTodayIsoDate(),
          }
        : {
            ...linkedQuest,
            id:
              linkedQuest.source === 'curated'
                ? `${linkedQuest.id}-done-${Date.now()}`
                : linkedQuest.id,
            sourceQuestId:
              linkedQuest.source === 'curated'
                ? linkedQuest.id
                : linkedQuest.sourceQuestId,
            status: 'completed',
            timerRunning: false,
            completedAt: creation.completedAt || getTodayIsoDate(),
            createdAt: linkedQuest.createdAt || new Date().toISOString(),
          };
      upsertUserQuest(completedQuest);
      setBuilds((prev) => [{ ...creation, questId: completedQuest.id }, ...prev]);
    } else {
      setBuilds((prev) => [creation, ...prev]);
    }
    setRevealModalState({ open: false, quest: null });
    setActiveWorkspaceId(null);
    setActiveTab('builds');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartCompletedQuest = (quest: Quest) => {
    const fresh: Quest = {
      ...quest,
      id: `rebuilt-${Date.now()}`,
      sourceQuestId: quest.sourceQuestId || quest.id,
      status: 'active',
      elapsedSeconds: 0,
      timerRunning: false,
      completedAt: undefined,
      checklist: quest.checklist.map((c) => ({ ...c, done: false })),
      participants: quest.participants.map((p) => ({ ...p, done: false })),
      createdAt: new Date().toISOString(),
    };
    upsertUserQuest(fresh);
    setActiveWorkspaceId(fresh.id);
    setActiveTab('quests');
  };

  const handleResetAllData = () => {
    clearAllBrickQuestData();
    setUserQuests([]);
    setBuilds([]);
    setResultQuest(null);
    setActiveWorkspaceId(null);
    setRecentGeneratedTitles([]);
    setStorageWarning(null);
    setCreatorStep(1);
    setGeneratorInput(makeDefaultCreatorInput(DEFAULT_PROFILE));
    setProfile(DEFAULT_PROFILE);
    setActiveTab('home');
  };

  // Show Cover Screen until user enters
  if (!profile.hasEnteredApp) {
    return (
      <div className={`transition-opacity duration-200 ${enteringApp ? 'opacity-0' : 'opacity-100'}`}>
        <CoverScreen onStartQuest={handleStartCover} />
      </div>
    );
  }

  // Decide active main viewport content
  const renderMainContent = () => {
    if (workspaceQuest) {
      return (
        <ActiveQuestView
          quest={workspaceQuest}
          onUpdateQuest={upsertUserQuest}
          onMarkCompletedOnly={handleMarkQuestCompleted}
          onCompleteMission={(q) => setRevealModalState({ open: true, quest: q })}
          onAbandonQuest={(id) => {
            setUserQuests((prev) => prev.filter((q) => q.id !== id));
            setActiveWorkspaceId(null);
          }}
          onBackToQuests={() => setActiveWorkspaceId(null)}
        />
      );
    }

    if (resultQuest) {
      const existingMatch = findExistingNonCompletedQuest(resultQuest);
      const isSaved = Boolean(existingMatch && existingMatch.status === 'saved');
      return (
        <QuestResultsView
          quest={resultQuest}
          isSaved={isSaved}
          onStartBuilding={handleStartBuilding}
          onSaveQuest={handleSaveQuest}
          onRegenerate={() => {
            setResultQuest(null);
            setCreatorStep(7);
            setActiveTab('create');
            handleGenerateQuest(generatorInput);
          }}
          onEditPreferences={() => {
            setResultQuest(null);
            setCreatorStep(7);
            setActiveTab('create');
          }}
          onBackToExplore={() => {
            setResultQuest(null);
            setActiveTab('explore');
          }}
          onUpdateQuest={(updated) => {
            setResultQuest(updated);
            if (userQuests.some((q) => q.id === updated.id)) {
              upsertUserQuest(updated);
            }
          }}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeDashboard
            profile={profile}
            activeQuest={primaryActiveQuest}
            completedCount={completedQuests.length}
            todaysSampleQuest={todaysSampleQuest}
            latestBuilds={builds}
            onCreateQuest={() => openCreatorFlow()}
            onExploreAll={() => {
              setExploreFilters({
                query: '',
                category: 'all',
                difficulty: 'all',
                time: 'all',
                mode: 'all',
              });
              navigateToTab('explore');
            }}
            onExploreCategory={(category) => {
              setExploreFilters({
                query: '',
                category,
                difficulty: 'all',
                time: 'all',
                mode: 'all',
              });
              navigateToTab('explore');
            }}
            onResumeActiveQuest={(q) => {
              setActiveWorkspaceId(q.id);
              setActiveTab('quests');
            }}
            onOpenQuestBrief={(q) => setResultQuest(q)}
            onOpenBuildsGallery={() => navigateToTab('builds')}
          />
        );

      case 'explore':
        return (
          <ExploreView
            catalog={curatedCatalog}
            filters={exploreFilters}
            onChangeFilters={setExploreFilters}
            onOpenQuest={(q) => setResultQuest(q)}
            onCreateQuest={() =>
              openCreatorFlow(
                exploreFilters.category === 'all' ? undefined : exploreFilters.category
              )
            }
          />
        );

      case 'create':
        return (
          <QuestCreator
            step={creatorStep}
            form={generatorInput}
            experienceMode={profile.experienceMode}
            isGenerating={isGenerating}
            onChangeStep={setCreatorStep}
            onChangeForm={setGeneratorInput}
            onResetDraft={handleResetCreatorDraft}
            onGenerate={handleGenerateQuest}
            onCancel={() => navigateToTab('home')}
          />
        );

      case 'builds':
        return (
          <MyBuildsGallery
            builds={builds}
            availableQuests={availableQuestsForReveal}
            allowPhotoUpload={profile.guardianAllowPhotoUpload}
            onUpdateBuild={(updated) =>
              setBuilds((prev) =>
                prev.map((b) => (b.id === updated.id ? updated : b))
              )
            }
            onDeleteBuild={(id) => {
              void deletePhotoFromIndexedDb(id);
              setBuilds((prev) => prev.filter((b) => b.id !== id));
            }}
            onOpenBuildReveal={() =>
              setRevealModalState({
                open: true,
                quest: primaryActiveQuest || completedQuests[0] || null,
              })
            }
            onCreateQuest={() => openCreatorFlow()}
          />
        );

      case 'quests':
        return (
          <QuestsManagementView
            quests={userQuests}
            curatedCatalog={curatedCatalog}
            builds={builds}
            onStartOrResumeQuest={handleStartBuilding}
            onSaveForLater={handleSaveQuest}
            onMarkCompleted={handleMarkQuestCompleted}
            onRevealBuild={(q) => setRevealModalState({ open: true, quest: q })}
            onOpenBuildsGallery={() => navigateToTab('builds')}
            onViewBrief={(q) => setResultQuest(q)}
            onRestartQuest={handleRestartCompletedQuest}
            onDeleteQuest={(id) =>
              setUserQuests((prev) => prev.filter((q) => q.id !== id))
            }
            onCreateQuest={() => openCreatorFlow()}
          />
        );

      case 'profile':
        return (
          <ProfileSettingsView
            profile={profile}
            completedCount={completedQuests.length}
            savedCount={savedQuests.length}
            buildsCount={builds.length}
            onUpdateProfile={setProfile}
            onResetAllData={handleResetAllData}
          />
        );
    }
  };

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onQuickSearch={() => {
          setResultQuest(null);
          setActiveWorkspaceId(null);
          setActiveTab('explore');
        }}
        onOpenHelp={() => setHelpOpen(true)}
        experienceMode={profile.experienceMode}
        activeQuestCount={activeQuests.length}
      >
        {storageWarning && (
          <div
            role="alert"
            className="mb-6 rounded-xl bg-[#FEF9E2] border border-[#E2231A]/40 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-[#202020]"
          >
            <span className="font-semibold">{storageWarning}</span>
            <button
              type="button"
              onClick={() => setStorageWarning(null)}
              className="text-xs font-bold text-[#E2231A] hover:underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
        {renderMainContent()}
      </AppShell>

      {!profile.onboardingCompleted && (
        <OnboardingModal
          initialMode={profile.experienceMode}
          initialName={profile.displayName}
          onComplete={handleCompleteOnboarding}
        />
      )}

      {revealModalState.open && (
        <BuildRevealModal
          initialQuest={revealModalState.quest}
          availableQuests={availableQuestsForReveal}
          allowPhotoUpload={profile.guardianAllowPhotoUpload}
          onSaveCreation={handleSaveCreationFromReveal}
          onClose={() => setRevealModalState({ open: false, quest: null })}
        />
      )}

      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
    </>
  );
}
