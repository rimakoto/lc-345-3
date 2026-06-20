import React from 'react';
import { Trophy, Clock, BookOpen, ChevronRight, Sparkles, Brain } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Word } from '../data/words';
import { cn } from '../lib/utils';

interface WordItemProps {
  word: Word;
  index: number;
  status: 'mastered' | 'pending' | 'new' | 'review';
  reviewCount: number;
  level?: number;
  isDue?: boolean;
}

const WordItem: React.FC<WordItemProps> = ({ word, index, status, reviewCount, level }) => {
  const { goToIndex, setCurrentView } = useStore();

  const handleClick = () => {
    if (status === 'mastered') {
      setCurrentView('mastered');
    } else if (status === 'review') {
      setCurrentView('review');
    } else {
      setCurrentView('study');
    }
    setTimeout(() => goToIndex(index), 50);
  };

  const statusStyles = {
    mastered: 'border-success-500/30 bg-success-500/5 hover:bg-success-500/10',
    pending: 'border-danger-500/30 bg-danger-500/5 hover:bg-danger-500/10',
    new: 'border-primary-600/30 bg-primary-800/20 hover:bg-primary-700/30',
    review: 'border-accent-500/30 bg-accent-500/5 hover:bg-accent-500/10',
  };

  const statusBadge = {
    mastered: <span className="w-2 h-2 rounded-full bg-success-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>,
    pending: <span className="w-2 h-2 rounded-full bg-danger-400 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>,
    new: <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.6)]"></span>,
    review: <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>,
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'group w-full text-left p-3.5 rounded-xl border transition-all duration-300',
        'flex items-center gap-3 hover:-translate-y-0.5',
        statusStyles[status]
      )}
    >
      {statusBadge[status]}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-display text-base font-semibold text-white truncate">
            {word.word}
          </h4>
          {reviewCount > 0 && (
            <span className="text-[10px] font-medium text-primary-400/60 bg-primary-800/40 px-1.5 py-0.5 rounded">
              ×{reviewCount}
            </span>
          )}
          {level !== undefined && level > 0 && (
            <span className="text-[10px] font-medium text-accent-400/70 bg-accent-500/10 px-1.5 py-0.5 rounded">
              Lv.{level}
            </span>
          )}
        </div>
        <p className="text-xs text-primary-300/70 truncate mt-0.5">
          {word.meaning}
        </p>
      </div>
      <ChevronRight size={16} className="text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
    </button>
  );
};

export const WordLists: React.FC = () => {
  const { getFilteredWords, getMasteredWords, getPendingWords, getReviewWords, progress } = useStore();
  const allWordsList = getFilteredWords();
  const masteredWords = getMasteredWords();
  const pendingWords = getPendingWords();
  const reviewWords = getReviewWords();
  
  const newWords = allWordsList.filter(w => !progress[w.id]);
  const stillPending = pendingWords.filter(w => progress[w.id]?.status === 'pending');
  
  const combinedPending = [...stillPending, ...newWords];

  const renderSection = (
    title: string,
    icon: React.ReactNode,
    iconColor: string,
    words: Word[],
    source: 'all' | 'mastered' | 'pending' | 'review' = 'all',
    emptyText: string
  ) => {
    let listToUse: Word[];
    if (source === 'mastered') {
      listToUse = masteredWords;
    } else if (source === 'pending') {
      listToUse = combinedPending;
    } else if (source === 'review') {
      listToUse = reviewWords;
    } else {
      listToUse = allWordsList;
    }
    
    const items = listToUse.filter(w => words.includes(w)).slice(0, 6);

    return (
      <div className="flex-1 min-w-[280px]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className={cn('p-2 rounded-lg border', iconColor)}>
              {icon}
            </div>
            <div>
              <h3 className="text-white font-semibold">{title}</h3>
              <p className="text-primary-400/60 text-xs">{words.length} 个单词</p>
            </div>
          </div>
          {words.length > 6 && (
            <span className="text-xs text-primary-400/60 bg-primary-800/30 px-2 py-1 rounded-lg">
              +{words.length - 6} 更多
            </span>
          )}
        </div>

        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar">
          {items.length > 0 ? (
            items.map((word) => {
              const wordProgress = progress[word.id];
              const isMastered = wordProgress?.status === 'mastered';
              const isPending = wordProgress?.status === 'pending';
              const isDue = isMastered && wordProgress && wordProgress.nextReviewAt <= Date.now();
              const status: 'mastered' | 'pending' | 'new' | 'review' = isDue
                ? 'review'
                : isMastered 
                  ? 'mastered' 
                  : isPending 
                    ? 'pending' 
                    : 'new';
              
              const findIndex = (arr: Word[], target: Word) => {
                return arr.findIndex(w => w.id === target.id);
              };
              
              let index: number;
              if (source === 'mastered') {
                index = findIndex(masteredWords, word);
              } else if (source === 'pending') {
                index = findIndex(combinedPending, word);
              } else if (source === 'review') {
                index = findIndex(reviewWords, word);
              } else {
                index = findIndex(allWordsList, word);
              }

              return (
                <WordItem
                  key={word.id}
                  word={word}
                  index={index >= 0 ? index : 0}
                  status={status}
                  reviewCount={wordProgress?.reviewCount || 0}
                  level={wordProgress?.level}
                  isDue={isDue}
                />
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Sparkles size={28} className="text-primary-500/40 mb-3" />
              <p className="text-primary-400/60 text-sm">{emptyText}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in-up">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900/40 via-primary-800/20 to-primary-900/40 border border-primary-800/30 backdrop-blur-sm p-6 md:p-8">
        <div className="absolute top-0 left-1/2 w-64 h-64 bg-accent-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={22} className="text-accent-400" />
            <div>
              <h2 className="text-xl font-bold text-white">词汇分类列表</h2>
              <p className="text-primary-300/70 text-sm">点击任意单词快速跳转学习</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            {renderSection(
              '已掌握词汇',
              <Trophy size={18} className="text-success-400" />,
              'bg-success-500/10 border-success-500/30',
              masteredWords.filter(w => {
                const p = progress[w.id];
                return p && !(p.nextReviewAt <= Date.now());
              }),
              'mastered',
              '还没有掌握的单词，继续加油！'
            )}
            
            <div className="lg:w-px lg:h-auto h-px bg-gradient-to-r from-transparent via-primary-700/50 to-transparent"></div>

            {renderSection(
              '待复习词汇',
              <Brain size={18} className="text-accent-400" />,
              'bg-accent-500/10 border-accent-500/30',
              reviewWords,
              'review',
              '暂无待复习单词，间隔复习会自动安排 🧠'
            )}
            
            <div className="lg:w-px lg:h-auto h-px bg-gradient-to-r from-transparent via-primary-700/50 to-transparent"></div>
            
            {renderSection(
              '待练习词汇',
              <Clock size={18} className="text-danger-400" />,
              'bg-danger-500/10 border-danger-500/30',
              combinedPending,
              'pending',
              '太棒了！所有单词都已掌握 🎉'
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
