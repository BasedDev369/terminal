import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
  subtext?: React.ReactNode;
  active?: boolean;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value, change, isPositive, icon: Icon, subtext, active }) => {
  // Check if this is the "Total Revenue" card to apply the shimmer effect
  const isRevenueCard = label === "Total Revenue";

  if (active) {
    return (
        <div className="p-6 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/5 to-primary-500/10 dark:from-primary-900/20 dark:to-primary-900/5 hover:border-primary-500/40 transition-all duration-75 group shadow-sm dark:shadow-none relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl -translate-y-10 translate-x-10 pointer-events-none" />
             
             <div className="flex justify-between items-start mb-4 relative z-10">
                <span className="text-sm font-medium text-primary-700 dark:text-primary-200 uppercase tracking-wider">{label}</span>
                <Icon size={20} className="text-primary-500 dark:text-primary-400" />
            </div>
            <div className="flex items-baseline gap-2 relative z-10">
                <span className="text-3xl font-medium text-zinc-900 dark:text-white tracking-tight">{value}</span>
                <span className="text-sm text-primary-600 dark:text-primary-400 flex items-center relative pl-3 font-medium">
                    <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--color-primary-500)/0.8)]"></span>
                    Live
                </span>
            </div>
             {subtext && <div className="mt-1 relative z-10">{subtext}</div>}
        </div>
    )
  }

  return (
    <div className={`p-6 rounded-2xl border bg-white dark:bg-zinc-950/50 transition-all duration-75 group shadow-sm dark:shadow-none relative overflow-hidden
      ${isRevenueCard 
        ? 'border-transparent' 
        : 'border-zinc-200 dark:border-zinc-800 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5'
      }
    `}>
      {/* Shimmering Border Effect for Total Revenue */}
      {isRevenueCard && (
        <div className="absolute inset-0 -z-10 rounded-2xl overflow-hidden">
           <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 rounded-2xl" />
           <div className="absolute -inset-[100%] animate-border-shimmer bg-[conic-gradient(from_0deg,transparent_0_80deg,theme(colors.zinc.400)_130deg,transparent_180deg_260deg,theme(colors.primary.500)_310deg,transparent_360deg)] opacity-60 dark:opacity-80" style={{animationDuration: '30s'}}></div>
           {/* Calculated inner radius: 2xl (radius + 8px) - 2px border = radius + 6px */}
           <div className="absolute inset-[2px] bg-white dark:bg-zinc-950 rounded-[calc(var(--radius)+6px)] z-10" />
        </div>
      )}
      
      {/* Hover Gradient Effect */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-bl-full -mr-10 -mt-10 blur-xl z-20" />
      
      <div className="flex justify-between items-start mb-4 relative z-30">
        <span className="text-sm font-medium text-zinc-500 group-hover:text-primary-600 dark:group-hover:text-primary-300 uppercase tracking-wider transition-colors duration-75">{label}</span>
        <Icon size={20} className="text-zinc-400 group-hover:text-primary-500 dark:text-zinc-600 dark:group-hover:text-primary-400 transition-colors duration-75" />
      </div>
      <div className="flex items-baseline gap-2 relative z-30">
        <span className="text-3xl font-medium text-zinc-900 dark:text-white tracking-tight">{value}</span>
        <span className={`text-sm flex items-center font-medium ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
          {change}
        </span>
      </div>
       {subtext && <div className="mt-1 relative z-30">{subtext}</div>}
    </div>
  );
};