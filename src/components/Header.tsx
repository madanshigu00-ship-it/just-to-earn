import React from 'react';
import { Search, Bell, Menu, Sparkles, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  userName?: string;
  userAvatar?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  userName = 'User Name',
  userAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
}) => {
  return (
    <header className="sticky top-0 z-30 h-20 bg-[#050505]/80 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Command Search */}
        <div className="relative hidden sm:block w-72 lg:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search links, aliases, domains... (⌘K)"
            className="w-full pl-10 pr-12 py-2 bg-zinc-900/60 border border-white/10 rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-white/10">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* User Options */}
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Pro Plan</span>
        </div>

        <button className="relative p-2.5 rounded-xl bg-zinc-900/60 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
        </button>

        <div className="h-6 w-px bg-white/10 hidden sm:block" />

        <div className="flex items-center gap-3 cursor-pointer group">
          <img
            src={userAvatar}
            alt={userName}
            className="w-9 h-9 rounded-xl object-cover border border-white/20 group-hover:border-purple-500 transition-all"
          />
          <div className="hidden md:flex flex-col">
            <span className="text-sm font-medium text-zinc-200 group-hover:text-white leading-snug">
              {userName}
            </span>
            <span className="text-xs text-zinc-500">user@justtoearn.com</span>
          </div>
          <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 hidden md:block" />
        </div>
      </div>
    </header>
  );
};