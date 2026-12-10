export type AppTab =
  | 'home'
  | 'explore'
  | 'create'
  | 'builds'
  | 'quests'
  | 'profile';

export type ExperienceMode = 'kids' | 'teen' | 'adult' | 'family';

export type CategoryId =
  | 'fantasy'
  | 'space'
  | 'city'
  | 'nature'
  | 'vehicles'
  | 'everyday';

export type ThemeChoice = CategoryId | 'surprise' | 'custom';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type TimeOption = '10m' | '20m' | '30m' | '45m' | '60m' | 'longer';

export type BrickCategory =
  | 'basic'
  | 'plates'
  | 'wheels'
  | 'windows'
  | 'slopes'
  | 'transparent'
  | 'technic'
  | 'special';

export type BuildMode = 'solo' | 'friend' | 'family' | 'group';

export type QuestPreference =
  | 'creative'
  | 'challenging'
  | 'imaginative'
  | 'realistic'
  | 'technical'
  | 'playful';

export type QuestStatus = 'draft' | 'active' | 'saved' | 'completed';

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface FamilyParticipant {
  id: string;
  name: string;
  role: string;
  objective: string;
  done: boolean;
}

export interface Quest {
  id: string;
  title: string;
  category: CategoryId;
  difficulty: DifficultyLevel;
  timeTarget: TimeOption;
  timeLabel: string;
  timeMinutes: number;
  buildMode: BuildMode;
  preference: QuestPreference;
  brickTypes: BrickCategory[];
  hasMixedBox: boolean;
  customPiecesNote?: string;
  customIdea?: string;
  story: string;
  objective: string;
  requirements: string[];
  constraints: string[];
  bonusChallenge: string;
  storyPrompt: string;
  checklist: ChecklistItem[];
  status: QuestStatus;
  notes: string;
  elapsedSeconds: number;
  timerRunning: boolean;
  createdAt: string;
  completedAt?: string;
  isFamilyCollaborative: boolean;
  participants: FamilyParticipant[];
  source: 'curated' | 'generated' | 'ai';
  sourceQuestId?: string;
  isTodaysSample?: boolean;
}

export interface QuestGeneratorInput {
  theme: ThemeChoice;
  customIdea: string;
  difficulty: DifficultyLevel;
  timeTarget: TimeOption;
  brickTypes: BrickCategory[];
  hasMixedBox: boolean;
  customPiecesNote: string;
  buildMode: BuildMode;
  preference: QuestPreference;
}

export interface BuildCreation {
  id: string;
  title: string;
  questId?: string;
  questTitle: string;
  category: CategoryId;
  difficulty: DifficultyLevel;
  description: string;
  favoritePart: string;
  notes: string;
  photoDataUrl?: string;
  hasPhoto?: boolean;
  completedAt: string;
}

export interface UserProfile {
  displayName: string;
  experienceMode: ExperienceMode;
  guardianPinEnabled: boolean;
  guardianPin?: string;
  guardianAllowPhotoUpload: boolean;
  preferredThemes: CategoryId[];
  preferredDifficulty: DifficultyLevel;
  interests: string[];
  privateGalleryOnly: boolean;
  hasEnteredApp: boolean;
  onboardingCompleted: boolean;
  activeDays: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  shortDescription: string;
  difficultyRange: string;
  accentHex: string;
  surfaceTint: string;
  textOnAccent: string;
}
