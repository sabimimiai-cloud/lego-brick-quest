import { BuildCreation, Quest, QuestGeneratorInput, UserProfile } from '../types/brickQuest';

const STORAGE_KEYS = {
  profile: 'brickquest_profile_v1',
  quests: 'brickquest_quests_v1',
  builds: 'brickquest_builds_v1',
  selectedQuestId: 'brickquest_selected_quest_v1',
  creatorDraft: 'brickquest_creator_draft_v1',
};

const IDB_NAME = 'brickquest_media_v1';
const IDB_STORE = 'photos';
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB raw file limit
const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export interface CreatorDraftState {
  step: number;
  input: QuestGeneratorInput;
}

export interface StorageResult {
  ok: boolean;
  error?: string;
}

export const DEFAULT_PROFILE: UserProfile = {
  displayName: 'Master Builder',
  experienceMode: 'adult',
  guardianPinEnabled: false,
  guardianPin: '',
  guardianAllowPhotoUpload: true,
  preferredThemes: ['fantasy', 'city'],
  preferredDifficulty: 'intermediate',
  interests: ['Creative Storytelling', 'Architectural Builds'],
  privateGalleryOnly: true,
  hasEnteredApp: false,
  onboardingCompleted: false,
  activeDays: [],
};

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

// IndexedDB helper for reliable local photo persistence beyond 5MB localStorage limits
function openPhotoDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function savePhotoToIndexedDb(buildId: string, dataUrl: string): Promise<boolean> {
  const db = await openPhotoDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(dataUrl, buildId);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

export async function deletePhotoFromIndexedDb(buildId: string): Promise<void> {
  const db = await openPhotoDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(buildId);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function clearPhotosFromIndexedDb(): Promise<void> {
  const db = await openPhotoDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function loadPhotoFromIndexedDb(buildId: string): Promise<string | undefined> {
  const db = await openPhotoDb();
  if (!db) return undefined;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(buildId);
      req.onsuccess = () => {
        const res = typeof req.result === 'string' ? req.result : undefined;
        db.close();
        resolve(res);
      };
      req.onerror = () => {
        db.close();
        resolve(undefined);
      };
    } catch {
      db.close();
      resolve(undefined);
    }
  });
}

export async function hydrateBuildPhotos(builds: BuildCreation[]): Promise<BuildCreation[]> {
  if (!builds.length || typeof indexedDB === 'undefined') return builds;
  const results = await Promise.all(
    builds.map(async (b) => {
      if (b.photoDataUrl) return b;
      if (!b.hasPhoto) return b;
      const stored = await loadPhotoFromIndexedDb(b.id);
      return stored ? { ...b, photoDataUrl: stored } : b;
    })
  );
  return results;
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profile);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_PROFILE;
    const validModes = new Set(['kids', 'teen', 'adult', 'family']);
    const validDiffs = new Set(['beginner', 'intermediate', 'advanced']);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName.trim()
          ? parsed.displayName
          : DEFAULT_PROFILE.displayName,
      experienceMode:
        typeof parsed.experienceMode === 'string' && validModes.has(parsed.experienceMode)
          ? (parsed.experienceMode as UserProfile['experienceMode'])
          : DEFAULT_PROFILE.experienceMode,
      preferredDifficulty:
        typeof parsed.preferredDifficulty === 'string' && validDiffs.has(parsed.preferredDifficulty)
          ? (parsed.preferredDifficulty as UserProfile['preferredDifficulty'])
          : DEFAULT_PROFILE.preferredDifficulty,
      preferredThemes: Array.isArray(parsed.preferredThemes)
        ? (parsed.preferredThemes as UserProfile['preferredThemes'])
        : DEFAULT_PROFILE.preferredThemes,
      interests: Array.isArray(parsed.interests)
        ? (parsed.interests as string[])
        : DEFAULT_PROFILE.interests,
      activeDays: Array.isArray(parsed.activeDays)
        ? parsed.activeDays.filter((d): d is string => typeof d === 'string')
        : [],
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): StorageResult {
  try {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Could not save your profile to browser storage.',
    };
  }
}

export function loadCreatorDraft(): CreatorDraftState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.creatorDraft);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      isPlainObject(parsed) &&
      typeof parsed.step === 'number' &&
      parsed.step >= 1 &&
      parsed.step <= 7 &&
      isPlainObject(parsed.input)
    ) {
      return parsed as unknown as CreatorDraftState;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCreatorDraft(draft: CreatorDraftState): StorageResult {
  try {
    localStorage.setItem(STORAGE_KEYS.creatorDraft, JSON.stringify(draft));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not save draft progress in browser storage.' };
  }
}

export function clearCreatorDraft() {
  try {
    localStorage.removeItem(STORAGE_KEYS.creatorDraft);
  } catch {
    // Ignore
  }
}

function isValidQuestRecord(q: unknown): q is Quest {
  return (
    isPlainObject(q) &&
    typeof q.id === 'string' &&
    q.id.trim().length > 0 &&
    typeof q.title === 'string' &&
    q.title.trim().length > 0 &&
    typeof q.category === 'string' &&
    Array.isArray(q.checklist) &&
    typeof q.status === 'string'
  );
}

export function loadUserQuests(): Quest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.quests);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed.filter((item): item is Quest => {
      if (!isValidQuestRecord(item)) return false;
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  } catch {
    return [];
  }
}

export function saveUserQuests(quests: Quest[]): StorageResult {
  try {
    localStorage.setItem(STORAGE_KEYS.quests, JSON.stringify(quests));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Browser storage is full or restricted—latest quest changes may not persist.',
    };
  }
}

function isValidBuildRecord(b: unknown): b is BuildCreation {
  return (
    isPlainObject(b) &&
    typeof b.id === 'string' &&
    b.id.trim().length > 0 &&
    typeof b.title === 'string' &&
    b.title.trim().length > 0 &&
    typeof b.category === 'string'
  );
}

export function loadBuilds(): BuildCreation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.builds);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed.filter((item): item is BuildCreation => {
      if (!isValidBuildRecord(item)) return false;
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  } catch {
    return [];
  }
}

export function saveBuilds(builds: BuildCreation[]): StorageResult {
  // Mirror photos to IndexedDB asynchronously for durable higher-capacity local storage
  for (const b of builds) {
    if (b.photoDataUrl) {
      void savePhotoToIndexedDb(b.id, b.photoDataUrl);
    }
  }

  const normalized = builds.map((b) => ({
    ...b,
    hasPhoto: Boolean(b.photoDataUrl || b.hasPhoto),
  }));

  try {
    localStorage.setItem(STORAGE_KEYS.builds, JSON.stringify(normalized));
    return { ok: true };
  } catch {
    // If localStorage hits its ~5MB quota due to inline photo base64 strings,
    // store metadata cleanly in localStorage while photos persist in IndexedDB.
    try {
      const metadataOnly = normalized.map(({ photoDataUrl: _omit, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEYS.builds, JSON.stringify(metadataOnly));
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Browser storage is full or unavailable—could not save this build locally.',
      };
    }
  }
}

export function clearAllBrickQuestData() {
  try {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore
  }
  void clearPhotosFromIndexedDb();
}

export function getTodayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function toDateInputValue(isoOrDate: string): string {
  if (!isoOrDate) return getTodayIsoDate();
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoOrDate)) return isoOrDate;
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) return getTodayIsoDate();
  return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}`;
}

export function formatDisplayDate(isoOrDate: string): string {
  if (!isoOrDate) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoOrDate)) {
    const [y, m, d] = isoOrDate.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString();
  }
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) return isoOrDate;
  return parsed.toLocaleDateString();
}

export function computeRealStreak(activeDays: string[]): number {
  if (!activeDays.length) return 0;
  const uniqueSorted = Array.from(new Set(activeDays)).sort().reverse();
  const today = getTodayIsoDate();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  if (uniqueSorted[0] !== today && uniqueSorted[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 0; i < uniqueSorted.length - 1; i++) {
    const current = new Date(uniqueSorted[i] + 'T12:00:00');
    const prev = new Date(uniqueSorted[i + 1] + 'T12:00:00');
    const diffDays = Math.round((current.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function validateImageFile(file: File): string | null {
  const mime = (file.type || '').toLowerCase();
  const name = (file.name || '').toLowerCase();
  const looksLikeAllowedExt = /\.(jpe?g|png|webp|gif)$/.test(name);

  if (mime === 'image/svg+xml' || (!ALLOWED_IMAGE_MIME.has(mime) && !looksLikeAllowedExt)) {
    return 'Unsupported file format. Please choose a JPG, PNG, WebP, or GIF photo.';
  }
  if (file.size === 0) {
    return 'That image file appears empty. Please choose another photo.';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'That photo is over 15 MB. Please choose a smaller image.';
  }
  return null;
}

export function compressImageFile(file: File, maxDimension = 800): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    return Promise.reject(new Error(validationError));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        reject(new Error('Could not open that image. Please try a JPG or PNG photo.'));
      img.onload = () => {
        const encode = (dim: number, quality: number) => {
          const canvas = document.createElement('canvas');
          let { width, height } = img;
          if (width > dim || height > dim) {
            if (width >= height) {
              height = Math.round((height * dim) / width);
              width = dim;
            } else {
              width = Math.round((width * dim) / height);
              height = dim;
            }
          }
          canvas.width = Math.max(1, width);
          canvas.height = Math.max(1, height);
          const ctx = canvas.getContext('2d');
          if (!ctx) return String(reader.result);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL('image/jpeg', quality);
        };

        let result = encode(maxDimension, 0.78);
        if (result.length > 360_000) {
          result = encode(640, 0.68);
        }
        resolve(result);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function formatDurationClock(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
