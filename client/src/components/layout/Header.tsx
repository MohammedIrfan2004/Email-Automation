import {
  Check,
  ChevronDown,
  LogOut,
  Mail,
  Moon,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap
} from 'lucide-react';
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  onOpenCompose: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onOpenCompose,
  onRefresh,
  isRefreshing
}) => {
  const { user, logout, activateDemo, loginWithGoogle } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const categories = [
    { id: 'urgent', label: 'Urgent', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
    { id: 'action_needed', label: 'Action Items', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
    { id: 'billing', label: 'Billing', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
    { id: 'newsletter', label: 'Newsletters', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' }
  ];

  return (
    <header className="glass-panel h-16 border-b border-slate-800/80 backdrop-blur-xl px-4 flex items-center justify-between gap-4 select-none z-30 shrink-0 rounded-b-2xl mx-3 mt-2">
      {/* Left: Brand */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-400 p-0.5 shadow-lg shadow-brand-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-brand-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              MailMind
            </span>
            <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
              AI
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Enterprise Email Intelligence</p>
        </div>
      </div>

      {/* Middle: Search & Filter bar */}
      <div className="flex-1 max-w-2xl flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search emails by sender, subject, keywords, or AI tags..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-brand-500 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Filter Chips */}
        <div className="hidden lg:flex items-center gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(isSelected ? null : cat.id)}
                className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition-all ${
                  isSelected
                    ? `${cat.color} ring-1 ring-white/20`
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800/80 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Actions & User menu */}
      <div className="flex items-center gap-2.5 shrink-0">
        {/* Dark / Light Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-xl bg-slate-900 dark:bg-slate-900 border border-slate-800 dark:border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-all dark:hover:bg-slate-800 light-mode:bg-white light-mode:border-slate-200"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-brand-400" />
          )}
        </button>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh emails"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-brand-400' : ''}`} />
        </button>

        <button
          onClick={onOpenCompose}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-medium text-sm shadow-md shadow-brand-600/25 transition-all active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Compose</span>
        </button>

        {/* User / Sandbox Badge */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1.5 pl-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
          >
            {user?.picture ? (
              <img src={user.picture} alt={user.name} className="w-7 h-7 rounded-lg object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs text-white">
                {user?.name?.charAt(0) || 'A'}
              </div>
            )}
            <div className="text-left hidden md:block pr-1">
              <p className="text-xs font-semibold text-slate-200 leading-none">{user?.name || 'Alex Morgan'}</p>
              <div className="flex items-center gap-1 mt-0.5">
                {user?.isDemo ? (
                  <span className="text-[10px] text-amber-400 font-medium flex items-center gap-0.5">
                    <Zap className="w-2.5 h-2.5" /> Sandbox Mode
                  </span>
                ) : (
                  <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-0.5">
                    <ShieldCheck className="w-2.5 h-2.5" /> Live OAuth
                  </span>
                )}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* User Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-800 shadow-2xl p-2 z-50 animate-fade-in">
              <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
                <p className="text-xs font-medium text-slate-400">Signed in as</p>
                <p className="text-sm font-semibold text-slate-200 truncate">{user?.email}</p>
              </div>

              <button
                onClick={() => {
                  activateDemo();
                  setShowUserMenu(false);
                  showToast('Switched to Demo Sandbox Mode with sample threads', 'info');
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-left"
              >
                <span className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  Reset / Use Sandbox Mode
                </span>
                {user?.isDemo && <Check className="w-3.5 h-3.5 text-brand-400" />}
              </button>

              <button
                onClick={() => {
                  loginWithGoogle();
                  setShowUserMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-left"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                Connect Real Google Account
              </button>

              <div className="border-t border-slate-800/80 my-1"></div>

              <button
                onClick={() => {
                  logout();
                  setShowUserMenu(false);
                  showToast('Logged out successfully', 'info');
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
