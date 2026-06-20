import React, { useState, useRef, useEffect } from 'react';
import { Shuffle, ArrowDownAZ, Filter, RotateCcw, ChevronDown, AlertTriangle } from 'lucide-react';
import { useStore, SortMode, ViewMode } from '../store/useStore';
import { getAllTags } from '../data/words';
import { cn } from '../lib/utils';

export const FilterBar: React.FC = () => {
  const { 
    sortMode, 
    setSortMode, 
    activeFilter, 
    setActiveFilter, 
    currentView, 
    setCurrentView,
    resetProgress,
    getStats
  } = useStore();
  
  const stats = getStats();
  
  const [showTagDropdown, setShowTagDropdown] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const allTags = getAllTags();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowTagDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sortOptions: { value: SortMode; label: string; icon: React.ReactNode }[] = [
    { value: 'alphabetical', label: '字母排序', icon: <ArrowDownAZ size={16} /> },
    { value: 'random', label: '随机打乱', icon: <Shuffle size={16} /> },
  ];

  const viewOptions: { value: ViewMode; label: string; icon?: React.ReactNode }[] = [
    { value: 'study', label: '全部学习' },
    { value: 'review', label: '待复习', icon: stats.dueReview > 0 ? <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" /> : undefined },
    { value: 'pending', label: '待练习' },
    { value: 'mastered', label: '已掌握' },
  ];

  const handleReset = () => {
    resetProgress();
    setShowResetModal(false);
  };

  return (
    <>
      <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
        <div className="flex flex-wrap items-center justify-center gap-3 p-4 rounded-2xl bg-primary-900/30 border border-primary-800/30 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-primary-950/50 border border-primary-800/40">
            {viewOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setCurrentView(option.value)}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1.5',
                  currentView === option.value
                    ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-glow-amber'
                    : 'text-primary-300/70 hover:text-white hover:bg-white/5'
                )}
              >
                {option.icon}
                {option.label}
                {option.value === 'review' && stats.dueReview > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-accent-400/20 text-accent-300">
                    {stats.dueReview}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="w-px h-8 bg-primary-800/50 hidden sm:block"></div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-primary-950/50 border border-primary-800/40">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSortMode(option.value)}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                  sortMode === option.value
                    ? 'bg-primary-600/80 text-white shadow-lg'
                    : 'text-primary-300/70 hover:text-white hover:bg-white/5'
                )}
              >
                {option.icon}
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            ))}
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowTagDropdown(!showTagDropdown)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border',
                activeFilter
                  ? 'bg-accent-500/15 text-accent-300 border-accent-500/30 hover:bg-accent-500/25'
                  : 'bg-primary-950/50 text-primary-300/70 border-primary-800/40 hover:text-white hover:bg-white/5'
              )}
            >
              <Filter size={16} />
              <span className="hidden sm:inline">{activeFilter || '选择标签'}</span>
              <span className="sm:hidden">{activeFilter ? activeFilter.slice(0, 4) : '标签'}</span>
              <ChevronDown size={14} className={cn('transition-transform', showTagDropdown && 'rotate-180')} />
            </button>

            {showTagDropdown && (
              <div className="absolute z-50 top-full mt-2 left-0 min-w-[180px] py-2 rounded-xl bg-primary-950/95 border border-primary-800/50 backdrop-blur-xl shadow-2xl animate-slide-in overflow-hidden">
                <button
                  onClick={() => {
                    setActiveFilter(null);
                    setShowTagDropdown(false);
                  }}
                  className={cn(
                    'w-full text-left px-4 py-2.5 text-sm transition-colors',
                    !activeFilter
                      ? 'bg-accent-500/15 text-accent-300 border-l-2 border-accent-500'
                      : 'text-primary-200 hover:bg-white/5'
                  )}
                >
                  全部标签
                </button>
                <div className="my-1 mx-3 border-t border-primary-800/50"></div>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setActiveFilter(tag);
                      setShowTagDropdown(false);
                    }}
                    className={cn(
                      'w-full text-left px-4 py-2.5 text-sm transition-colors',
                      activeFilter === tag
                        ? 'bg-accent-500/15 text-accent-300 border-l-2 border-accent-500'
                        : 'text-primary-200 hover:bg-white/5'
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setShowResetModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-danger-500/10 text-danger-300/90 border border-danger-500/20 hover:bg-danger-500/20 hover:text-danger-200 transition-all duration-300"
          >
            <RotateCcw size={16} />
            <span className="hidden sm:inline">重置进度</span>
          </button>
        </div>
      </div>

      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 border border-primary-700/50 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-danger-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-danger-500/20 border border-danger-500/30">
                  <AlertTriangle size={24} className="text-danger-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">确认重置进度？</h3>
                  <p className="text-primary-300/70 text-sm">此操作无法撤销</p>
                </div>
              </div>
              
              <p className="text-primary-200/80 mb-6 leading-relaxed">
                重置后，所有单词的掌握状态、复习次数和学习进度都将被清除。你确定要重新开始吗？
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 text-primary-200 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-danger-500 to-danger-600 text-white shadow-glow-red hover:from-danger-600 hover:to-danger-700 transition-all"
                >
                  确认重置
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
