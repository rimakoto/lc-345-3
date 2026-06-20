import React from 'react';
import { Inbox, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface EmptyStateProps {
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ className }) => {
  const { currentView, activeFilter, setCurrentView, setActiveFilter } = useStore();

  const messages: Record<string, { title: string; subtitle: string; emoji: string }> = {
    mastered: {
      title: '还没有已掌握的单词',
      subtitle: '完成一些卡片学习后，这里会显示你已掌握的词汇',
      emoji: '📚',
    },
    pending: {
      title: '没有待练习的单词',
      subtitle: activeFilter 
        ? '当前标签筛选下所有单词都已掌握！试试切换其他标签'
        : '太棒了！所有单词都已掌握，继续保持！',
      emoji: '🎉',
    },
    review: {
      title: '暂无待复习单词',
      subtitle: '背过的单词到了复习时间会自动出现在这里，间隔复习帮你记得更牢',
      emoji: '🧠',
    },
    study: {
      title: '没有找到单词',
      subtitle: activeFilter 
        ? '当前标签下没有单词，试试清除标签筛选'
        : '词库为空，请添加一些单词',
      emoji: '🤔',
    },
  };

  const msg = messages[currentView] || messages.study;

  return (
    <div className={cn('w-full max-w-3xl mx-auto', className)}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900/50 via-primary-800/30 to-primary-900/50 border border-primary-700/30 backdrop-blur-xl p-10 md:p-16 shadow-card">
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center animate-fade-in-up">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-accent-500/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary-800 to-primary-900 border border-primary-600/30 flex items-center justify-center text-4xl md:text-5xl shadow-card">
              {msg.emoji}
            </div>
            <Sparkles 
              size={20} 
              className="absolute -top-1 -right-1 text-accent-400 animate-bounce"
            />
            <Sparkles 
              size={16} 
              className="absolute -bottom-1 -left-2 text-primary-400 animate-bounce" 
              style={{ animationDelay: '0.2s' }}
            />
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-white mb-3 font-display">
            {msg.title}
          </h3>
          
          <p className="text-primary-300/80 text-sm md:text-base max-w-md leading-relaxed mb-8">
            {msg.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {activeFilter && (
              <button
                onClick={() => setActiveFilter(null)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-accent-500/15 text-accent-300 border border-accent-500/30 hover:bg-accent-500/25 transition-all"
              >
                <Inbox size={16} />
                清除标签筛选
              </button>
            )}
            {currentView !== 'study' && (
              <button
                onClick={() => setCurrentView('study')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-glow-amber hover:from-accent-600 hover:to-accent-700 transition-all"
              >
                开始学习
                <Sparkles size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
