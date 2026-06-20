import React from 'react';
import { CheckCircle2, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export const ControlButtons: React.FC = () => {
  const { markAsMastered, markAsPending, goToPrev, goToNext, isFlipped } = useStore();

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <button
          onClick={goToPrev}
          className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary-900/50 border border-primary-700/40 text-primary-300 hover:text-white hover:bg-primary-800/60 hover:border-primary-600/50 transition-all duration-300 active:scale-95"
          aria-label="上一张"
        >
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>

        <div className="flex-1 flex items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={markAsPending}
            disabled={!isFlipped}
            className={cn(
              'group relative flex-1 max-w-[220px] flex items-center justify-center gap-2.5 sm:gap-3',
              'px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-semibold text-sm sm:text-base',
              'bg-gradient-to-br from-danger-500/90 to-danger-600 text-white',
              'border border-danger-400/30',
              'transition-all duration-300 ease-out',
              'hover:shadow-glow-red hover:-translate-y-0.5 hover:from-danger-500 hover:to-danger-700',
              'active:scale-[0.97] active:translate-y-0',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none',
              'before:absolute before:inset-0 before:rounded-2xl before:bg-white/0 before:transition-colors hover:before:bg-white/10'
            )}
          >
            <RefreshCw 
              size={20} 
              strokeWidth={2.5}
              className={cn(
                'transition-transform duration-500',
                'group-hover:rotate-[-180deg]',
                !isFlipped && 'opacity-70'
              )} 
            />
            <span className="relative z-10">再练练</span>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-full bg-danger-700/40 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          <button
            onClick={markAsMastered}
            disabled={!isFlipped}
            className={cn(
              'group relative flex-1 max-w-[220px] flex items-center justify-center gap-2.5 sm:gap-3',
              'px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-semibold text-sm sm:text-base',
              'bg-gradient-to-br from-success-500/90 to-success-600 text-white',
              'border border-success-400/30',
              'transition-all duration-300 ease-out',
              'hover:shadow-glow-green hover:-translate-y-0.5 hover:from-success-500 hover:to-success-700',
              'active:scale-[0.97] active:translate-y-0',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none',
              'before:absolute before:inset-0 before:rounded-2xl before:bg-white/0 before:transition-colors hover:before:bg-white/10'
            )}
          >
            <CheckCircle2 
              size={20} 
              strokeWidth={2.5}
              className={cn(
                'transition-all duration-300',
                'group-hover:scale-110',
                !isFlipped && 'opacity-70'
              )} 
            />
            <span className="relative z-10">记住了</span>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-full bg-success-700/40 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>

        <button
          onClick={goToNext}
          className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary-900/50 border border-primary-700/40 text-primary-300 hover:text-white hover:bg-primary-800/60 hover:border-primary-600/50 transition-all duration-300 active:scale-95"
          aria-label="下一张"
        >
          <ChevronRight size={22} strokeWidth={2.5} />
        </button>
      </div>

      {!isFlipped && (
        <div className="mt-4 text-center">
          <p className="text-primary-400/60 text-sm animate-pulse">
            先点击卡片翻转查看释义后，再标记学习状态 ✨
          </p>
        </div>
      )}
    </div>
  );
};
