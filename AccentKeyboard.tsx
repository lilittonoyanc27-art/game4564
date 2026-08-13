import React from 'react';

interface AccentKeyboardProps {
  onInsert: (char: string) => void;
  className?: string;
}

export const AccentKeyboard: React.FC<AccentKeyboardProps> = ({
  onInsert,
  className = '',
}) => {
  const chars = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ñ', '¡', '¿'];

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 p-2.5 bg-amber-100/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border-2 border-amber-300 dark:border-slate-700 select-none shadow-sm ${className}`}
    >
      <span className="text-xs font-black text-amber-900 dark:text-amber-300 mr-1 flex items-center gap-1 uppercase tracking-wider">
        <span>⌨️</span> <span>Տառեր (Accents):</span>
      </span>
      {chars.map((char) => (
        <button
          key={char}
          type="button"
          onClick={() => onInsert(char)}
          className="px-2.5 py-1 text-sm font-black text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-700 hover:bg-amber-200 dark:hover:bg-amber-900/60 active:translate-y-0.5 border-b-2 border-amber-300 dark:border-slate-600 rounded-xl shadow-xs transition-all cursor-pointer"
        >
          {char}
        </button>
      ))}
    </div>
  );
};
