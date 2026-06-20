import React, { useEffect, useState } from 'react';
import { Zap, RefreshCw, Brain, Layers, Plus, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export const SmartPushPanel: React.FC = () => {
  const {
    smartPushEnabled,
    smartPushCount,
    smartPushCards,
    smartPushGeneratedAt,
    toggleSmartPush,
    setSmartPushCount,
    generateSmartPushCards,
    getStats,
    progress,
  } = useStore();

  const stats = getStats();
  const [showSettings, setShowSettings] = useState(false);

  const now = Date.now();
  const needsRegenerate = smartPushEnabled && (
    smartPushCards.length === 0 ||
    (smartPushGeneratedAt > 0 && !isSameDay(smartPushGeneratedAt, now))
  );

  useEffect(() => {
    if (needsRegenerate) {
      generateSmartPushCards();
    }
  }, [needsRegenerate, generateSmartPushCards]);

  const reviewInCards = smartPushCards.filter(id => {
    const p = progress[id];
    return p && p.status === 'mastered' && p.nextReviewAt <= now;
  }).length;
  const newInCards = smartPushCards.length - reviewInCards;

  const countOptions = [10, 15, 20, 30, 50];

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-900/30 via-primary-900/40 to-primary-900/30 border border-accent-500/20 backdrop-blur-xl p-5">
        <div className="absolute top-0 right-0 w-40 h-40 bg-accent-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-600/10 border border-accent-500/30">
                <Brain size={20} className="text-accent-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base flex items-center gap-2">
                  智能推送
                  <span className="text-[10px] font-medium text-accent-300 bg-accent-500/15 px-2 py-0.5 rounded-full border border-accent-500/20">
                    艾宾浩斯
                  </span>
                </h3>
                <p className="text-primary-300/60 text-xs mt-0.5">
                  按遗忘曲线自动安排复习 · 新词六成 + 复习四成
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {smartPushEnabled && (
                <button
                  onClick={() => generateSmartPushCards()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-accent-500/15 text-accent-300 border border-accent-500/20 hover:bg-accent-500/25 transition-all"
                >
                  <RefreshCw size={12} />
                  重新生成
                </button>
              )}

              <button
                onClick={() => {
                  toggleSmartPush();
                  if (!smartPushEnabled) setShowSettings(true);
                }}
                className={cn(
                  'relative w-12 h-6 rounded-full transition-all duration-300',
                  smartPushEnabled
                    ? 'bg-accent-500 shadow-glow-amber'
                    : 'bg-primary-700/50 border border-primary-600/30'
                )}
              >
                <div
                  className={cn(
                    'absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow-sm',
                    smartPushEnabled
                      ? 'left-6.5 bg-white'
                      : 'left-0.5 bg-primary-400'
                  )}
                />
              </button>
            </div>
          </div>

          {smartPushEnabled && (
            <div className="mt-4 space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Layers size={14} className="text-accent-400" />
                  <span className="text-primary-200 text-sm">今日卡片</span>
                </div>
                <div className="flex-1 flex items-center gap-3 text-sm">
                  <span className="text-white font-semibold">{smartPushCards.length}</span>
                  <span className="text-primary-400/40">·</span>
                  <span className="text-success-400">
                    {newInCards} 新词
                  </span>
                  <span className="text-primary-400/40">·</span>
                  <span className="text-accent-400">
                    {reviewInCards} 复习
                  </span>
                </div>

                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-xs text-primary-300/60 hover:text-primary-200 transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
                >
                  {showSettings ? '收起' : '设置'}
                </button>
              </div>

              {showSettings && (
                <div className="space-y-3 animate-fade-in-up p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center justify-between">
                    <span className="text-primary-200 text-sm">每日推送数量</span>
                    <span className="text-accent-400 font-semibold text-sm">{smartPushCount} 张</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSmartPushCount(Math.max(5, smartPushCount - 5))}
                      className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-800/50 border border-primary-700/40 text-primary-300 hover:text-white hover:bg-primary-700/50 transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <div className="flex-1 flex items-center gap-1.5">
                      {countOptions.map(count => (
                        <button
                          key={count}
                          onClick={() => setSmartPushCount(count)}
                          className={cn(
                            'flex-1 py-2 rounded-lg text-xs font-medium transition-all',
                            smartPushCount === count
                              ? 'bg-accent-500/20 text-accent-300 border border-accent-500/30'
                              : 'bg-primary-800/30 text-primary-400 border border-primary-700/20 hover:bg-primary-700/30'
                          )}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setSmartPushCount(Math.min(50, smartPushCount + 5))}
                      className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-800/50 border border-primary-700/40 text-primary-300 hover:text-white hover:bg-primary-700/50 transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="pt-2 border-t border-white/[0.04]">
                    <div className="flex items-center gap-2 text-xs text-primary-400/60">
                      <Zap size={12} className="text-accent-400/60" />
                      <span>连续记住 3 天 → 间隔自动拉长 · 老记不住 → 天天推到你面前</span>
                    </div>
                  </div>
                </div>
              )}

              {stats.dueReview > 0 && smartPushCards.length === 0 && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-accent-500/10 border border-accent-500/20 text-sm text-accent-300">
                  <RefreshCw size={14} className="animate-spin" style={{ animationDuration: '3s' }} />
                  <span>{stats.dueReview} 个单词待复习，正在生成推送...</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function isSameDay(ts1: number, ts2: number): boolean {
  const d1 = new Date(ts1);
  const d2 = new Date(ts2);
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}
