import React, { useMemo, useState } from 'react';
import { Award, Upload, X, ShieldAlert, Calendar } from 'lucide-react';
import { CATEGORY_LIST } from '../data/catalog';
import { BuildCreation, CategoryId, DifficultyLevel, Quest } from '../types/brickQuest';
import { compressImageFile, getTodayIsoDate } from '../utils/storage';
import { BuildPlaceholderIllustration } from './BrickArtwork';

interface BuildRevealModalProps {
  initialQuest: Quest | null;
  availableQuests: Quest[];
  allowPhotoUpload: boolean;
  onSaveCreation: (creation: BuildCreation, linkedQuest: Quest | null) => void;
  onClose: () => void;
}

const FREE_BUILD_ID = '__free_build__';

export const BuildRevealModal: React.FC<BuildRevealModalProps> = ({
  initialQuest,
  availableQuests,
  allowPhotoUpload,
  onSaveCreation,
  onClose,
}) => {
  const uniqueQuests = useMemo(() => {
    const map = new Map<string, Quest>();
    if (initialQuest) map.set(initialQuest.id, initialQuest);
    availableQuests.forEach((q) => {
      if (!map.has(q.id)) map.set(q.id, q);
    });
    return Array.from(map.values());
  }, [initialQuest, availableQuests]);

  const [selectedQuestId, setSelectedQuestId] = useState<string>(
    initialQuest?.id || FREE_BUILD_ID
  );
  const selectedQuest = useMemo(
    () => uniqueQuests.find((q) => q.id === selectedQuestId) || null,
    [uniqueQuests, selectedQuestId]
  );

  const [freeCategory, setFreeCategory] = useState<CategoryId>(
    initialQuest?.category || 'fantasy'
  );
  const [freeDifficulty, setFreeDifficulty] = useState<DifficultyLevel>(
    initialQuest?.difficulty || 'intermediate'
  );
  const [title, setTitle] = useState(
    initialQuest ? `${initialQuest.title} Build` : ''
  );
  const [description, setDescription] = useState('');
  const [favoritePart, setFavoritePart] = useState('');
  const [completedDate, setCompletedDate] = useState<string>(getTodayIsoDate());
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [uploadError, setUploadError] = useState('');
  const [formError, setFormError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const activeCategory: CategoryId = selectedQuest ? selectedQuest.category : freeCategory;

  const handleQuestChange = (nextId: string) => {
    setSelectedQuestId(nextId);
    const nextQuest = uniqueQuests.find((q) => q.id === nextId);
    if (nextQuest && (!title.trim() || title.endsWith(' Build'))) {
      setTitle(`${nextQuest.title} Build`);
    }
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setPhotoDataUrl(dataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Could not read that image. Try a JPG, PNG, or WebP photo.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving || uploading) return;

    const cleanTitle = title.trim();
    const cleanDesc = description.trim();
    if (!cleanTitle) {
      setFormError('Give your creation a name first so you can spot it in My Builds.');
      return;
    }
    if (!cleanDesc) {
      setFormError('Add a short note about what you built before saving.');
      return;
    }

    setFormError('');
    setIsSaving(true);
    const creation: BuildCreation = {
      id: `build-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      questId: selectedQuest?.id,
      questTitle: selectedQuest ? selectedQuest.title : 'Free Build (Own Idea)',
      category: activeCategory,
      difficulty: selectedQuest ? selectedQuest.difficulty : freeDifficulty,
      description: cleanDesc,
      favoritePart: favoritePart.trim() || 'Bringing the main idea together.',
      notes: selectedQuest?.notes || '',
      photoDataUrl,
      hasPhoto: Boolean(photoDataUrl),
      completedAt: completedDate || getTodayIsoDate(),
    };
    onSaveCreation(creation, selectedQuest);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#202020]/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reveal-heading"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-[#FFFDF5] rounded-3xl border border-[#202020]/15 shadow-2xl p-6 sm:p-8 my-auto space-y-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#237841]">
              <Award className="w-4 h-4" />
              <span>Build Reveal</span>
            </div>
            <h2 id="reveal-heading" className="font-display font-extrabold text-2xl sm:text-3xl text-[#202020]">
              Celebrate what you built!
            </h2>
            <p className="text-sm text-[#777777]">
              Give your finished creation a spot in your private My Builds shelf.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Build Reveal"
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#202020]/12 hover:bg-[#202020]/5 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5 text-[#202020]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
          {/* Left: Photo Upload or Illustrated Badge */}
          <div className="sm:col-span-5 space-y-2.5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#202020]/12 bg-[#F8F5EA]">
              {photoDataUrl ? (
                <img
                  src={photoDataUrl}
                  alt={title || 'Uploaded brick creation'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <BuildPlaceholderIllustration category={activeCategory} />
              )}
            </div>

            {allowPhotoUpload ? (
              <div className="space-y-1.5">
                <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] rounded-xl border border-[#202020]/20 bg-white text-xs font-display font-bold text-[#202020] hover:border-[#0055BF] cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? 'Loading...' : photoDataUrl ? 'Change Photo' : 'Add a Photo (Optional)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                </label>
                {photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoDataUrl(undefined)}
                    className="w-full text-xs text-[#E2231A] font-semibold hover:underline cursor-pointer"
                  >
                    Remove photo
                  </button>
                )}
                {uploadError && <p className="text-xs text-[#E2231A]">{uploadError}</p>}
                <p className="text-[11px] text-[#777777] leading-snug">
                  Saved only in this browser. Photos stay private and are never scanned.
                </p>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-[#FEF9E2] border border-[#F5C900] text-[11px] text-[#202020] flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Photo uploads are turned off in Guardian settings. Saving with an illustrated card instead.</span>
              </div>
            )}
          </div>

          {/* Right: Creation Details */}
          <div className="sm:col-span-7 space-y-3.5">
            <label className="block space-y-1">
              <span className="block text-sm font-bold text-[#202020]">
                Name of your creation
              </span>
              <input
                type="text"
                maxLength={60}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="e.g. Mossy Treehouse Castle"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#202020]/20 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-sm font-bold text-[#202020]">
                Did this come from a quest?
              </span>
              <select
                value={selectedQuestId}
                onChange={(e) => handleQuestChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#202020]/20 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              >
                <option value={FREE_BUILD_ID}>Free Build / My Own Idea</option>
                {uniqueQuests.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.title}
                  </option>
                ))}
              </select>
            </label>

            {!selectedQuest && (
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="block text-xs font-bold text-[#777777]">Theme</span>
                  <select
                    value={freeCategory}
                    onChange={(e) => setFreeCategory(e.target.value as CategoryId)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#202020]/20 text-xs font-medium text-[#202020]"
                  >
                    {CATEGORY_LIST.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="block text-xs font-bold text-[#777777]">Difficulty</span>
                  <select
                    value={freeDifficulty}
                    onChange={(e) => setFreeDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#202020]/20 text-xs font-medium text-[#202020]"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </label>
              </div>
            )}

            <label className="block space-y-1">
              <span className="flex items-center gap-1.5 text-sm font-bold text-[#202020]">
                <Calendar className="w-3.5 h-3.5 text-[#777777]" />
                <span>Completion date</span>
              </span>
              <input
                type="date"
                required
                value={completedDate}
                max={getTodayIsoDate()}
                onChange={(e) => setCompletedDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#202020]/20 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-sm font-bold text-[#202020]">
                Short description
              </span>
              <textarea
                rows={3}
                maxLength={240}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Tell the story of what you built or how you solved the challenge."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#202020]/20 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-sm font-bold text-[#202020]">
                Favourite part <span className="font-normal text-[#777777]">(Optional)</span>
              </span>
              <input
                type="text"
                maxLength={100}
                value={favoritePart}
                onChange={(e) => setFavoritePart(e.target.value)}
                placeholder="e.g. The secret trapdoor under the stairs"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#202020]/20 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
              />
            </label>
          </div>
        </div>

        {formError && (
          <p role="alert" className="text-xs font-semibold text-[#E2231A] bg-[#E2231A]/8 border border-[#E2231A]/25 rounded-xl px-3.5 py-2.5">
            {formError}
          </p>
        )}

        <div className="pt-3 border-t border-[#202020]/10 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-[#777777]">
            Saved locally in this browser only · Never shared publicly
          </span>
          <div className="flex items-center gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[44px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading || isSaving}
              className="px-6 py-2.5 min-h-[44px] rounded-xl bg-[#237841] text-white font-display font-bold text-sm hover:bg-[#202020] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isSaving ? 'Saving...' : 'Save My Creation'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
