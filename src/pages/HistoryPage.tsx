import { useCounter } from '../store/CounterContext';
import { MaterialSymbol } from '../components/MaterialSymbol';

export function HistoryPage() {
  const { state } = useCounter();

  if (state.history.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center relative pt-16 pb-24 h-full w-full px-6">
        <div className="text-[var(--color-on-surface-variant)] flex flex-col items-center gap-4">
          <MaterialSymbol icon="history" className="text-6xl opacity-40" />
          <p className="text-lg font-medium">Henüz geçmiş yok</p>
          <p className="text-sm opacity-60">Sayaç değiştirdiğinizde burada görünecek</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col relative pt-16 pb-24 h-full w-full overflow-y-auto">
      <div className="px-6 py-4">
        <h2 className="font-headline text-xl font-bold text-[var(--color-on-surface)]">Geçmiş</h2>
        <p className="text-sm text-[var(--color-on-surface-variant)] mt-1">
          {state.history.length} işlem
        </p>
      </div>
      <ul className="px-6 space-y-3">
        {state.history.map((entry) => (
          <li
            key={entry.id}
            className="bg-[var(--color-surface-container)] rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                entry.action === 'increment' 
                  ? 'bg-[var(--color-secondary-container)]' 
                  : entry.action === 'decrement'
                  ? 'bg-[var(--color-error-container)]'
                  : 'bg-[var(--color-surface-container-high)]'
              }`}>
                <MaterialSymbol 
                  icon={
                    entry.action === 'increment' 
                      ? 'add' 
                      : entry.action === 'decrement'
                      ? 'remove'
                      : 'refresh'
                  } 
                  className={`text-lg ${
                    entry.action === 'increment' 
                      ? 'text-[var(--color-on-secondary-container)]' 
                      : entry.action === 'decrement'
                      ? 'text-[var(--color-on-error-container)]'
                      : 'text-[var(--color-on-surface-variant)]'
                  }`}
                />
              </div>
              <div>
                <p className="font-medium text-[var(--color-on-surface)]">
                  {entry.action === 'increment' ? 'Arttırıldı' : entry.action === 'decrement' ? 'Azaltıldı' : 'Sıfırlandı'}
                </p>
                <p className="text-sm text-[var(--color-on-surface-variant)]">
                  {entry.previousValue} → {entry.newValue}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-[var(--color-on-surface-variant)]">
                {entry.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
              </p>
              <p className="text-xs text-[var(--color-on-surface-variant)] opacity-60">
                {entry.timestamp.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
