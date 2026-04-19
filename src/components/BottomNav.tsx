import { MaterialSymbol } from './MaterialSymbol';
import type { TabId } from '../types/counter';

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 w-full z-50 rounded-t-2xl bg-[var(--color-surface-container)]/80 backdrop-blur-xl shadow-[0_-8px_32px_rgba(12,12,31,0.4)] md:hidden">
      <div className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3">
        <button
          onClick={() => onTabChange('counter')}
          className={`flex flex-col items-center justify-center rounded-xl px-6 py-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
            activeTab === 'counter'
              ? 'bg-gradient-to-br from-[var(--color-primary)] to-[#e94560] text-[var(--color-on-primary)] scale-90 active:scale-105'
              : 'text-[var(--color-on-surface)]/40 hover:text-[var(--color-primary)] scale-90 active:scale-105'
          }`}
        >
          <MaterialSymbol icon="plus_one" fill={activeTab === 'counter'} className="mb-1" />
          <span className="font-label font-semibold text-[10px] uppercase tracking-wider">Sayaç</span>
        </button>
        <button
          onClick={() => onTabChange('history')}
          className={`flex flex-col items-center justify-center px-6 py-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
            activeTab === 'history'
              ? 'bg-gradient-to-br from-[var(--color-primary)] to-[#e94560] text-[var(--color-on-primary)] rounded-xl scale-90 active:scale-105'
              : 'text-[var(--color-on-surface)]/40 hover:text-[var(--color-primary)] scale-90 active:scale-105'
          }`}
        >
          <MaterialSymbol icon="analytics" fill={activeTab === 'history'} className="mb-1" />
          <span className="font-label font-semibold text-[10px] uppercase tracking-wider">Geçmiş</span>
        </button>
        <button
          onClick={() => onTabChange('settings')}
          className={`flex flex-col items-center justify-center px-6 py-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
            activeTab === 'settings'
              ? 'bg-gradient-to-br from-[var(--color-primary)] to-[#e94560] text-[var(--color-on-primary)] rounded-xl scale-90 active:scale-105'
              : 'text-[var(--color-on-surface)]/40 hover:text-[var(--color-primary)] scale-90 active:scale-105'
          }`}
        >
          <MaterialSymbol icon="tune" fill={activeTab === 'settings'} className="mb-1" />
          <span className="font-label font-semibold text-[10px] uppercase tracking-wider">Ayarlar</span>
        </button>
      </div>
    </nav>
  );
}
