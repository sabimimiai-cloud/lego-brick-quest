import React from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { Quest } from '../types/brickQuest';
import { CategoryThumbnail } from './BrickArtwork';

interface QuestCardProps {
  quest: Quest;
  onOpen: (quest: Quest) => void;
  actionLabel?: string;
}

export const QuestCard: React.FC<QuestCardProps> = ({
  quest,
  onOpen,
  actionLabel = 'Open Challenge',
}) => {
  const cat = CATEGORIES[quest.category];
  const difficultyText =
    quest.difficulty.charAt(0).toUpperCase() + quest.difficulty.slice(1);
  const styleLabelMap: Record<Quest['preference'], string> = {
    creative: 'Creative twist',
    challenging: 'Tricky rules',
    imaginative: 'Story world',
    realistic: 'True-to-life',
    technical: 'Clever mechanics',
    playful: 'Playful fun',
  };

  return (
    <article className="group bg-white rounded-2xl border border-[#202020]/10 overflow-hidden flex flex-col justify-between transition-all duration-150 hover:border-[#202020]/30 hover:-translate-y-0.5">
      <div>
        <button
          type="button"
          onClick={() => onOpen(quest)}
          className="block w-full aspect-[4/3] overflow-hidden relative cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0055BF]"
        >
          <CategoryThumbnail
            category={quest.category}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-1"
            style={{ backgroundColor: cat.accentHex }}
          />
        </button>

        <div className="p-5 space-y-2.5">
          {/* Unboxed clean typographic metadata */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#777777] flex-wrap">
            <span className="font-semibold text-[#202020]">{cat.title}</span>
            <span aria-hidden="true">·</span>
            <span>{difficultyText}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Suggested: {quest.timeLabel}</span>
            {quest.isFamilyCollaborative && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#237841] font-semibold">
                  <Users className="w-3.5 h-3.5" />
                  Group
                </span>
              </>
            )}
          </div>

          <h3 className="font-display font-bold text-lg leading-snug text-[#202020]">
            <button
              type="button"
              onClick={() => onOpen(quest)}
              className="text-left hover:text-[#0055BF] transition-colors cursor-pointer"
            >
              {quest.title}
            </button>
          </h3>

          <p className="text-sm text-[#777777] leading-relaxed line-clamp-2">
            {quest.objective}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#202020]/6">
        <span className="text-xs text-[#777777]">
          {styleLabelMap[quest.preference] || 'Creative twist'}
        </span>
        <button
          type="button"
          onClick={() => onOpen(quest)}
          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#202020] hover:text-[#0055BF] min-h-[40px] px-2 -mr-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
