import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Menu, Settings, Users, Car, ClipboardList, KeyRound, Bell } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { useTheme } from '../providers/ThemeProvider';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/entry', label: 'Vehicle Entry', icon: Car },
  { to: '/exit', label: 'Vehicle Exit', icon: ClipboardList },
  { to: '/slots', label: 'Parking Slots', icon: KeyRound },
  { to: '/reports', label: 'Reports', icon: ClipboardList },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const contentOffset = collapsed ? 84 : 280;

  return (
    <div className="min-h-screen bg-[#f5f7fb] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside
        style={{ width: collapsed ? 84 : 280 }}
        className="fixed left-0 top-0 bottom-0 z-40 overflow-hidden bg-gradient-to-b from-white/70 to-white/50 dark:from-slate-900/60 dark:to-slate-900/30 backdrop-blur-xl border-r border-slate-200/60 dark:border-slate-800/60"
        aria-label="Sidebar"
      >
        <div className="h-full flex flex-col">
          <div className="p-4 pb-3 flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-md flex items-center justify-center">
                <span className="text-white font-black">SP</span>
              </div>
              {!collapsed ? (
                <div className="leading-tight">
                  <div className="font-bold">SmartPark</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">PSSMS</div>
                </div>
              ) : null}
            </Link>

            <button
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex-1 px-3 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'group w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition',
                      isActive
                        ? 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent',
                    ].join(' ')
                  }
                  aria-label={item.label}
                >
                  <Icon className="h-4 w-4" />
                  {!collapsed ? <span className="text-sm font-semibold">{item.label}</span> : null}
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/60">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <LogOut className="h-4 w-4" />
              {!collapsed ? <span className="text-sm font-semibold">Logout</span> : null}
            </button>

            {!collapsed ? (
              <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                <div className="font-semibold text-slate-800 dark:text-slate-200">{user?.username || 'User'}</div>
                <div>{user?.role || 'Operator'}</div>
              </div>
            ) : null}
          </div>
        </div>
      </aside>

      {/* Topbar */}
      <header className="sticky top-0 z-30">
        <div className="backdrop-blur-xl bg-white/60 dark:bg-slate-900/40 border-b border-slate-200/60 dark:border-slate-800/60">
          <div
            className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 transition-[margin] duration-300"
            style={{ marginLeft: contentOffset }}
          >
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Live System</span>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {location.pathname.replace('/', '') || 'dashboard'}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-slate-200/60 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 transition"
                aria-label="Toggle theme"
              >
                <span className="text-sm font-semibold">{theme === 'dark' ? 'Dark' : 'Light'}</span>
              </button>

              <button className="relative p-2 rounded-2xl border border-slate-200/60 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 transition" aria-label="Notifications">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-indigo-500" />
              </button>

              {/* User menu minimal (desktop) */}
              {!collapsed ? (
                <GlassCard className="hidden lg:block px-3 py-2.5 rounded-2xl">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Signed in</div>
                  <div className="font-semibold text-sm leading-tight">{user?.username || 'User'}</div>
                </GlassCard>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main
        className="relative p-4 sm:p-6 transition-[margin] duration-300"
        style={{ marginLeft: contentOffset }}
      >
        <Outlet />
      </main>
    </div>
  );
}
