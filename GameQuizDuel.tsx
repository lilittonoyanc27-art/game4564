import React, { useState, useEffect } from 'react';
import { QUIZ_DUEL_QUESTIONS } from './data';
import { sound, triggerConfetti } from './utils';
import { Swords, Trophy, RefreshCw, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface Props {
  onHighScore?: (score: number) => void;
}

export const GameQuizDuel: React.FC<Props> = ({ onHighScore }) => {
  const [questions, setQuestions] = useState(() =>
    [...QUIZ_DUEL_QUESTIONS].sort(() => Math.random() - 0.5)
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const q = questions[index];

  // Timer effect
  useEffect(() => {
    if (isAnswered || gameOver) return;
    if (timeLeft <= 0) {
      // Time expired -> treat as wrong
      setIsAnswered(true);
      sound.playWrong();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, gameOver]);

  const handleSelect = (optionIdx: number) => {
    if (isAnswered || gameOver) return;

    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === q.correctIndex;
    const points = isCorrect ? Math.max(5, timeLeft) * 10 : 0;
    const newScore = score + points;
    setScore(newScore);

    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setGameOver(true);
      sound.playFanfare();
      triggerConfetti();
      if (onHighScore) {
        onHighScore(score);
      }
    } else {
      setIndex((prev) => prev + 1);
      setTimeLeft(15);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const handleRestart = () => {
    setQuestions([...QUIZ_DUEL_QUESTIONS].sort(() => Math.random() - 0.5));
    setIndex(0);
    setScore(0);
    setTimeLeft(15);
    setSelectedOption(null);
    setIsAnswered(false);
    setGameOver(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Quiz Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-400 text-amber-950 rounded-2xl border-b-4 border-amber-600 shadow-sm">
              <Swords className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Խաղ 2 (Juego 2)
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
                Duelo Gramatical — Դուել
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
            {!gameOver && (
              <div className="flex items-center gap-1.5 font-mono font-black text-base text-rose-950 dark:text-rose-100 bg-rose-100 dark:bg-rose-950/80 px-4 py-2 rounded-2xl border-2 border-rose-300 dark:border-rose-800 shadow-xs">
                <Clock className="w-4 h-4 text-rose-600 animate-pulse" />
                <span>{timeLeft} վրկ</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {!gameOver && q ? (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 space-y-6">
          <div className="flex items-center justify-between text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-600">
              Հարց {index + 1} / {questions.length}
            </span>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 rounded-full border border-amber-300">
              {q.tense === 'perfecto' ? 'Pretérito Perfecto' : 'Pretérito Imperfecto'}
            </span>
          </div>

          {/* Question Text */}
          <div className="p-8 bg-amber-100/90 dark:bg-amber-950/60 rounded-3xl border-2 border-amber-300 dark:border-amber-800 text-center shadow-inner">
            <h3 className="text-2xl sm:text-3xl font-black text-amber-950 dark:text-amber-100 leading-relaxed">
              {q.sentence}
            </h3>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {q.options.map((opt, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isCorrectOpt = optIdx === q.correctIndex;

              let btnStyle = 'bg-amber-50/50 hover:bg-amber-100/80 border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:border-slate-600 text-slate-900 dark:text-white border-b-4 border-slate-300';
              if (isAnswered) {
                if (isCorrectOpt) {
                  btnStyle = 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-lg';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-500 text-white border-b-4 border-rose-700';
                } else {
                  btnStyle = 'opacity-40 bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200';
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(optIdx)}
                  disabled={isAnswered}
                  className={`p-5 font-black text-xl rounded-2xl border-2 transition-all text-center cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation Box when Answered */}
          {isAnswered && (
            <div className="p-5 bg-amber-100 dark:bg-amber-950/80 rounded-3xl border-2 border-amber-300 dark:border-amber-800 space-y-3">
              <div className="flex items-center gap-2 font-black text-base text-slate-900 dark:text-white">
                {selectedOption === q.correctIndex ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
                <span>
                  {selectedOption === q.correctIndex
                    ? 'Ճիշտ է! (¡Correcto!)'
                    : `Սխալ է: Ճիշտ պատասխանն է «${q.options[q.correctIndex]}»`}
                </span>
              </div>
              <p className="text-slate-800 dark:text-slate-200 font-bold text-sm">
                🇦🇲 {q.explanationArm}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                🇪🇸 {q.explanationEs}
              </p>

              <button
                onClick={handleNext}
                className="mt-3 px-8 py-3.5 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black text-base rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all cursor-pointer w-full uppercase"
              >
                SIGUIENTE (Հաջորդ հարցը) ➔
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Game Over */
        <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 text-center space-y-6">
          <div className="w-20 h-20 bg-amber-400 text-amber-950 rounded-full flex items-center justify-center mx-auto border-b-4 border-amber-600 shadow-lg">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase">
              🎉 Դուելն ավարտվեց! (¡Duelo terminado!)
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-base font-semibold mt-2">
              Ընդհանուր միավորներ: <strong className="text-amber-800 dark:text-amber-300 text-xl font-black">{score}</strong>
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3.5 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black text-base rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Կրկնել դուելը (Jugar de nuevo)</span>
          </button>
        </div>
      )}
    </div>
  );
};
