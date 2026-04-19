import { MaterialSymbol } from '../components/MaterialSymbol';

export function SettingsPage() {
  return (
    <main className="flex-1 flex flex-col relative pt-16 pb-24 h-full w-full overflow-y-auto">
      <div className="px-6 py-4">
        <h2 className="font-headline text-xl font-bold text-[var(--color-on-surface)]">Ayarlar</h2>
        <p className="text-sm text-[var(--color-on-surface-variant)] mt-1">
          Uygulama ayarlarınızı yönetin
        </p>
      </div>

      <div className="px-6 space-y-4">
        <div className="bg-[var(--color-surface-container)] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--color-surface-container-high)] flex items-center justify-center">
                <MaterialSymbol icon="palette" className="text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-on-surface)]">Tema</p>
                <p className="text-sm text-[var(--color-on-surface-variant)]">Koyu mod aktif</p>
              </div>
            </div>
            <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors">
              <MaterialSymbol icon="chevron_right" />
            </button>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container)] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--color-surface-container-high)] flex items-center justify-center">
                <MaterialSymbol icon="language" className="text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-on-surface)]">Dil</p>
                <p className="text-sm text-[var(--color-on-surface-variant)]">Türkçe</p>
              </div>
            </div>
            <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors">
              <MaterialSymbol icon="chevron_right" />
            </button>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container)] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--color-surface-container-high)] flex items-center justify-center">
                <MaterialSymbol icon="notifications" className="text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-on-surface)]">Bildirimler</p>
                <p className="text-sm text-[var(--color-on-surface-variant)]">Etkin</p>
              </div>
            </div>
            <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors">
              <MaterialSymbol icon="chevron_right" />
            </button>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container)] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--color-surface-container-high)] flex items-center justify-center">
                <MaterialSymbol icon="info" className="text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-on-surface)]">Hakkında</p>
                <p className="text-sm text-[var(--color-on-surface-variant)]">Versiyon 1.0.0</p>
              </div>
            </div>
            <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors">
              <MaterialSymbol icon="chevron_right" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 mt-auto pt-8">
        <p className="text-center text-xs text-[var(--color-on-surface-variant)] opacity-50">
          SAYAC-87210 v1.0.0
        </p>
      </div>
    </main>
  );
}
