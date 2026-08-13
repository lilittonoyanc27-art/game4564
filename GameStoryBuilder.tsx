import React, { useState } from 'react';
import { STORY_CHOICES_DATA } from './data';
import { sound, triggerConfetti } from './utils';
import { BookMarked, Trophy, RefreshCw, Check, Sparkles } from 'lucide-react';

interface Props {
  onCompleted?: () => void;
}

export const GameStoryBuilder: React.FC<Props> = ({ onCompleted }) => {
  const [step, setStep] = useState(0);
  const [userStory, setUserStory] = useState<string[]>([]);
  const [selectedOptIndex, setSelectedOptIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentChoice = STORY_CHOICES_DATA[step];

  const handleSelectOption = (idx: number) => {
    setSelectedOptIndex(idx);
    const opt = currentChoice.options[idx];

    if (opt.isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }

    setFeedback(opt.feedbackArm);
  };

  const handleConfirmNext = () => {
    if (selectedOptIndex === null) return;
    const opt = currentChoice.options[selectedOptIndex];

    if (!opt.isCorrect) {
      // Must choose correct option to proceed in story
      return;
    }

    const updatedStory = [...userStory, opt.text];
    setUserStory(updatedStory);

    if (step + 1 >= STORY_CHOICES_DATA.length) {
      setIsCompleted(true);
      sound.playFanfare();
      triggerConfetti();
      if (onCompleted) {
        onCompleted();
      }
    } else {
      setStep((prev) => prev + 1);
      setSelectedOptIndex(null);
      setFeedback(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setUserStory([]);
    setSelectedOptIndex(null);
    setFeedback(null);
    setIsCompleted(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-400 text-amber-950 rounded-2xl border-b-4 border-amber-600 shadow-sm">
            <BookMarked className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Խաղ 3 (Juego 3)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
              Constructor de Historias — Պատմություն
            </h2>
          </div>
        </div>
      </div>

      {!isCompleted && currentChoice ? (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-600 inline-block">
              Տեսարան {step + 1} / {STORY_CHOICES_DATA.length}
            </span>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white">
              {currentChoice.contextEs}
            </h3>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              🇦🇲 {currentChoice.contextArm}
            </p>
          </div>

          <div className="space-y-3">
            {currentChoice.options.map((opt, idx) => {
              const isSelected = selectedOptIndex === idx;

              return (
                <div
                  key={opt.text}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? opt.isCorrect
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/80 dark:text-emerald-100 border-b-4'
                        : 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/80 dark:text-rose-100 border-b-4'
                      : 'border-slate-200 dark:border-slate-700 bg-amber-50/40 dark:bg-slate-700/80 hover:border-amber-400 hover:bg-amber-100/50 dark:hover:bg-slate-700 border-b-4 border-slate-300 dark:border-slate-600'
                  }`}
                >
                  <p className="font-extrabold text-base leading-relaxed text-slate-900 dark:text-white">
                    « {opt.text} »
                  </p>
                </div>
              );
            })}
          </div>

          {feedback && (
            <div className="p-4 bg-amber-100 dark:bg-amber-950/80 rounded-2xl border-2 border-amber-300 dark:border-amber-800 text-xs font-black text-amber-950 dark:text-amber-100">
              {feedback}
            </div>
          )}

          <button
            onClick={handleConfirmNext}
            disabled={selectedOptIndex === null || !currentChoice.options[selectedOptIndex]?.isCorrect}
            className={`w-full py-3.5 px-6 font-black text-base rounded-2xl border-b-4 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase ${
              selectedOptIndex !== null && currentChoice.options[selectedOptIndex]?.isCorrect
                ? 'bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white border-teal-700 shadow-lg'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-400 border-slate-300 dark:border-slate-600 cursor-not-allowed'
            }`}
          >
            <span>CONTINUAR (Շարունակել)</span>
            <Check className="w-5 h-5" />
          </button>
        </div>
      ) : (
        /* Completed view */
        <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 text-center space-y-6">
          <div className="w-20 h-20 bg-amber-400 text-amber-950 rounded-full flex items-center justify-center mx-auto border-b-4 border-amber-600 shadow-lg">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase">
              🎉 Պատմությունը պատրաստ է! (¡Historia completada!)
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-base font-semibold mt-2">
              Դուք ճիշտ կիրառեցիք Pretérito Imperfecto-ն և Pretérito Perfecto-ն պատմության ընթացքում:
            </p>
          </div>

          {/* Render Full Generated Story */}
          <div className="p-6 bg-amber-100/90 dark:bg-amber-950/60 rounded-3xl border-2 border-amber-300 dark:border-amber-800 text-left space-y-3 shadow-inner">
            <h4 className="font-black text-amber-950 dark:text-amber-200 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span>Ամբողջական պատմությունը (Historia completa):</span>
            </h4>
            <div className="space-y-3 text-base text-slate-900 dark:text-slate-100 leading-relaxed font-serif italic">
              {userStory.map((para, i) => (
                <p key={i} className="p-2 bg-white/70 dark:bg-slate-900/50 rounded-xl border border-amber-200 dark:border-amber-800">
                  "{para}"
                </p>
              ))}
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3.5 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black text-base rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Կառուցել նորից (Jugar de nuevo)</span>
          </button>
        </div>
      )}
    </div>
  );
};
