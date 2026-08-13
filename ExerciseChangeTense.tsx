import React, { useState } from 'react';
import { CAMBIA_TIEMPO_VERBAL } from './data';
import { checkAnswer, sound, triggerConfetti } from './utils';
import { AccentKeyboard } from './AccentKeyboard';
import { Check, RefreshCw, Eye, Sparkles } from 'lucide-react';

interface Props {
  onScoreUpdate?: (score: number, total: number) => void;
}

export const ExerciseChangeTense: React.FC<Props> = ({ onScoreUpdate }) => {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [activeId, setActiveId] = useState<number | null>(null);

  const total = CAMBIA_TIEMPO_VERBAL.length;

  const handleInputChange = (id: number, val: string) => {
    setInputs((prev) => ({ ...prev, [id]: val }));
    setCheckedMap((prev) => ({ ...prev, [id]: false }));
  };

  const handleAccentInsert = (char: string) => {
    if (activeId !== null) {
      const current = inputs[activeId] || '';
      handleInputChange(activeId, current + char);
    }
  };

  const calculateScore = () => {
    let score = 0;
    CAMBIA_TIEMPO_VERBAL.forEach((item) => {
      const val = inputs[item.id] || '';
      if (checkAnswer(val, item.correctAnswer)) {
        score++;
      }
    });
    return score;
  };

  const handleCheckAll = () => {
    const newCheckedMap: Record<number, boolean> = {};
    CAMBIA_TIEMPO_VERBAL.forEach((item) => {
      newCheckedMap[item.id] = true;
    });
    setCheckedMap(newCheckedMap);

    const score = calculateScore();
    if (onScoreUpdate) {
      onScoreUpdate(score, total);
    }

    if (score === total) {
      sound.playFanfare();
      triggerConfetti();
    } else if (score > 0) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleReset = () => {
    setInputs({});
    setCheckedMap({});
    setShowAnswers({});
  };

  const score = calculateScore();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exercise Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-black text-xs rounded-full uppercase tracking-wider border border-amber-300">
              Վարժություն 4
            </span>
            <span className="px-3 py-1 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-black border border-teal-200">
              Cambia Tiempo
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            Cambia el tiempo verbal — Փոխիր բայի ժամանակը
          </h2>
          <p className="text-slate-500 dark:text-slate-300 text-sm font-semibold mt-1">
            Փոխիր նախադասության ժամանակաձևը (Pretérito Imperfecto ➔ Pretérito Perfecto):
          </p>
        </div>

        <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 px-4 py-2 rounded-2xl border-2 border-amber-300 dark:border-amber-800 shrink-0">
          {score} / {total} ճիշտ
        </span>
      </div>

      {/* Example Box */}
      <div className="p-5 bg-amber-100/90 dark:bg-amber-950/60 rounded-3xl border-2 border-amber-300 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-100 shadow-sm">
        <p className="font-black text-sm mb-1">📌 Օրինակ (Ejemplo):</p>
        <p className="font-medium text-sm leading-relaxed">
          <strong>Antes iba mucho al cine.</strong> →{' '}
          <span className="text-teal-700 dark:text-teal-300 font-black">
            Este mes he ido al cine tres veces.
          </span>
        </p>
      </div>

      {/* Floating Accent Keyboard */}
      <AccentKeyboard
        onInsert={handleAccentInsert}
        className="sticky top-2 z-20 shadow-md"
      />

      {/* List of items */}
      <div className="space-y-4">
        {CAMBIA_TIEMPO_VERBAL.map((item) => {
          const userVal = inputs[item.id] || '';
          const isChecked = checkedMap[item.id];
          const isCorrect = checkAnswer(userVal, item.correctAnswer);

          return (
            <div
              key={item.id}
              className={`p-6 rounded-3xl border-b-8 shadow-xl border-2 transition-all bg-white dark:bg-slate-800 ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-300 border-b-emerald-500 dark:border-emerald-900 bg-emerald-50/20'
                    : 'border-rose-300 border-b-rose-500 dark:border-rose-900 bg-rose-50/20'
                  : 'border-slate-100 border-b-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-black text-slate-800 dark:text-white text-lg">
                    {item.original}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setShowAnswers((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Պատասխան</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-black text-teal-600 dark:text-teal-400 text-base">
                    {item.promptBefore}
                  </span>
                  <input
                    type="text"
                    value={userVal}
                    onFocus={() => setActiveId(item.id)}
                    onChange={(e) => handleInputChange(item.id, e.target.value)}
                    placeholder="Շարունակիր Pretérito Perfecto-ով..."
                    className={`flex-1 min-w-[240px] px-4 py-3 text-base font-extrabold rounded-2xl border-2 transition-all outline-hidden ${
                      isChecked
                        ? isCorrect
                          ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                          : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                        : activeId === item.id
                        ? 'border-amber-400 bg-amber-50/60 dark:bg-slate-700 dark:border-amber-500'
                        : 'border-slate-200 dark:border-slate-700 bg-amber-50/20 dark:bg-slate-900 text-slate-900 dark:text-white'
                    }`}
                  />
                  <span className="font-black text-teal-600 dark:text-teal-400 text-base">
                    {item.promptAfter}
                  </span>
                </div>

                {(isChecked || showAnswers[item.id]) && (
                  <div className="text-xs p-3.5 bg-emerald-100 dark:bg-emerald-950/80 rounded-2xl border-2 border-emerald-300 space-y-1">
                    <p className="font-black text-emerald-950 dark:text-emerald-200 text-sm">
                      ✓ Օրինակելի ճիշտ պատասխան: {item.promptBefore}
                      {item.correctAnswer[0]}
                      {item.promptAfter}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">
                      🇦🇲 {item.explanationArm}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between bg-white dark:bg-slate-800 p-6 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 gap-4">
        <button
          onClick={handleCheckAll}
          className="px-8 sm:px-10 py-3 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all cursor-pointer flex items-center gap-2"
        >
          <Check className="w-5 h-5" />
          <span>COMPROBAR (Ստուգել)</span>
        </button>

        <button
          onClick={handleReset}
          className="px-5 py-3 bg-amber-400 hover:bg-amber-500 active:translate-y-1 active:border-b-0 text-amber-950 font-black rounded-2xl border-b-4 border-amber-600 transition-all cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Մաքրել</span>
        </button>
      </div>

      {score === total && (
        <div className="p-6 bg-emerald-100 dark:bg-emerald-950/60 border-2 border-emerald-400 text-emerald-950 dark:text-emerald-100 rounded-3xl flex items-center gap-3 shadow-md">
          <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
          <p className="font-black text-base">
            🎉 Ապրե՛ս: Բոլոր նախադասությունները ճիշտ ժամանակափոխված են (¡Súper bien!):
          </p>
        </div>
      )}
    </div>
  );
};
