import { NavLink, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Compass, LayoutDashboard, Moon, Route, Search, Sun } from 'lucide-react';
import { useEffect } from 'react';
import { toggleDarkMode } from '../../store/uiSlice';

const navItems = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/plan/new', label: 'Plan', icon: Route },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

function AppLayout() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.ui.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#f6f4ee] text-ink transition-colors dark:bg-ink dark:text-white">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f6f4ee]/88 backdrop-blur-xl dark:border-white/10 dark:bg-ink/84">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded bg-reef text-white">
              <Compass size={22} />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-normal">Voyagr</span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-reef dark:text-glacier sm:block">
                India Trips
              </span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 rounded bg-black/5 p-1 dark:bg-[#171c1e] md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-white text-ink shadow-sm dark:bg-white dark:text-ink'
                      : 'text-ink/70 hover:bg-white/60 dark:text-white/70 dark:hover:bg-white/10'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => dispatch(toggleDarkMode())}
            className="grid h-10 w-10 place-items-center rounded border border-black/10 bg-white text-ink shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
