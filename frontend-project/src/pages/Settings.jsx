import { Moon, Palette, ShieldCheck, Sun } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { useTheme } from '../providers/ThemeProvider';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Workspace</div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Settings</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Adjust interface preferences without affecting backend data.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-5 sm:p-6" hover={false}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-300">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">Appearance</div>
                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Switch between light and dark dashboard themes.</div>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 px-4 py-2 text-sm font-semibold transition hover:bg-white dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              {theme === 'dark' ? 'Dark' : 'Light'}
            </button>
          </div>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6" hover={false}>
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Security</div>
              <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Authentication still uses the existing token-based backend integration.</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
