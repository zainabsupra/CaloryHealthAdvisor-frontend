import { NavLink, Outlet } from 'react-router-dom';
import { Home, MessageSquare, Utensils, Dumbbell, User } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/assistant', label: 'Assistant', icon: MessageSquare },
  { to: '/meals', label: 'Meals', icon: Utensils },
  { to: '/exercise', label: 'Exercise', icon: Dumbbell },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="border-b border-slate-200 px-6 py-4 text-lg font-bold text-emerald-600">
          CaloryHealth
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-6">
          <span className="text-base font-bold text-emerald-600 md:hidden">
            CaloryHealth
          </span>
          <h1 className="hidden text-sm font-medium text-slate-500 md:block">
            AI Fitness & Diet Chatbot
          </h1>
          <div className="h-8 w-8 rounded-full bg-emerald-100 text-center text-xs font-semibold leading-8 text-emerald-700">
            U
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 pb-20 md:p-6 md:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex border-t border-slate-200 bg-white md:hidden">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium ${
                isActive ? 'text-emerald-600' : 'text-slate-500'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}