import React, { useMemo } from 'react';
import { Search, X, Plus } from 'lucide-react';
import { CATEGORY_LIST, TIME_OPTIONS } from '../data/catalog';
import { CategoryId, DifficultyLevel, Quest, TimeOption } from '../types/brickQuest';
import { QuestCard } from './QuestCard';

export interface ExploreFilters {
  query: string;
  category: CategoryId | 'all';
  difficulty: DifficultyLevel | 'all';
  time: TimeOption | 'all';
  mode: 'all' | 'solo' | 'group';
}

interface ExploreViewProps {
  catalog: Quest[];
  filters: ExploreFilters;
  onChangeFilters: (next: ExploreFilters) => void;
  onOpenQuest: (quest: Quest) => void;
  onCreateQuest: () => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  catalog,
  filters,
  onChangeFilters,
  onOpenQuest,
  onCreateQuest,
}) => {
  const filteredQuests = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return catalog.filter((quest) => {
      if (filters.category !== 'all' && quest.category !== filters.category) return false;
      if (filters.difficulty !== 'all' && quest.difficulty !== filters.difficulty) return false;
      if (filters.time !== 'all' && quest.timeTarget !== filters.time) return false;
      if (filters.mode === 'solo' && quest.isFamilyCollaborative) return false;
      if (filters.mode === 'group' && !quest.isFamilyCollaborative) return false;

      if (!q) return true;
      const haystack = [
        quest.title,
        quest.objective,
        quest.story,
        quest.category,
        quest.difficulty,
        quest.timeLabel,
        ...quest.requirements,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [catalog, filters]);

  const hasActiveFilter =
    filters.query.trim() !== '' ||
    filters.category !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.time !== 'all' ||
    filters.mode !== 'all';

  const resetFilters = () =>
    onChangeFilters({
      query: '',
      category: 'all',
      difficulty: 'all',
      time: 'all',
      mode: 'all',
    });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0055BF]">
            Challenge Library
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
            Explore Challenges
          </h1>
          <p className="text-sm sm:text-base text-[#777777] mt-1">
            Browse 30 building challenges across six worlds, or create your own custom quest.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateQuest}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#F5C900] text-[#202020] border border-[#202020]/15 font-display font-bold text-sm hover:bg-[#202020] hover:text-[#FFFDF5] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create My Quest</span>
        </button>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-white rounded-2xl border border-[#202020]/12 p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
            placeholder="Search by title, theme, castle, rocket, or time..."
            aria-label="Search challenges"
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm sm:text-base text-[#202020] placeholder:text-[#777777]/70 focus:outline-none focus:border-[#0055BF]"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, query: '' })}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#202020]/8 cursor-pointer"
            >
              <X className="w-4 h-4 text-[#777777]" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, category: 'all' })}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              filters.category === 'all'
                ? 'bg-[#202020] text-[#FFFDF5]'
                : 'bg-[#FFFDF5] border border-[#202020]/12 text-[#202020] hover:border-[#202020]/40'
            }`}
          >
            All Worlds
          </button>
          {CATEGORY_LIST.map((cat) => {
            const active = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeFilters({ ...filters, category: cat.id })}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#202020] text-[#FFFDF5]'
                    : 'bg-[#FFFDF5] border border-[#202020]/12 text-[#202020] hover:border-[#202020]/40'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Secondary Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <label className="block">
            <span className="block text-xs font-semibold text-[#777777] mb-1">Difficulty</span>
            <select
              value={filters.difficulty}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  difficulty: e.target.value as DifficultyLevel | 'all',
                })
              }
              className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#0055BF]"
            >
              <option value="all">All difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-[#777777] mb-1">Suggested Time</span>
            <select
              value={filters.time}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  time: e.target.value as TimeOption | 'all',
                })
              }
              className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#0055BF]"
            >
              <option value="all">Any time</option>
              {TIME_OPTIONS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-[#777777] mb-1">Who’s Building</span>
            <select
              value={filters.mode}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  mode: e.target.value as 'all' | 'solo' | 'group',
                })
              }
              className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#0055BF]"
            >
              <option value="all">Solo & Group</option>
              <option value="solo">Solo challenges</option>
              <option value="group">Family / Group</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-[#777777]">
        <span className="tabular-nums font-medium">
          Showing {filteredQuests.length} {filteredQuests.length === 1 ? 'challenge' : 'challenges'}
        </span>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-display font-bold text-[#E2231A] hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filteredQuests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#202020]/20 p-10 text-center space-y-3">
          <h2 className="font-display font-bold text-xl text-[#202020]">
            No challenges match those filters
          </h2>
          <p className="text-sm text-[#777777] max-w-md mx-auto">
            Try clearing a filter, or let Create Quest invent a custom challenge for the bricks you have right now.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 min-h-[44px] rounded-xl border border-[#202020]/20 font-display font-bold text-sm text-[#202020] hover:bg-[#202020]/5 cursor-pointer"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={onCreateQuest}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#202020] text-[#FFFDF5] font-display font-bold text-sm hover:bg-[#0055BF] cursor-pointer"
            >
              Create My Quest
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} onOpen={onOpenQuest} />
          ))}
        </div>
      )}
    </div>
  );
};
