import React from 'react';
import { Trophy, Target, Clock, TrendingUp, Brain } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export const ProgressPanel: React.FC = () => {
  const { getStats, currentView, currentIndex, getFilteredWords, getMasteredWords, getPendingWords, getReviewWords, getSmartPushWords, smartPushEnabled } = useStore();
  const stats = getStats();
  
  let listLength = getFilteredWords().length;
  if (currentView === 'mastered') listLength = getMasteredWords().length;
  if (currentView === 'pending') listLength = getPendingWords().length;
  if (currentView === 'review') listLength = getReviewWords().length;
  if (smartPushEnabled && currentView === 'study') listLength = getSmartPushWords().length;
  
  const currentDisplay = listLength > 0 ? Math.min(currentIndex + 1, listLength) : 0;

  const viewLabels: Record<string, string> = {
    study: smartPushEnabled ? '智能推送' : '全部词汇',
    mastered: '已掌握',
    pending: '待练习',
    review: '待复习',
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900/60 via-primary-800/40 to-primary-900/60 border border-primary-700/30 backdrop-blur-xl p-6 shadow-card">
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-success-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-600/10 border border-accent-500/30">
                <TrendingUp size={20} className="text-accent-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">学习进度</h3>
                <p className="text-primary-300/70 text-sm">当前视图：{viewLabels[currentView]}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent font-display">
                {stats.progress}%
              </div>
              <div className="text-primary-300/70 text-xs mt-1">完成度</div>
            </div>
          </div>

          <div className="relative h-3 rounded-full bg-primary-950/60 overflow-hidden border border-primary-800/50 mb-6">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${stats.progress}%`,
                background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 50%, #f59e0b 100%)',
                boxShadow: '0 0 20px rgba(245, 158, 11, 0.5)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Target size={16} className="text-primary-400" />
                <span className="text-primary-300/80 text-xs font-medium uppercase tracking-wider">总数</span>
              </div>
              <div className="text-2xl font-bold text-white">{stats.total}</div>
            </div>
            <div className="p-4 rounded-xl bg-success-500/[0.06] border border-success-500/20 hover:bg-success-500/[0.1] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Trophy size={16} className="text-success-400" />
                <span className="text-success-300/80 text-xs font-medium uppercase tracking-wider">已掌握</span>
              </div>
              <div className="text-2xl font-bold text-success-400">{stats.mastered}</div>
            </div>
            <div className="p-4 rounded-xl bg-accent-500/[0.06] border border-accent-500/20 hover:bg-accent-500/[0.1] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Brain size={16} className="text-accent-400" />
                <span className="text-accent-300/80 text-xs font-medium uppercase tracking-wider">待复习</span>
              </div>
              <div className="text-2xl font-bold text-accent-400">{stats.dueReview}</div>
            </div>
            <div className="p-4 rounded-xl bg-danger-500/[0.06] border border-danger-500/20 hover:bg-danger-500/[0.1] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={16} className="text-danger-400" />
                <span className="text-danger-300/80 text-xs font-medium uppercase tracking-wider">待练习</span>
              </div>
              <div className="text-2xl font-bold text-danger-400">{stats.pending}</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
            <div className="text-primary-300/70 text-sm">
              第 <span className="text-accent-400 font-semibold">{currentDisplay}</span> / {listLength} 张卡片
            </div>
            <div className="flex -space-x-1">
              {[...Array(Math.min(5, listLength))].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'w-6 h-6 rounded-full border-2 border-primary-900 transition-all duration-300',
                    i < currentDisplay 
                      ? 'bg-gradient-to-br from-accent-400 to-accent-600 scale-100' 
                      : 'bg-primary-800/60 scale-90'
                  )}
                />
              ))}
              {listLength > 5 && (
                <div className="w-6 h-6 rounded-full border-2 border-primary-900 bg-primary-800/60 flex items-center justify-center text-[10px] text-primary-300 font-medium">
                  +{listLength - 5}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
