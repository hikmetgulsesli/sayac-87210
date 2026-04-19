import { useCounter } from '../store/CounterContext';

export function CounterDisplay() {
  const { state } = useCounter();
  const isEmpty = state.value === 0;

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center w-full aspect-square bg-[var(--color-surface-container-low)] rounded-[2rem] shadow-[inset_0_4px_24px_rgba(12,12,31,0.6)] mb-12 relative overflow-hidden group">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-outline-variant)]/30 to-transparent" />
        <h1 className="font-headline font-bold text-[8rem] leading-none text-[var(--color-on-surface)]/20 tracking-tighter select-none">
          {state.value}
        </h1>
      </div>
    );
  }

  return (
    <div className="z-10 flex flex-col items-center justify-center mb-16 relative">
      <div className="absolute w-64 h-64 border-[1.5px] border-[var(--color-outline-variant)]/15 rounded-full pointer-events-none" />
      <span className="font-headline text-[96px] md:text-[120px] leading-none font-bold text-[var(--color-on-surface)] tracking-tighter drop-shadow-[0_0_32px_rgba(255,178,183,0.15)]">
        {state.value}
      </span>
      <span className="font-label text-xs text-[var(--color-on-surface-variant)] uppercase tracking-[0.2em] mt-4 font-semibold">
        Güncel Değer
      </span>
    </div>
  );
}
