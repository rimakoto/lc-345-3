import React from 'react';
import { BookOpen, Quote, Tag, Brain } from 'lucide-react';
import { Word } from '../data/words';
import { useStore, INTERVAL_LABELS } from '../store/useStore';
import { cn } from '../lib/utils';

interface FlashCardProps {
  word: Word;
  className?: string;
}

export const FlashCard: React.FC<FlashCardProps> = ({ word, className }) => {
  const { isFlipped, toggleFlip, progress } = useStore();
  const wordProgress = progress[word.id];
  const status = wordProgress?.status;

  const getStatusBadge = () => {
    if (!status) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-300 border border-primary-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse"></span>
          待学习
        </span>
      );
    }
    if (status === 'mastered') {
      const level = wordProgress?.level ?? 0;
      const isDue = wordProgress && wordProgress.nextReviewAt <= Date.now();
      return (
        <span className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border',
          isDue
            ? 'bg-accent-500/20 text-accent-300 border-accent-500/30'
            : 'bg-success-500/20 text-success-300 border-success-500/30'
        )}>
          <span className={cn(
            'w-1.5 h-1.5 rounded-full',
            isDue ? 'bg-accent-400 animate-pulse' : 'bg-success-400'
          )}></span>
          {isDue ? '待复习' : '已掌握'}
          <span className="ml-0.5 opacity-60">Lv.{level}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-danger-500/20 text-danger-300 border border-danger-500/30">
        <span className="w-1.5 h-1.5 rounded-full bg-danger-400 animate-pulse"></span>
        再练练
      </span>
    );
  };

  return (
    <div
      className={cn(
        'relative w-full max-w-[560px] aspect-[4/3] cursor-pointer select-none group',
        className
      )}
      onClick={toggleFlip}
      style={{ perspective: '1200px' }}
    >
      <div
        className={cn(
          'absolute inset-0 w-full h-full transition-transform duration-600',
          'transform-style-preserve-3d',
          isFlipped && 'rotate-y-180'
        )}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          className={cn(
            'absolute inset-0 rounded-3xl overflow-hidden',
            'bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950',
            'shadow-card group-hover:shadow-card-hover transition-all duration-500',
            'border border-primary-700/50',
            'group-hover:-translate-y-1'
          )}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute inset-0 bg-noise opacity-50"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
            <div className="absolute top-5 left-5 opacity-60">
              <BookOpen size={20} className="text-accent-400" />
            </div>
            <div className="absolute top-5 right-5">
              {getStatusBadge()}
            </div>
            
            <div className="text-center animate-fade-in-up">
              <h2 
                className="font-display text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-primary-100 to-accent-300 bg-clip-text text-transparent"
                style={{ letterSpacing: '-0.02em' }}
              >
                {word.word}
              </h2>
              
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {word.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-primary-200 border border-white/10 backdrop-blur-sm"
                  >
                    <Tag size={10} className="opacity-60" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-primary-300/70 text-sm animate-pulse">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7,12 L17,12 M13,8 L17,12 L13,16" />
              </svg>
              点击翻转
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7,12 L17,12 M13,8 L17,12 L13,16" />
              </svg>
            </div>
          </div>
        </div>

        <div
          className={cn(
            'absolute inset-0 rounded-3xl overflow-hidden',
            'bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900',
            'shadow-card group-hover:shadow-card-hover transition-all duration-500',
            'border border-accent-500/30'
          )}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="absolute inset-0 bg-noise opacity-50"></div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-success-400/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 h-full flex flex-col p-8">
            <div className="absolute top-5 right-5">
              {getStatusBadge()}
            </div>
            
            <div className="flex-1 flex flex-col justify-center animate-fade-in-up">
              <h3 className="font-display text-3xl font-bold text-accent-400 mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-accent-500 to-transparent rounded-full"></span>
                释义
              </h3>
              
              <p className="text-xl md:text-2xl text-white/95 font-medium leading-relaxed mb-8">
                {word.meaning}
              </p>
              
              <div className="relative pl-6 border-l-2 border-accent-500/50 py-2">
                <Quote size={16} className="absolute -left-2 -top-2 text-accent-400/70" />
                <h4 className="text-sm font-semibold text-accent-400 mb-2 uppercase tracking-wider">Example</h4>
                <p className="text-lg text-white/80 italic leading-relaxed">
                  {word.example}
                </p>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-primary-300/70">
                <span>
                  已复习 <span className="text-accent-400 font-semibold">{wordProgress?.reviewCount || 0}</span> 次
                </span>
                {wordProgress && wordProgress.status === 'mastered' && (
                  <span className="flex items-center gap-1">
                    <Brain size={12} className="text-accent-400/70" />
                    <span className="text-accent-400/80">
                      {wordProgress.nextReviewAt <= Date.now()
                        ? '需要复习'
                        : INTERVAL_LABELS[Math.min(wordProgress.level, INTERVAL_LABELS.length - 1)] + '复习'}
                    </span>
                  </span>
                )}
                {wordProgress && wordProgress.consecutiveCorrect >= 3 && (
                  <span className="flex items-center gap-1 text-success-400/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-400"></span>
                    连续{wordProgress.consecutiveCorrect}次
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-primary-300/70 text-sm">
                再次点击翻回
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17,12 L7,12 M11,8 L7,12 L11,16" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
