import { CounterDisplay } from '../components/CounterDisplay';
import { CounterControls } from '../components/CounterControls';
import { useCounter } from '../store/CounterContext';

export function CounterPage() {
  const { state } = useCounter();
  const isEmpty = state.value === 0;

  return (
    <main className="flex-1 flex flex-col items-center justify-center relative pt-16 pb-24 h-full w-full">
      {isEmpty ? (
        <>
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-96 h-96 bg-[var(--color-primary)] rounded-full blur-[120px]" />
          </div>
          <div className="relative z-10 flex flex-col items-center w-full max-w-md">
            <div className="bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)] px-6 py-3 rounded-full text-sm font-medium mb-12 shadow-[0_8px_32px_rgba(12,12,31,0.4)] backdrop-blur-md border border-[var(--color-outline-variant)]/15 flex items-center gap-2">
              <span className="material-symbols-outlined text-[var(--color-primary)] text-sm" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>info</span>
              Başlamak için arttır butonuna basın
            </div>
            <CounterDisplay />
            <CounterControls variant="empty" />
          </div>
        </>
      ) : (
        <>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-30">
            <div className="w-[500px] h-[500px] bg-[var(--color-primary-container)] rounded-full blur-[120px] mix-blend-screen opacity-20 transform -translate-y-12" />
          </div>
          <CounterDisplay />
          <CounterControls variant="active" />
        </>
      )}
    </main>
  );
}
