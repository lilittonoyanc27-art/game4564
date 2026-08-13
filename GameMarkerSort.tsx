import React, { useState } from 'react';
import { TIME_MARKERS } from './data';
import { TimeMarker } from './types';
import { sound, triggerConfetti } from './utils';
import { Trophy, RefreshCw, Zap, CheckCircle2, XCircle } from 'lucide-react';

interface Props {
  onHighScore?: (score: number) => void;
}

export const GameMarkerSort: React.FC<Props> = ({ onHighScore }) => {
  const [items, setItems] = useState<TimeMarker[]>(() =>
    [...TIME_MARKERS].sort(() => Math.random() - 0.5)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    text: string;
    marker: TimeMarker;
  } | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const currentItem = items[currentIndex];

  const handleClassify = (chosenCategory: 'perfecto' | 'imperfecto') => {
    if (!currentItem || gameOver) return;

    const isCorrect = currentItem.category === chosenCategory;
    const newStreak = isCorrect ? streak + 1 : 0;
    const addedPoints = isCorrect ? 10 + newStreak * 2 : 0;
    const newScore = score + addedPoints;

    setStreak(newStreak);
    setScore(newScore);

    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }

    setFeedback({
      isCorrect,
      text: isCorrect
        ? `¡Correcto! (+${addedPoints} pts)`
        : `Սխալ է: «${currentItem.text}» ցուցիչը վերաբերում է ${
            currentItem.category === 'perfecto'
              ? 'Pretérito Perfecto'
              : 'Pretérito Imperfecto'
          }-ին։`,
      marker: currentItem,
    });

    if (currentIndex + 1 >= items.length) {
      setGameOver(true);
      sound.playFanfare();
      triggerConfetti();
      if (onHighScore) {
        onHighScore(newScore);
      }
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setItems([...TIME_MARKERS].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setFeedback(null);
    setGameOver(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Game Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-400 text-amber-950 rounded-2xl border-b-4 border-amber-600 shadow-sm">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Խաղ 1 (Juego 1)
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
                Marcadores Temporales — Տեսակավորում
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-3.5 py-1.5 bg-amber-100 dark:bg-amber-950/80 rounded-2xl border-2 border-amber-300 dark:border-amber-800 text-center">
              <p className="text-[10px] font-extrabold uppercase text-amber-800 dark:text-amber-300">Միավոր</p>
              <p className="text-lg font-black text-amber-900 dark:text-amber-200">
                {score}
              </p>
            </div>
            <div className="px-3.5 py-1.5 bg-emerald-100 dark:bg-emerald-950/80 rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 text-center">
              <p className="text-[10px] font-extrabold uppercase text-emerald-800 dark:text-emerald-300">Streak</p>
              <p className="text-lg font-black text-emerald-900 dark:text-emerald-200">
                🔥 {streak}
              </p>
            </div>
          </div>
        </div>
      </div>

      {!gameOver && currentItem ? (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 text-center space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-4 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-600">
              Քարտ {currentIndex + 1} / {items.length}
            </span>

            <div className="py-8 px-6 bg-amber-100/90 dark:bg-amber-950/60 rounded-3xl border-2 border-amber-300 dark:border-amber-800 w-full shadow-inner">
              <h3 className="text-3xl sm:text-4xl font-black text-amber-950 dark:text-amber-100 tracking-wide mb-2">
                « {currentItem.text} »
              </h3>
              <p className="text-base font-extrabold text-amber-800 dark:text-amber-300">
                🇦🇲 {currentItem.meaningArm}
              </p>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 italic mt-2 bg-amber-50/80 dark:bg-amber-900/40 py-2 px-4 rounded-xl border border-amber-200 dark:border-amber-800/50 inline-block">
                🇪🇸 {currentItem.exampleEs}
              </p>
            </div>
          </div>

          <p className="text-base font-black text-slate-800 dark:text-white uppercase tracking-tight">
            Ո՞ր անցյալ ժամանակաձևին է վերաբերում այս ցուցիչը:
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <button
              onClick={() => handleClassify('imperfecto')}
              className="p-5 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black text-lg rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <span className="uppercase">Pretérito Imperfecto</span>
              <span className="text-xs font-semibold opacity-90">
                (Antes, hábitos, época...)
              </span>
            </button>

            <button
              onClick={() => handleClassify('perfecto')}
              className="p-5 bg-orange-500 hover:bg-orange-600 active:translate-y-1 active:border-b-0 text-white font-black text-lg rounded-2xl border-b-4 border-orange-700 shadow-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <span className="uppercase">Pretérito Perfecto</span>
              <span className="text-xs font-semibold opacity-90">
                (Esta semana, hoy, reciéntemente...)
              </span>
            </button>
          </div>

          {/* Feedback Bar */}
          {feedback && (
            <div
              className={`p-4 rounded-2xl border-2 text-sm font-black flex items-center justify-center gap-2 ${
                feedback.isCorrect
                  ? 'bg-emerald-100 text-emerald-950 border-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-100'
                  : 'bg-rose-100 text-rose-950 border-rose-300 dark:bg-rose-950/80 dark:text-rose-100'
              }`}
            >
              {feedback.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>
      ) : (
        /* Game Over View */
        <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 text-center space-y-6">
          <div className="w-20 h-20 bg-amber-400 text-amber-950 rounded-full flex items-center justify-center mx-auto border-b-4 border-amber-600 shadow-lg">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase">
              🎉 Խաղն ավարտվեց! (¡Juego completado!)
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-base font-semibold mt-2">
              Դուք վաստակեցիք <strong className="text-amber-800 dark:text-amber-300 text-xl font-black">{score}</strong> միավոր:
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3.5 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black text-base rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Խաղալ նորից (Jugar de nuevo)</span>
          </button>
        </div>
      )}
    </div>
  );
};
