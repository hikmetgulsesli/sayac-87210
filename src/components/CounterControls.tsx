import { useCounter } from '../store/CounterContext';
import { MaterialSymbol } from './MaterialSymbol';

interface CounterControlsProps {
  variant?: 'empty' | 'active';
}

export function CounterControls({ variant = 'empty' }: CounterControlsProps) {
  const { state, dispatch } = useCounter();
  const isEmpty = state.value === 0;

  if (variant === 'empty' || isEmpty) {
    return (
      <div className="flex items-center justify-between w-full gap-6">
        <button
          aria-label="Azalt"
          disabled
          className="w-16 h-16 rounded-full bg-[var(--color-surface-container)] flex items-center justify-center text-[var(--color-on-surface-variant)]/30 transition-transform duration-300 pointer-events-none"
        >
          <MaterialSymbol icon="remove" className="text-3xl" />
        </button>
        <button
          onClick={() => dispatch({ type: 'INCREMENT' })}
          aria-label="Arttır"
          className="flex-1 h-24 rounded-[2rem] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] text-[var(--color-on-primary)] flex flex-col items-center justify-center gap-1 shadow-[0_8px_32px_rgba(255,178,183,0.25)] hover:shadow-[0_12px_48px_rgba(255,178,183,0.35)] active:scale-95 transition-all duration-300 group overflow-hidden relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
          <MaterialSymbol icon="add" fill className="text-4xl" />
          <span className="font-headline font-bold text-sm tracking-widest uppercase">Arttır</span>
        </button>
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          aria-label="Sıfırla"
          disabled={isEmpty}
          className="w-16 h-16 rounded-full bg-[var(--color-surface-container)] flex items-center justify-center text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:bg-[var(--color-surface-bright)] active:scale-90 transition-all duration-300 shadow-[0_4px_16px_rgba(12,12,31,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MaterialSymbol icon="refresh" className="text-2xl" />
        </button>
      </div>
    );
  }

  return (
    <div className="z-10 flex items-end justify-center gap-4 sm:gap-6 bg-[var(--color-surface-container)]/60 backdrop-blur-[24px] p-4 rounded-[2rem] shadow-[0_16px_40px_rgba(12,12,31,0.6)]">
      <button
        onClick={() => dispatch({ type: 'DECREMENT' })}
        aria-label="Azalt"
        className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-surface-container-high)] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-bright)] active:scale-95 transition-all duration-300 group shadow-[0_8px_24px_rgba(12,12,31,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        <MaterialSymbol icon="remove" className="text-[var(--color-secondary)] text-2xl sm:text-3xl group-hover:scale-110 transition-transform" />
        <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold mt-1 text-[var(--color-on-surface-variant)]">Azalt</span>
      </button>
      <button
        onClick={() => dispatch({ type: 'RESET' })}
        aria-label="Sıfırla"
        className="flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-transparent text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)] active:scale-95 transition-all duration-300 group mb-2 sm:mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        <MaterialSymbol icon="refresh" className="text-xl sm:text-2xl group-hover:-rotate-90 transition-transform duration-500" />
        <span className="text-[8px] sm:text-[9px] uppercase tracking-wider font-semibold mt-1">Sıfırla</span>
      </button>
      <button
        onClick={() => dispatch({ type: 'INCREMENT' })}
        aria-label="Arttır"
        className="flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] text-[var(--color-on-primary)] shadow-[0_0_32px_rgba(255,178,183,0.25)] hover:shadow-[0_0_48px_rgba(255,178,183,0.4)] active:scale-90 transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        <MaterialSymbol icon="add" fill className="text-3xl sm:text-4xl" />
        <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold mt-1">Arttır</span>
      </button>
    </div>
  );
}
