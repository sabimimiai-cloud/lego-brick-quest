import React, { useMemo, useState } from 'react';
import { Lock, Plus, Trash2, Upload, X, Edit3, Sparkles } from 'lucide-react';
import { CATEGORIES, CATEGORY_LIST } from '../data/catalog';
import { BuildCreation, CategoryId, Quest } from '../types/brickQuest';
import {
  compressImageFile,
  formatDisplayDate,
  getTodayIsoDate,
  toDateInputValue,
} from '../utils/storage';
import { BuildPlaceholderIllustration } from './BrickArtwork';

interface MyBuildsGalleryProps {
  builds: BuildCreation[];
  availableQuests: Quest[];
  allowPhotoUpload: boolean;
  onUpdateBuild: (updated: BuildCreation) => void;
  onDeleteBuild: (id: string) => void;
  onOpenBuildReveal: () => void;
  onCreateQuest: () => void;
}

export const MyBuildsGallery: React.FC<MyBuildsGalleryProps> = ({
  builds,
  availableQuests,
  allowPhotoUpload,
  onUpdateBuild,
  onDeleteBuild,
  onOpenBuildReveal,
  onCreateQuest,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [selectedBuild, setSelectedBuild] = useState<BuildCreation | null>(null);

  // Edit state inside modal
  const [editTitle, setEditTitle] = useState('');
  const [editQuestTitle, setEditQuestTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editFav, setEditFav] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editPhoto, setEditPhoto] = useState<string | undefined>(undefined);
  const [editPhotoError, setEditPhotoError] = useState('');
  const [editFormError, setEditFormError] = useState('');
  const [replacingPhoto, setReplacingPhoto] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openModal = (b: BuildCreation) => {
    setSelectedBuild(b);
    setEditTitle(b.title);
    setEditQuestTitle(b.questTitle || 'Free Build (Own Idea)');
    setEditDate(toDateInputValue(b.completedAt));
    setEditDesc(b.description);
    setEditFav(b.favoritePart);
    setEditNotes(b.notes);
    setEditPhoto(b.photoDataUrl);
    setEditPhotoError('');
    setEditFormError('');
  };

  const handleReplacePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setEditPhotoError('');
    setReplacingPhoto(true);
    try {
      const url = await compressImageFile(file);
      setEditPhoto(url);
    } catch (err) {
      setEditPhotoError(
        err instanceof Error
          ? err.message
          : 'Could not read that image. Please choose a JPG, PNG, or WebP photo.'
      );
    } finally {
      setReplacingPhoto(false);
    }
  };

  const handleSaveEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBuild || replacingPhoto) return;
    const cleanTitle = editTitle.trim();
    const cleanDesc = editDesc.trim();
    if (!cleanTitle) {
      setEditFormError('Creation name cannot be empty.');
      return;
    }
    if (!cleanDesc) {
      setEditFormError('Please add a short description.');
      return;
    }

    setEditFormError('');
    const matchedQuest = availableQuests.find((q) => q.title === editQuestTitle);
    const updated: BuildCreation = {
      ...selectedBuild,
      title: cleanTitle,
      questId: matchedQuest ? matchedQuest.id : selectedBuild.questId,
      questTitle: editQuestTitle.trim() || selectedBuild.questTitle,
      completedAt: editDate || selectedBuild.completedAt,
      description: cleanDesc,
      favoritePart: editFav.trim(),
      notes: editNotes.trim(),
      photoDataUrl: editPhoto,
      hasPhoto: Boolean(editPhoto),
    };
    onUpdateBuild(updated);
    setSelectedBuild(null);
  };

  const visibleBuilds = useMemo(() => {
    const filtered =
      categoryFilter === 'all'
        ? builds
        : builds.filter((b) => b.category === categoryFilter);
    return [...filtered].sort((a, b) => {
      const ta = new Date(a.completedAt).getTime();
      const tb = new Date(b.completedAt).getTime();
      return sortOrder === 'newest' ? tb - ta : ta - tb;
    });
  }, [builds, categoryFilter, sortOrder]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#237841]">
            <Lock className="w-3.5 h-3.5" />
            <span>Private Personal Gallery</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
            My Builds
          </h1>
          <p className="text-sm sm:text-base text-[#777777] mt-1">
            Your personal shelf of finished builds. Everything here stays in this browser on this device and does not sync across devices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={onOpenBuildReveal}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#237841] text-white font-display font-bold text-sm hover:bg-[#202020] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            <span>Reveal My Build</span>
          </button>
          <button
            type="button"
            onClick={onCreateQuest}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-[#202020]/15 bg-white text-[#202020] font-display font-bold text-sm hover:border-[#202020] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Create My Quest</span>
          </button>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      {builds.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#202020]/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-display font-bold cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-[#202020] text-white'
                  : 'bg-[#FFFDF5] border border-[#202020]/12 text-[#202020]'
              }`}
            >
              All ({builds.length})
            </button>
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-display font-bold cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-[#202020] text-white'
                    : 'bg-[#FFFDF5] border border-[#202020]/12 text-[#202020]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-[#777777] shrink-0">
            <span>Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              className="px-3 py-2 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-xs font-bold text-[#202020]"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </div>
      )}

      {/* Gallery Grid or Empty State */}
      {builds.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-[#202020]/20 p-8 sm:p-14 text-center space-y-4">
          <div className="w-44 mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-[#202020]/10">
            <BuildPlaceholderIllustration category="fantasy" />
          </div>
          <h2 className="font-display font-bold text-2xl text-[#202020]">
            Your creation shelf is waiting.
          </h2>
          <p className="text-sm sm:text-base text-[#777777] max-w-md mx-auto">
            Finish your first build and give it a place here.
          </p>
          <p className="text-xs text-[#777777] max-w-md mx-auto">
            Saved builds stay in this browser on this device and do not sync across devices.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenBuildReveal}
              className="px-6 py-3 min-h-[46px] rounded-xl bg-[#237841] text-white font-display font-bold text-sm hover:bg-[#202020] transition-colors cursor-pointer"
            >
              Reveal My Build
            </button>
            <button
              type="button"
              onClick={onCreateQuest}
              className="px-6 py-3 min-h-[46px] rounded-xl bg-[#F5C900] text-[#202020] border border-[#202020]/20 font-display font-bold text-sm hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
            >
              Create My Quest
            </button>
          </div>
        </div>
      ) : visibleBuilds.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#202020]/12 p-8 text-center space-y-3">
          <p className="text-base font-display font-bold text-[#202020]">
            No saved builds in this category yet
          </p>
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className="text-sm font-bold text-[#0055BF] hover:underline cursor-pointer"
          >
            Show all builds
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleBuilds.map((build) => (
            <article
              key={build.id}
              className="group bg-white rounded-2xl border border-[#202020]/12 overflow-hidden flex flex-col justify-between hover:border-[#202020]/30 transition-all"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openModal(build)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#F8F5EA] cursor-pointer"
                >
                  {build.photoDataUrl ? (
                    <img
                      src={build.photoDataUrl}
                      alt={build.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <BuildPlaceholderIllustration category={build.category} />
                  )}
                </button>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#777777] flex-wrap">
                    <span className="font-semibold text-[#202020]">
                      {CATEGORIES[build.category].title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{build.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatDisplayDate(build.completedAt)}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-lg text-[#202020]">
                    <button
                      type="button"
                      onClick={() => openModal(build)}
                      className="text-left hover:text-[#0055BF] cursor-pointer"
                    >
                      {build.title}
                    </button>
                  </h2>
                  <p className="text-xs font-medium text-[#777777]">
                    Quest: {build.questTitle}
                  </p>
                  <p className="text-sm text-[#202020]/80 line-clamp-2 pt-1">
                    {build.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-[#202020]/6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openModal(build)}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#0055BF] hover:underline min-h-[40px] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Open & Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(build.id)}
                  aria-label={`Delete ${build.title}`}
                  className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#777777] hover:text-[#E2231A] hover:bg-[#E2231A]/10 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Creation Detail & Edit Modal */}
      {selectedBuild && (
        <div
          className="fixed inset-0 z-50 bg-[#202020]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveEdits}
            className="w-full max-w-2xl bg-[#FFFDF5] rounded-3xl border border-[#202020]/15 shadow-2xl p-6 sm:p-8 my-auto space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                  {CATEGORIES[selectedBuild.category].title} ·{' '}
                  {formatDisplayDate(editDate || selectedBuild.completedAt)}
                </p>
                <h2 className="font-display font-extrabold text-2xl text-[#202020] mt-0.5">
                  Build Details
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBuild(null)}
                aria-label="Close details"
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#202020]/12 cursor-pointer"
              >
                <X className="w-5 h-5 text-[#202020]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-5 space-y-2.5">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#202020]/12 bg-[#F8F5EA]">
                  {editPhoto ? (
                    <img
                      src={editPhoto}
                      alt={editTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BuildPlaceholderIllustration category={selectedBuild.category} />
                  )}
                </div>
                {allowPhotoUpload && (
                  <div className="space-y-1.5">
                    <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 min-h-[42px] rounded-xl border border-[#202020]/20 bg-white text-xs font-display font-bold text-[#202020] cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>{replacingPhoto ? 'Loading...' : editPhoto ? 'Replace Photo' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleReplacePhoto}
                        className="sr-only"
                      />
                    </label>
                    {editPhoto && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditPhoto(undefined);
                          setEditPhotoError('');
                        }}
                        className="w-full text-xs text-[#E2231A] font-semibold hover:underline cursor-pointer"
                      >
                        Remove photo
                      </button>
                    )}
                    {editPhotoError && (
                      <p className="text-xs font-semibold text-[#E2231A]">{editPhotoError}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 space-y-3.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Creation Name
                  </span>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => {
                      setEditTitle(e.target.value);
                      if (editFormError) setEditFormError('');
                    }}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm font-semibold text-[#202020]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Quest
                    </span>
                    <input
                      type="text"
                      list="quest-titles-list"
                      value={editQuestTitle}
                      onChange={(e) => setEditQuestTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm text-[#202020]"
                    />
                    <datalist id="quest-titles-list">
                      <option value="Free Build (Own Idea)" />
                      {availableQuests.map((q) => (
                        <option key={q.id} value={q.title} />
                      ))}
                    </datalist>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Completion Date
                    </span>
                    <input
                      type="date"
                      required
                      max={getTodayIsoDate()}
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm text-[#202020]"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Description
                  </span>
                  <textarea
                    rows={3}
                    value={editDesc}
                    onChange={(e) => {
                      setEditDesc(e.target.value);
                      if (editFormError) setEditFormError('');
                    }}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm text-[#202020]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Favourite Part
                  </span>
                  <input
                    type="text"
                    value={editFav}
                    onChange={(e) => setEditFav(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm text-[#202020]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Builder Notes
                  </span>
                  <textarea
                    rows={2}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#202020]/15 text-sm text-[#202020]"
                  />
                </label>
              </div>
            </div>

            {editFormError && (
              <p role="alert" className="text-xs font-semibold text-[#E2231A] bg-[#E2231A]/8 border border-[#E2231A]/25 rounded-xl px-3.5 py-2.5">
                {editFormError}
              </p>
            )}

            <div className="pt-3 border-t border-[#202020]/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmDeleteId(selectedBuild.id);
                  setSelectedBuild(null);
                }}
                className="text-xs font-display font-bold text-[#E2231A] hover:underline min-h-[40px] cursor-pointer"
              >
                Delete Build
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedBuild(null)}
                  className="px-4 py-2.5 min-h-[42px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={replacingPhoto}
                  className="px-5 py-2.5 min-h-[42px] rounded-xl bg-[#202020] text-white text-sm font-display font-bold hover:bg-[#237841] disabled:opacity-50 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 bg-[#202020]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-[#FFFDF5] rounded-2xl border border-[#202020]/15 p-6 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-xl text-[#202020]">
              Delete this build?
            </h3>
            <p className="text-sm text-[#777777]">
              This will permanently remove it from My Builds on this browser.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 min-h-[42px] rounded-xl border border-[#202020]/15 text-sm font-display font-bold text-[#202020] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteBuild(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-2 min-h-[42px] rounded-xl bg-[#E2231A] text-white text-sm font-display font-bold cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
