import React, { useState } from 'react';
import { ESCRIBE_FORMA_CORRECTA } from './data';
import { checkAnswer, sound, triggerConfetti } from './utils';
import { AccentKeyboard } from './AccentKeyboard';
import { Check, HelpCircle, RefreshCw, Sparkles, Eye } from 'lucide-react';

interface Props {
  onScoreUpdate?: (score: number, total: number) => void;
}

export const ExerciseFillCorrect: React.FC<Props> = ({ onScoreUpdate }) => {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});
  const [showRuleId, setShowRuleId] = useState<number | null>(null);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);

  const total = ESCRIBE_FORMA_CORRECTA.length;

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
    ESCRIBE_FORMA_CORRECTA.forEach((item) => {
      const val = inputs[item.id] || '';
      if (checkAnswer(val, item.correctAnswer)) {
        score++;
      }
    });
    return score;
  };

  const handleCheckAll = () => {
    const newCheckedMap: Record<number, boolean> = {};
    ESCRIBE_FORMA_CORRECTA.forEach((item) => {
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
    setShowAllAnswers(false);
    setShowRuleId(null);
  };

  const score = calculateScore();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exercise Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-black text-xs rounded-full uppercase tracking-wider border border-amber-300">
              Վարժություն 3
            </span>
            <span className="px-3 py-1 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-black border border-teal-200">
              Forma Correcta
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            Escribe la forma correcta — Գրիր ճիշտ ձևը
          </h2>
          <p className="text-slate-500 dark:text-slate-300 text-sm font-semibold mt-1">
            Գրիր բայի ճիշտ ձևը (Pretérito Perfecto կամ Imperfecto)՝ ուշադրություն դարձնելով ժամանակի ցուցիչներին (*Antes*, *Este año*, *Esta semana*):
          </p>
        </div>

        <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 px-4 py-2 rounded-2xl border-2 border-amber-300 dark:border-amber-800 shrink-0">
          {score} / {total} ճիշտ
        </span>
      </div>

      {/* Floating Accent Keyboard */}
      <AccentKeyboard
        onInsert={handleAccentInsert}
        className="sticky top-2 z-20 shadow-md"
      />

      {/* Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ESCRIBE_FORMA_CORRECTA.map((item) => {
          const userVal = inputs[item.id] || '';
          const isChecked = checkedMap[item.id];
          const isCorrect = checkAnswer(userVal, item.correctAnswer);

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border-b-8 shadow-xl border-2 transition-all bg-white dark:bg-slate-800 ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-300 border-b-emerald-500 dark:border-emerald-900 bg-emerald-50/20'
                    : 'border-rose-300 border-b-rose-500 dark:border-rose-900 bg-rose-50/20'
                  : 'border-slate-100 border-b-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300">
                    Հուշիչ: {item.marker}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setShowRuleId(showRuleId === item.id ? null : item.id)
                    }
                    className="text-xs font-extrabold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>Կանոն</span>
                  </button>
                </div>

                {/* Sentence Fill Container */}
                <div className="text-base font-extrabold text-slate-800 dark:text-white flex flex-wrap items-center gap-2">
                  <span>{item.sentenceBefore}</span>
                  <input
                    type="text"
                    value={userVal}
                    onFocus={() => setActiveId(item.id)}
                    onChange={(e) => handleInputChange(item.id, e.target.value)}
                    placeholder={`(${item.verb})`}
                    className={`w-32 px-3 py-1 text-sm font-black text-center rounded-xl border-b-2 transition-all outline-hidden ${
                      isChecked
                        ? isCorrect
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-200'
                          : 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-900/60 dark:text-rose-200'
                        : activeId === item.id
                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-950 dark:text-teal-200'
                        : 'border-slate-300 dark:border-slate-600 bg-amber-50/50 dark:bg-slate-700 text-slate-900 dark:text-white'
                    }`}
                  />
                  <span>{item.sentenceAfter}</span>
                </div>

                {/* Explanation or Correct Answer */}
                {(showRuleId === item.id || showAllAnswers || isChecked) && (
                  <div className="text-xs p-3 bg-emerald-100 dark:bg-emerald-950/80 rounded-2xl border-2 border-emerald-300 space-y-1">
                    <p className="font-black text-emerald-950 dark:text-emerald-200 text-sm">
                      ✓ Ճիշտ ձևը: {item.correctAnswer}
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
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleCheckAll}
            className="px-8 sm:px-10 py-3 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all cursor-pointer flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            <span>COMPROBAR (Ստուգել)</span>
          </button>

          <button
            onClick={() => setShowAllAnswers(!showAllAnswers)}
            className="px-5 py-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 active:translate-y-1 active:border-b-0 text-slate-700 dark:text-slate-200 font-black rounded-2xl border-b-4 border-slate-300 dark:border-slate-600 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            <span>{showAllAnswers ? 'Թաքցնել' : 'PISTA (Ցույց տալ)'}</span>
          </button>
        </div>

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
            🎉 Հիանալի՛ է: Բոլոր 10 բայաձևերը ճիշտ են (¡Perfecto!):
          </p>
        </div>
      )}
    </div>
  );
};
