import React from 'react';
import { BookOpen, CheckCircle, Clock, Lightbulb, Sparkles } from 'lucide-react';

export const GrammarGuide: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Intro Header */}
      <div className="bg-teal-500 text-white p-6 sm:p-8 rounded-3xl border-b-8 border-teal-700 shadow-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/20 rounded-2xl text-white shadow-sm shrink-0">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Pretérito Perfecto VS Pretérito Imperfecto
            </h2>
            <p className="text-teal-50 font-semibold text-sm sm:text-base mt-1.5 leading-relaxed">
              Իսպաներենի անցյալ ժամանակաձևերի համեմատություն 🇦🇲 🇪🇸․ Կանոններ, հուշող բառեր և խոնարհումներ։
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-side comparison table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pretérito Perfecto Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl border-b-8 border-teal-200 dark:border-teal-900 border-2 border-teal-100 dark:border-teal-950 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3.5 py-1.5 bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-200 font-black text-xs rounded-full border border-teal-300">
                Pretérito Perfecto
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                (Ավարտուն / Ներկայի հետ կապված)
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3">
              Ե՞րբ է օգտագործվում
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 mb-6 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Դեռ չավարտված ժամանակահատվածում</strong> տեղի ունեցած գործողություն (<em>esta semana, este mes, este año, hoy</em>):
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Կյանքի փորձ</strong> (<em>alguna vez, nunca, ya, todavía no</em>):
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span>
                  Գործողություն, որի <strong>արդյունքը կարևոր է ներկայում</strong>:
                </span>
              </li>
            </ul>

            <div className="bg-teal-50/70 dark:bg-slate-900/80 p-4 rounded-2xl border-2 border-teal-200/80 dark:border-teal-900">
              <p className="text-xs font-black text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-2">
                Կազմությունը (Haber + Participio)
              </p>
              <div className="text-sm font-mono text-slate-800 dark:text-slate-200 space-y-1 font-bold">
                <p>yo <strong className="text-teal-600">he</strong> + hablado / comido / vivido</p>
                <p>tú <strong className="text-teal-600">has</strong> + hablado / comido / vivido</p>
                <p>él/ella <strong className="text-teal-600">ha</strong> + hablado / comido / vivido</p>
                <p>nosotros/as <strong className="text-teal-600">hemos</strong> + hablado / comido / vivido</p>
                <p>vosotros/as <strong className="text-teal-600">habéis</strong> + hablado / comido / vivido</p>
                <p>ellos/ellas <strong className="text-teal-600">han</strong> + hablado / comido / vivido</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-teal-100 dark:border-slate-700/50">
            <p className="text-xs font-black text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
              <Clock className="w-4 h-4 text-teal-500" /> Հուշող բառեր (Marcadores):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Esta semana',
                'Este mes',
                'Este año',
                'Hoy',
                'Hace poco',
                'Últimamente',
                'Alguna vez',
                'Nunca',
              ].map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 bg-teal-100/80 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 text-xs font-extrabold rounded-xl border border-teal-300/80 dark:border-teal-800"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Pretérito Imperfecto Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl border-b-8 border-orange-200 dark:border-orange-900 border-2 border-orange-100 dark:border-orange-950 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3.5 py-1.5 bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-200 font-black text-xs rounded-full border border-orange-300">
                Pretérito Imperfecto
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                (Անկատար / Սովորություն / Նկարագրություն)
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3">
              Ե՞րբ է օգտագործվում
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 mb-6 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Անցյալի կրկնվող սովորություններ</strong> և հաճախակի գործողություններ (<em>antes, cuando era niño/a</em>):
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Նկարագրություն անցյալում</strong> (տարիք, եղանակ, զգացմունքներ, ֆոնային վիճակ):
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  Անցյալի տևական, անորոշ սկիզբ/ավարտ ունեցող գործողություն:
                </span>
              </li>
            </ul>

            <div className="bg-orange-50/70 dark:bg-slate-900/80 p-4 rounded-2xl border-2 border-orange-200/80 dark:border-orange-900">
              <p className="text-xs font-black text-orange-700 dark:text-orange-400 uppercase tracking-wider mb-2">
                Վերջավորությունները (-ar / -er, -ir)
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-800 dark:text-slate-200">
                <div>
                  <p className="font-extrabold text-orange-600 dark:text-orange-400 mb-1">-AR (Hablar)</p>
                  <p>habl<strong className="text-orange-600">aba</strong></p>
                  <p>habl<strong className="text-orange-600">abas</strong></p>
                  <p>habl<strong className="text-orange-600">aba</strong></p>
                  <p>habl<strong className="text-orange-600">ábamos</strong></p>
                  <p>habl<strong className="text-orange-600">abais</strong></p>
                  <p>habl<strong className="text-orange-600">aban</strong></p>
                </div>
                <div>
                  <p className="font-extrabold text-orange-600 dark:text-orange-400 mb-1">-ER/-IR (Comer)</p>
                  <p>com<strong className="text-orange-600">ía</strong> / viv<strong className="text-orange-600">ía</strong></p>
                  <p>com<strong className="text-orange-600">ías</strong> / viv<strong className="text-orange-600">ías</strong></p>
                  <p>com<strong className="text-orange-600">ía</strong> / viv<strong className="text-orange-600">ía</strong></p>
                  <p>com<strong className="text-orange-600">íamos</strong> / viv<strong className="text-orange-600">íamos</strong></p>
                  <p>com<strong className="text-orange-600">íais</strong> / viv<strong className="text-orange-600">íais</strong></p>
                  <p>com<strong className="text-orange-600">ían</strong> / viv<strong className="text-orange-600">ían</strong></p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-orange-100 dark:border-slate-700/50">
            <p className="text-xs font-black text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
              <Clock className="w-4 h-4 text-orange-500" /> Հուշող բառեր (Marcadores):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Antes',
                'Cuando era niño/a',
                'En aquella época',
                'Siempre',
                'Normalmente',
                'Todos los días',
                'A menudo',
              ].map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 bg-orange-100/80 dark:bg-orange-950/60 text-orange-900 dark:text-orange-200 text-xs font-extrabold rounded-xl border border-orange-300/80 dark:border-orange-800"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Irregular verbs summary */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl border-b-8 border-slate-200 dark:border-slate-700 border-2 border-slate-100 dark:border-slate-750">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <h3 className="text-xl font-black text-slate-800 dark:text-white">
            Անկանոն բայեր (Verbos Irregulares)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-black text-orange-600 dark:text-orange-400 mb-2 uppercase tracking-wider">
              Pretérito Imperfecto — Ընդամենը 3 անկանոն բայ!
            </h4>
            <div className="space-y-2 text-sm text-slate-800 dark:text-slate-200 font-mono bg-orange-50/60 dark:bg-slate-900 p-4 rounded-2xl border border-orange-200 dark:border-slate-700">
              <p><strong>SER:</strong> era, eras, era, éramos, erais, eran</p>
              <p><strong>IR:</strong> iba, ibas, iba, íbamos, ibais, iban</p>
              <p><strong>VER:</strong> veía, veías, veía, veíamos, veíais, veían</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black text-teal-600 dark:text-teal-400 mb-2 uppercase tracking-wider">
              Pretérito Perfecto — Հաճախ հանդիպող Participio Irregular
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-800 dark:text-slate-200 font-mono bg-teal-50/60 dark:bg-slate-900 p-4 rounded-2xl border border-teal-200 dark:border-slate-700">
              <p>hacer → <strong>hecho</strong></p>
              <p>ver → <strong>visto</strong></p>
              <p>volver → <strong>vuelto</strong></p>
              <p>escribir → <strong>escrito</strong></p>
              <p>decir → <strong>dicho</strong></p>
              <p>poner → <strong>puesto</strong></p>
              <p>abrir → <strong>abierto</strong></p>
              <p>romper → <strong>roto</strong></p>
            </div>
          </div>
        </div>
      </div>

      {/* Pro Tip Box */}
      <div className="bg-amber-100/90 dark:bg-amber-950/50 p-6 rounded-3xl border-2 border-amber-300 dark:border-amber-800 flex items-start gap-4 shadow-sm">
        <div className="p-2.5 bg-amber-400 text-amber-950 rounded-2xl shrink-0 font-bold">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div className="text-sm text-amber-950 dark:text-amber-100">
          <p className="font-black text-base mb-1">💡 Ոսկե կանոն (Regla de Oro):</p>
          <p className="font-medium leading-relaxed">
            Եթե նախադասության մեջ կա ժամանակի ցուցիչ, որը ներառում է ներկա պահը (<em>esta semana, este mes, hoy</em>), ընտրում ենք <strong>Pretérito Perfecto</strong> (<em>he estado, ha ido</em>):
            Իսկ եթե խոսքը նախկին սովորությունների, «այն ժամանակ» (<em>antes, cuando era niño, en aquella época</em>) կամ նկարագրության մասին է, ընտրում ենք <strong>Pretérito Imperfecto</strong> (<em>era, iba, tomaba</em>):
          </p>
        </div>
      </div>
    </div>
  );
};
