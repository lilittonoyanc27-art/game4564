import React, { useState, useEffect, ComponentType } from 'react';
import { TabType, UserStats } from './types';
import { GrammarGuide } from './GrammarGuide';
import { ExerciseTextFill } from './ExerciseTextFill';
import { ExerciseTranslate } from './ExerciseTranslate';
import { ExerciseFillCorrect } from './ExerciseFillCorrect';
import { ExerciseChangeTense } from './ExerciseChangeTense';
import { GameMarkerSort } from './GameMarkerSort';
import { GameQuizDuel } from './GameQuizDuel';
import { GameStoryBuilder } from './GameStoryBuilder';
import {
  BookOpen,
  FileText,
  Languages,
  PenTool,
  Repeat,
  Zap,
  Swords,
  BookMarked,
  Trophy,
  Moon,
  Sun,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('ex1_text');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('spanish_grammar_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return {
      ex1Score: 0,
      ex1Total: 18,
      ex3Score: 0,
      ex3Total: 10,
      ex4Score: 0,
      ex4Total: 10,
      ex5Score: 0,
      ex5Total: 5,
      game1HighScore: 0,
      game2HighScore: 0,
      game3Completed: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('spanish_grammar_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const totalPoints =
    stats.ex1Score +
    stats.ex3Score +
    stats.ex4Score +
    stats.ex5Score +
    stats.game1HighScore +
    stats.game2HighScore +
    (stats.game3Completed ? 50 : 0);

  const tabs: { id: TabType; labelArm: string; labelEs: string; icon: ComponentType<{ className?: string }> }[] = [
    { id: 'guide', labelArm: 'Տեսություն', labelEs: 'Guía Gramatical', icon: BookOpen },
    { id: 'ex1_text', labelArm: '1. Լրացրու տեքստը', labelEs: 'Un día de Lucía', icon: FileText },
    { id: 'ex3_translate', labelArm: '3. Թարգմանություն', labelEs: 'Traduce al español', icon: Languages },
    { id: 'ex4_fill', labelArm: '4. Ճիշտ ձևը', labelEs: 'Escribe la forma', icon: PenTool },
    { id: 'ex5_change', labelArm: '5. Փոխիր ժամանակը', labelEs: 'Cambia el tiempo', icon: Repeat },
    { id: 'game1_sort', labelArm: 'Խաղ 1: Ցուցիչներ', labelEs: 'Marcadores', icon: Zap },
    { id: 'game2_duel', labelArm: 'Խաղ 2: Դուել', labelEs: 'Duelo Gramatical', icon: Swords },
    { id: 'game3_story', labelArm: 'Խաղ 3: Պատմություն', labelEs: 'Historias', icon: BookMarked },
  ];

  return (
    <div className="min-h-screen bg-amber-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border-b-4 border-amber-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Logo & Title Header Block */}
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 bg-teal-500 text-white rounded-2xl border-b-4 border-teal-700 shadow-sm flex items-center gap-2">
              <span className="text-lg font-black tracking-tight">¡HOLA! 🇪🇸</span>
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-slate-800 dark:text-white leading-tight uppercase tracking-tight">
                Pretérito Perfecto VS Imperfecto
              </h1>
              <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                🇦🇲 Իսպաներենի ուսուցում
              </p>
            </div>
          </div>

          {/* Right Controls: Badges, Score & Dark Mode */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-2">
              <span className="px-3 py-1 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-black border border-teal-200 dark:border-teal-800">
                Perfecto
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 dark:bg-orange-950/80 dark:text-orange-300 rounded-full text-xs font-black border border-orange-200 dark:border-orange-800">
                Imperfecto
              </span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 dark:bg-amber-950/60 border-2 border-amber-300 dark:border-amber-800 rounded-2xl text-xs font-black text-amber-900 dark:text-amber-200 shadow-xs">
              <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{totalPoints} միավոր</span>
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              title="Գիշերային / Ցերեկային ռեժիմ"
              className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-amber-100 dark:hover:bg-slate-700 rounded-2xl border-2 border-transparent transition-all cursor-pointer"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-amber-100 dark:hover:bg-slate-700 rounded-2xl cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-amber-100 dark:border-slate-700/60">
          <nav className="flex space-x-2 py-2.5 overflow-x-auto custom-scrollbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-2xl border-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-100 dark:bg-amber-950/80 border-amber-400 dark:border-amber-600 text-amber-950 dark:text-amber-200 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-amber-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}`} />
                  <div className="flex flex-col text-left">
                    <span className="font-extrabold">{tab.labelArm}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-800 border-b-4 border-amber-200 dark:border-slate-700 px-4 py-3 space-y-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-xs font-bold rounded-2xl border-2 flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-100 dark:bg-amber-950/80 border-amber-400 text-amber-950 dark:text-amber-200'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-amber-600" />
                    <span className="font-extrabold">{tab.labelArm}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{tab.labelEs}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'guide' && <GrammarGuide />}

        {activeTab === 'ex1_text' && (
          <ExerciseTextFill
            onScoreUpdate={(score, total) =>
              setStats((prev) => ({ ...prev, ex1Score: score, ex1Total: total }))
            }
          />
        )}

        {activeTab === 'ex3_translate' && (
          <ExerciseTranslate
            onScoreUpdate={(score, total) =>
              setStats((prev) => ({ ...prev, ex3Score: score, ex3Total: total }))
            }
          />
        )}

        {activeTab === 'ex4_fill' && (
          <ExerciseFillCorrect
            onScoreUpdate={(score, total) =>
              setStats((prev) => ({ ...prev, ex4Score: score, ex4Total: total }))
            }
          />
        )}

        {activeTab === 'ex5_change' && (
          <ExerciseChangeTense
            onScoreUpdate={(score, total) =>
              setStats((prev) => ({ ...prev, ex5Score: score, ex5Total: total }))
            }
          />
        )}

        {activeTab === 'game1_sort' && (
          <GameMarkerSort
            onHighScore={(score) =>
              setStats((prev) => ({
                ...prev,
                game1HighScore: Math.max(prev.game1HighScore, score),
              }))
            }
          />
        )}

        {activeTab === 'game2_duel' && (
          <GameQuizDuel
            onHighScore={(score) =>
              setStats((prev) => ({
                ...prev,
                game2HighScore: Math.max(prev.game2HighScore, score),
              }))
            }
          />
        )}

        {activeTab === 'game3_story' && (
          <GameStoryBuilder
            onCompleted={() =>
              setStats((prev) => ({ ...prev, game3Completed: true }))
            }
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t-4 border-amber-200 dark:border-slate-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 dark:text-slate-400 space-y-1">
          <p className="font-extrabold text-slate-800 dark:text-slate-200">
            🇪🇸 Իսպաներենի քերականություն — Pretérito Perfecto vs Pretérito Imperfecto 🇦🇲
          </p>
          <p className="font-medium">
            Ամբողջական ուսուցողական հավելված՝ տեքստի լրացմամբ, թարգմանություններով, բայաձևերով և 3 ինտերակտիվ խաղերով։
          </p>
        </div>
      </footer>
    </div>
  );
}
