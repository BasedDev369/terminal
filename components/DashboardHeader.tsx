import React from 'react';
import { Search, Bell, ChevronRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { ViewState } from '../types';

interface DashboardHeaderProps {
  currentView?: ViewState;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ currentView = 'overview' }) => {
  const { searchQuery, setSearchQuery } = useData();

  const formattedView = currentView.charAt(0).toUpperCase() + currentView.slice(1);

  return (
    <header className="h-20 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 md:px-8 shrink-0 bg-white/50 dark:bg-black/50 backdrop-blur-sm sticky top-0 z-30 transition-colors duration-300">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-zinc-500">BasedDev</span>
        <ChevronRight size={14} className="text-zinc-400 dark:text-zinc-700" />
        <span className="text-zinc-500">Store</span>
        <ChevronRight size={14} className="text-zinc-400 dark:text-zinc-700" />
        <span className="text-primary-600 dark:text-primary-500 font-medium bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
          {formattedView}
        </span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative hidden md:block group">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search orders, customers..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-800 dark:text-zinc-200 rounded-full py-2 pl-10 pr-4 w-72 focus:outline-none focus:border-primary-500 dark:focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 focus:bg-white dark:focus:bg-zinc-900 transition-all placeholder:text-zinc-500 dark:placeholder:text-zinc-600 font-light"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="hidden lg:inline-flex items-center h-5 px-1.5 text-xs font-medium text-zinc-500 bg-zinc-200 dark:bg-zinc-800 rounded border border-zinc-300 dark:border-zinc-700">⌘K</kbd>
          </div>
        </div>

        <div className="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1 hidden md:block"></div>

        <button className="relative text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors p-1">
          <Bell size={24} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-black animate-pulse"></span>
        </button>
        
        {/* Avatar - Solid Primary */}
        <button className="w-9 h-9 rounded-full bg-primary-500 hover:bg-primary-600 transition-all shadow-md shadow-primary-500/20 flex items-center justify-center group ring-2 ring-transparent hover:ring-primary-500/20">
           <span className="text-sm text-white font-medium">JS</span>
        </button>
      </div>
    </header>
  );
};
