import React from 'react';
import { ShoppingCart, Rocket, Shield, AlertTriangle, Server, ArrowRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export const ActivityFeed: React.FC = () => {
  const { activities } = useData();

  const getActivityConfig = (type: string) => {
    switch (type) {
      case 'order': 
        return { icon: ShoppingCart, color: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-100 dark:bg-primary-500/10' };
      case 'deployment': 
        return { icon: Rocket, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-500/10' };
      case 'security': 
        return { icon: Shield, color: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100 dark:bg-zinc-800' };
      case 'alert': 
        return { icon: AlertTriangle, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-500/10' };
      case 'system': 
        return { icon: Server, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-100 dark:bg-indigo-500/10' };
      default: 
        return { icon: Server, color: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100 dark:bg-zinc-800' };
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/30 flex flex-col h-96 shadow-sm dark:shadow-none transition-all duration-300 ease-snappy">
      <div className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800/50 flex justify-between items-center shrink-0">
        <h3 className="text-base font-medium text-zinc-900 dark:text-white">Live Feed</h3>
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors flex items-center gap-1 group">
          View All
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar relative">
        {activities.length > 0 ? activities.map((activity, idx) => {
          const config = getActivityConfig(activity.type);
          const Icon = config.icon;
          
          return (
            <div key={activity.id} className="flex gap-4 group items-start animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${config.bg} ${config.color} group-hover:scale-110 transition-transform duration-200 ease-snappy`}>
                <Icon size={16} />
              </div>
              <div className="pt-0.5">
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-snug">
                  {activity.message} 
                  {activity.highlight && (
                    <span className={`font-medium ${activity.type === 'deployment' ? 'font-mono text-zinc-500 text-xs' : 'text-zinc-900 dark:text-white'} ml-1`}>
                      {activity.highlight}
                    </span>
                  )}
                  {activity.type === 'order' && ' received.'}
                  {activity.type === 'deployment' && ' successful.'}
                  {activity.type === 'security' && ' updated API keys.'}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-600 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        }) : (
           <div className="flex flex-col items-center justify-center h-full text-zinc-500 text-sm">
             <p>No recent activity.</p>
           </div>
        )}
      </div>
    </div>
  );
};
