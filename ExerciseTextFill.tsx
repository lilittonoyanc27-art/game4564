import React, { useState } from 'react';
import { UN_DIA_DE_LUCIA_BLANKS } from './data';
import { checkAnswer, sound, triggerConfetti } from './utils';
import { AccentKeyboard } from './AccentKeyboard';
import { Check, HelpCircle, RefreshCw, Sparkles, Eye } from 'lucide-react';

interface Props {
  onScoreUpdate?: (score: number, total: number) => void;
}

export const ExerciseTextFill: React.FC<Props> = ({ onScoreUpdate }) => {
  const [mode, setMode] = useState<'type' | 'select'>('select');
  const [userInputs, setUserInputs] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [activeInputId, setActiveInputId] = useState<number | null>(null);
  const [showRuleId, setShowRuleId] = useState<number | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const handleInputChange = (id: number, val: string) => {
    setUserInputs((prev) => ({ ...prev, [id]: val }));
    setChecked(false);
  };

  const handleAccentInsert = (char: string) => {
    if (activeInputId !== null) {
      const current = userInputs[activeInputId] || '';
      handleInputChange(activeInputId, current + char);
    }
  };

  const totalBlanks = UN_DIA_DE_LUCIA_BLANKS.length;

  const calculateResults = () => {
    let score = 0;
    UN_DIA_DE_LUCIA_BLANKS.forEach((b) => {
      const val = userInputs[b.id] || '';
      const alternatives = b.alternativeAnswers || [];
      if (checkAnswer(val, [b.correctAnswer, ...alternatives])) {
        score++;
      }
    });
    return score;
  };

  const handleCheck = () => {
    setChecked(true);
    const score = calculateResults();
    if (onScoreUpdate) {
      onScoreUpdate(score, totalBlanks);
    }
    if (score === totalBlanks) {
      sound.playFanfare();
      triggerConfetti();
    } else if (score > 0) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleReset = () => {
    setUserInputs({});
    setChecked(false);
    setShowAnswers(false);
    setShowRuleId(null);
  };

  const currentScore = calculateResults();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title & Mode Switcher */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border-b-8 border-slate-200 dark:border-slate-700 shadow-xl border-2 border-slate-100 dark:border-slate-750">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-black text-xs rounded-full uppercase tracking-wider border border-amber-300">
                Վարժություն 1
              </span>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-black border border-teal-200">
                Un día de Lucía
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
              Completa el texto — Լրացրու տեքստը
            </h2>
            <p className="text-slate-500 dark:text-slate-300 text-sm font-semibold mt-1">
              Pon los verbos en Pretérito Perfecto o Pretérito Imperfecto. (Փակագծերում տրված բայերը դիր ճիշտ ժամանակաձևով)։
            </p>
          </div>

          <div className="flex items-center gap-2 bg-amber-50 dark:bg-slate-700/80 p-1.5 rounded-2xl border-2 border-amber-200 dark:border-slate-600 shrink-0">
            <button
              onClick={() => {
                setMode('select');
                setChecked(false);
              }}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all cursor-pointer ${
                mode === 'select'
                  ? 'bg-amber-400 text-amber-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              🎯 Ընտրությամբ
            </button>
            <button
              onClick={() => {
                setMode('type');
                setChecked(false);
              }}
              className={`px-3.5 py-2 text-xs font-black rounded-xl transition-all cursor-pointer ${
                mode === 'type'
                  ? 'bg-amber-400 text-amber-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              ✍️ Գրելով
            </button>
          </div>
        </div>

        {/* Story Header Title */}
        <div className="mt-4 pt-4 border-t-2 border-amber-100 dark:border-slate-700/60 flex items-center justify-between">
          <h3 className="text-xl font-black text-teal-600 dark:text-teal-400 flex items-center gap-2">
            <span>📖</span> Un día de Lucía
          </h3>
          <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-3 py-1 rounded-xl border border-amber-300">
            {currentScore} / {totalBlanks} ճիշտ
          </span>
        </div>
      </div>

      {/* Floating Accent Keyboard (if in type mode) */}
      {mode === 'type' && (
        <AccentKeyboard
          onInsert={handleAccentInsert}
          className="sticky top-2 z-20 shadow-md"
        />
      )}

      {/* Main Text Content Container */}
      <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl shadow-xl border-b-8 border-slate-200 dark:border-slate-700 border-2 border-slate-100 dark:border-slate-750 leading-loose text-slate-800 dark:text-slate-200 text-base space-y-4">
        <p className="whitespace-pre-line leading-loose font-medium">
          {UN_DIA_DE_LUCIA_BLANKS.map((b) => {
            const userInput = userInputs[b.id] || '';
            const isCorrect = checkAnswer(userInput, [
              b.correctAnswer,
              ...(b.alternativeAnswers || []),
            ]);
            const isWrong = checked && !isCorrect;
            const isFilled = userInput.trim().length > 0;

            const isImperfecto = b.tense === 'imperfecto';

            // Generate selection choices for 'select' mode
            const options =
              isImperfecto
                ? [b.correctAnswer, b.correctAnswer === 'era' ? 'ha sido' : b.correctAnswer === 'vivía' ? 'ha vivido' : b.correctAnswer === 'tenía' ? 'ha tenido' : b.correctAnswer === 'iba' ? 'ha ido' : b.correctAnswer === 'tomaba' ? 'ha tomado' : b.correctAnswer === 'estudiaban' ? 'han estudiado' : b.correctAnswer === 'pasaban' ? 'han pasado' : 'han hablado']
                : [b.correctAnswer, b.correctAnswer === 'ha vuelto' ? 'volvía' : b.correctAnswer === 'Ha estado' || b.correctAnswer === 'ha estado' ? 'estaba' : b.correctAnswer === 'ha visitado' ? 'visitaba' : b.correctAnswer === 'ha ido' ? 'iba' : b.correctAnswer === 'ha cambiado' ? 'cambiaba' : b.correctAnswer === 'ha visto' ? 'veía' : 'recordaba'];

            const sortedOptions = Array.from(new Set(options)).sort((a, b) =>
              (a.length + b.length + b.charCodeAt(0)) % 2 === 0 ? 1 : -1
            );

            return (
              <React.Fragment key={b.id}>
                <span>{b.beforeText}</span>

                <span className="inline-inline-flex flex-col mx-1 my-1 align-baseline relative">
                  {mode === 'select' ? (
                    <select
                      value={userInput}
                      onChange={(e) => handleInputChange(b.id, e.target.value)}
                      className={`px-2 py-0.5 text-sm font-extrabold rounded-lg border-b-2 transition-all cursor-pointer outline-hidden ${
                        checked
                          ? isCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-200'
                            : 'bg-rose-100 border-rose-500 text-rose-950 dark:bg-rose-900/60 dark:text-rose-200'
                          : isImperfecto
                          ? 'bg-orange-50 dark:bg-orange-950/60 border-orange-300 text-orange-950 dark:text-orange-200'
                          : 'bg-teal-50 dark:bg-teal-950/60 border-teal-300 text-teal-950 dark:text-teal-200'
                      }`}
                    >
                      <option value="">({b.verb}) ...</option>
                      {sortedOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={userInput}
                      onFocus={() => setActiveInputId(b.id)}
                      onChange={(e) => handleInputChange(b.id, e.target.value)}
                      placeholder={`(${b.verb})`}
                      className={`w-32 px-2 py-0.5 text-sm font-extrabold text-center rounded-lg border-b-2 transition-all outline-hidden ${
                        checked
                          ? isCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-200'
                            : 'bg-rose-100 border-rose-500 text-rose-950 dark:bg-rose-900/60 dark:text-rose-200'
                          : isImperfecto
                          ? 'bg-orange-50 dark:bg-orange-950/60 border-orange-300 dark:border-orange-600 text-orange-950 dark:text-orange-200 focus:border-orange-500'
                          : 'bg-teal-50 dark:bg-teal-950/60 border-teal-300 dark:border-teal-600 text-teal-950 dark:text-teal-200 focus:border-teal-500'
                      }`}
                    />
                  )}

                  {/* Help button for each blank */}
                  <button
                    type="button"
                    onClick={() =>
                      setShowRuleId(showRuleId === b.id ? null : b.id)
                    }
                    title="Տեսնել կանոնը"
                    className="ml-1 inline-flex items-center text-xs text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 inline" />
                  </button>

                  {/* Single blank hint popover */}
                  {showRuleId === b.id && (
                    <div className="absolute left-0 top-full mt-1 z-30 w-64 p-3.5 bg-slate-900 text-white text-xs rounded-2xl shadow-xl border-2 border-amber-400">
                      <p className="font-extrabold text-amber-300 mb-1">
                        🇦🇲 Կանոն: {b.ruleArm}
                      </p>
                      <p className="text-slate-300 italic">🇪🇸 {b.ruleEs}</p>
                      {showAnswers && (
                        <p className="mt-1.5 pt-1.5 border-t border-slate-700 font-mono font-black text-teal-300">
                          Ճիշտ ձևը: {b.correctAnswer}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Show correct answer inline if checked & wrong or show answers enabled */}
                  {(isWrong || showAnswers) && (
                    <span className="text-xs font-black text-teal-600 dark:text-teal-400 font-mono block text-center mt-0.5">
                      ✓ {b.correctAnswer}
                    </span>
                  )}
                </span>

                <span>{b.afterText}</span>
              </React.Fragment>
            );
          })}
        </p>

        {/* Control Actions Bar */}
        <div className="mt-8 pt-6 border-t-2 border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCheck}
              className="px-8 sm:px-10 py-3 bg-teal-500 hover:bg-teal-600 active:translate-y-1 active:border-b-0 text-white font-black rounded-2xl border-b-4 border-teal-700 shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              <span>COMPROBAR (Ստուգել)</span>
            </button>

            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="px-5 py-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 active:translate-y-1 active:border-b-0 text-slate-700 dark:text-slate-200 font-black rounded-2xl border-b-4 border-slate-300 dark:border-slate-600 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>{showAnswers ? 'Թաքցնել' : 'PISTA (Հուշում)'}</span>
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
      </div>

      {/* Score Summary Banner if Checked */}
      {checked && (
        <div
          className={`p-5 rounded-3xl border-2 flex items-center justify-between shadow-md ${
            currentScore === totalBlanks
              ? 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-400 text-emerald-950 dark:text-emerald-100'
              : 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-950 dark:text-amber-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <p className="font-black text-base">
                {currentScore === totalBlanks
                  ? '🎉 Ապրե՛ս: Բոլոր պատասխանները ճիշտ են (¡Perfecto!)'
                  : `Դուք հավաքեցիք ${currentScore} / ${totalBlanks} միավոր:`}
              </p>
              <p className="text-xs font-semibold opacity-90 mt-0.5">
                Սեղմեք ❓ կոճակը յուրաքանչյուր բացթողնման մոտ՝ քերականական կանոնը կարդալու համար։
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
