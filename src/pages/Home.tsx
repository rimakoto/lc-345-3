import { useEffect } from 'react';
import { BookOpen, Sparkles, GraduationCap } from 'lucide-react';
import { FlashCard } from '../components/FlashCard';
import { ProgressPanel } from '../components/ProgressPanel';
import { FilterBar } from '../components/FilterBar';
import { ControlButtons } from '../components/ControlButtons';
import { WordLists } from '../components/WordLists';
import { EmptyState } from '../components/EmptyState';
import { SmartPushPanel } from '../components/SmartPushPanel';
import { useStore } from '../store/useStore';

export default function Home() {
  const { getCurrentWord } = useStore();
  const currentWord = getCurrentWord();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      
      const { goToPrev, goToNext, toggleFlip, markAsMastered, markAsPending, isFlipped } = useStore.getState();
      
      switch (e.key.toLowerCase()) {
        case 'arrowleft':
        case 'a':
          e.preventDefault();
          goToPrev();
          break;
        case 'arrowright':
        case 'd':
          e.preventDefault();
          goToNext();
          break;
        case ' ':
        case 'enter':
          e.preventDefault();
          toggleFlip();
          break;
        case '1':
          if (isFlipped) {
            e.preventDefault();
            markAsPending();
          }
          break;
        case '2':
          if (isFlipped) {
            e.preventDefault();
            markAsMastered();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showEmpty = !currentWord;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-950 to-slate-950"></div>
      <div className="absolute inset-0 bg-noise opacity-40"></div>
      
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent-500/8 rounded-full blur-[100px] -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[500px] bg-primary-700/10 rounded-full blur-[120px] translate-y-1/3"></div>

      <div className="relative z-10 min-h-screen flex flex-col px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <header className="w-full max-w-5xl mx-auto mb-8 md:mb-12 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="absolute inset-0 bg-accent-500/30 rounded-2xl blur-lg animate-pulse"></div>
                <div className="relative p-3 rounded-2xl bg-gradient-to-br from-accent-500/20 to-accent-600/10 border border-accent-500/30 backdrop-blur-sm">
                  <GraduationCap size={28} className="text-accent-400" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-primary-100 to-accent-300 bg-clip-text text-transparent font-display leading-tight">
                  Vocab Flashcards
                </h1>
                <p className="text-primary-400/80 text-xs md:text-sm mt-0.5 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-accent-400" />
                  词汇卡片翻牌记忆 · 轻松背单词
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-primary-400/60 bg-primary-900/40 px-3.5 py-2 rounded-xl border border-primary-800/30 backdrop-blur-sm self-start sm:self-auto">
              <BookOpen size={14} className="text-primary-400" />
              <span>快捷键：</span>
              <kbd className="px-1.5 py-0.5 rounded bg-primary-800/50 text-primary-300 text-[10px]">Space</kbd>
              <span>翻转</span>
              <kbd className="px-1.5 py-0.5 rounded bg-primary-800/50 text-primary-300 text-[10px]">1</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-primary-800/50 text-primary-300 text-[10px]">2</kbd>
              <span>标记</span>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col gap-6 md:gap-8">
          <ProgressPanel />
          <SmartPushPanel />
          <FilterBar />

          {showEmpty ? (
            <EmptyState className="my-4" />
          ) : (
            <>
              <div className="flex justify-center py-2 md:py-4">
                <FlashCard word={currentWord!} />
              </div>
              <ControlButtons />
            </>
          )}

          <div className="mt-6">
            <WordLists />
          </div>
        </main>

        <footer className="w-full max-w-5xl mx-auto mt-12 pt-6 border-t border-primary-800/30 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-primary-500/60">
            <p>学习进度已自动保存到本地 · 下次打开继续学习 ✨</p>
            <p className="flex items-center gap-1.5">
              Made with 
              <span className="text-danger-400">♥</span> 
              for English Learners
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
