import React, { useState } from 'react';
import { TRADUCE_EXERCISES } from './data';
import { checkAnswer, sound, triggerConfetti } from './utils';
import { AccentKeyboard } from './AccentKeyboard';
import { Check, HelpCircle, RefreshCw, Eye, Sparkles } from 'lucide-react';

interface Props {
  onScoreUpdate?: (score: number, total: number) => void;
}

export const ExerciseTranslate: React.FC<Props> = ({ onScoreUpdate }) => {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [activeId, setActiveId] = useState<number | null>(null);

  const total = TRADUCE_EXERCISES.length;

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

  const handleCheckSingle = (id: number) => {
    setCheckedMap((prev) => ({ ...prev, [id]: true }));
    const item = TRADUCE_EXERCISES.find((ex) => ex.id === id);
    if (!item) return;

    const val = inputs[id] || '';
    if (checkAnswer(val, item.correctSpanish)) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const calculateCorrectCount = () => {
    let count = 0;
    TRADUCE_EXERCISES.forEach((ex) => {
      const val = inputs[ex.id] || '';
      if (checkAnswer(val, ex.correctSpanish)) {
        count++;
      }
    });
    return count;
  };

  const handleCheckAll = () => {
    const newCheckedMap: Record<number, boolean> = {};
    TRADUCE_EXERCISES.forEach((ex) => {
      newCheckedMap[ex.id] = true;
    });
    setCheckedMap(newCheckedMap);

    const score = calculateCorrectCount();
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
    setShowHints({});
    setShowAnswers({});
  };

  const score = calculateCorrectCount();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exercise Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-black text-xs rounded-full uppercase tracking-wider border border-amber-300">
              Վարժություն 2
            </span>
            <span className="px-3 py-1 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-black border border-teal-200">
              Traducción
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            Traduce al español — Թարգմանիր իսպաներեն
          </h2>
          <p className="text-slate-500 dark:text-slate-300 text-sm font-semibold mt-1">
            Թարգմանիր նախադասությունները իսպաներեն՝ ճիշտ ընտրելով <strong>Pretérito Perfecto</strong> կամ <strong>Pretérito Imperfecto</strong>:
          </p>
        </div>

        <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 px-4 py-2 rounded-2xl border-2 border-amber-300 dark:border-amber-800 shrink-0">
          {score} / {total} ճիշտ թարգմանված
        </span>
      </div>

      {/* Floating Accent Keyboard */}
      <AccentKeyboard
        onInsert={handleAccentInsert}
        className="sticky top-2 z-20 shadow-md"
      />

      {/* Questions List */}
      <div className="space-y-4">
        {TRADUCE_EXERCISES.map((item) => {
          const userVal = inputs[item.id] || '';
          const isChecked = checkedMap[item.id];
          const isCorrect = checkAnswer(userVal, item.correctSpanish);
          const isHintOpen = showHints[item.id];
          const isAnswerOpen = showAnswers[item.id];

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
              <div className="flex flex-col space-y-3">
                {/* Armenian Source Sentence */}
                <div className="flex items-start justify-between gap-3">
                  <p className="font-black text-slate-800 dark:text-white text-lg">
                    🇦🇲 «{item.armenian}»
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setShowHints((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="px-3 py-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-400 hover:bg-amber-100/80 dark:hover:bg-amber-950/50 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>Հուշում</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setShowAnswers((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="px-3 py-1.5 text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Պատասխան</span>
                    </button>
                  </div>
                </div>

                {/* Structural Hint if toggled */}
                {isHintOpen && (
                  <div className="text-xs bg-amber-100/80 dark:bg-amber-950/60 text-amber-950 dark:text-amber-100 p-3.5 rounded-2xl border-2 border-amber-300 dark:border-amber-800 font-medium">
                    💡 <strong>Հուշում:</strong> {item.hint}
                  </div>
                )}

                {/* Input Field + Single Check Button */}
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    value={userVal}
                    onFocus={() => setActiveId(item.id)}
                    onChange={(e) => handleInputChange(item.id, e.target.value)}
                    placeholder="Գրիր իսպաներեն թարգմանությունը..."
                    className={`flex-1 px-4 py-3 text-base font-extrabold rounded-2xl border-2 transition-all outline-hidden ${
                      isChecked
                        ? isCorrect
                          ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                          : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                        : activeId === item.id
                        ? 'border-amber-400 bg-amber-50/60 dark:bg-slate-700 dark:border-amber-500'
                        : 'border-slate-200 dark:border-slate-700 bg-amber-50/20 dark:bg-slate-900 text-slate-900 dark:text-white'
                    }`}
                  />
                  <button
                    onClick={() => handleCheckSingle(item.id)}
                    className="px-5 py-3 bg-teal-500 hover:bg-teal-600 active:translate-y-0.5 text-white font-black text-xs rounded-2xl border-b-4 border-teal-700 shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Ստուգել</span>
                  </button>
                </div>

                {/* Answer / Feedback Details */}
                {(isChecked || isAnswerOpen) && (
                  <div className="mt-2 p-3.5 bg-emerald-100 dark:bg-emerald-950/80 rounded-2xl border-2 border-emerald-300 space-y-1 text-xs">
                    <p className="font-black text-emerald-950 dark:text-emerald-200 text-sm">
                      ✓ Ճիշտ տարբերակ: {item.correctSpanish[0]}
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

      {/* Control Actions Bar */}
      <div className="flex flex-wrap items-center justify-between bg-white dark:bg-slate-800 p-6 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 gap-4">
        <button
          onClick={handleCheckAll}
          className="px-8 sm:px-10 py-3 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all cursor-pointer flex items-center gap-2"
        >
          <Check className="w-5 h-5" />
          <span>COMPROBAR TODO (Ստուգել բոլորը)</span>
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
            🎉 Հիանալի՛ է: Բոլոր նախադասությունները ճիշտ թարգմանված են (¡Excelente trabajo!):
          </p>
        </div>
      )}
    </div>
  );
};
