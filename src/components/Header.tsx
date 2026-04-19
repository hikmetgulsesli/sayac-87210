import { MaterialSymbol } from './MaterialSymbol';

interface HeaderProps {
  onHistoryClick: () => void;
  onSettingsClick: () => void;
}

export function Header({ onHistoryClick, onSettingsClick }: HeaderProps) {
  return (
    <header className="bg-[var(--color-surface-dim)] flex justify-between items-center w-full px-6 py-4 fixed top-0 z-50">
      <div className="font-headline font-bold text-[var(--color-primary)] tracking-tighter text-sm uppercase tracking-widest">
        SAYAC-87210
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onHistoryClick}
          aria-label="Geçmiş"
          className="text-[var(--color-primary)] hover:bg-[var(--color-surface-bright)] transition-colors scale-95 duration-200 ease-in-out p-2 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <MaterialSymbol icon="history" />
        </button>
        <button
          onClick={onSettingsClick}
          aria-label="Ayarlar"
          className="text-[var(--color-primary)] hover:bg-[var(--color-surface-bright)] transition-colors scale-95 duration-200 ease-in-out p-2 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <MaterialSymbol icon="settings" />
        </button>
      </div>
    </header>
  );
}
