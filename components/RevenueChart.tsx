import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xl animate-scale-in origin-bottom z-50">
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-1 font-mono uppercase tracking-wider">{label}</p>
        <p className="text-zinc-900 dark:text-white font-semibold text-xl">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export const RevenueChart: React.FC = () => {
  const { mode, primaryColor } = useTheme();
  const { revenueData } = useData();

  // Map primary color name to hex for recharts
  const getHexColor = () => {
      switch(primaryColor) {
        case 'blue': return '#3b82f6';
        case 'violet': return '#8b5cf6';
        case 'emerald': return '#10b981';
        case 'rose': return '#f43f5e';
        case 'orange': return '#f97316';
        default: return '#3b82f6';
    }
  }
  const color = getHexColor();

  return (
    <div className="lg:col-span-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/30 p-6 flex flex-col h-96 shadow-sm dark:shadow-none transition-all duration-300 ease-snappy hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 group">
      <div className="flex justify-between items-center mb-8">
         <h3 className="text-base font-medium text-zinc-900 dark:text-white">Revenue Trend</h3>
         <div className="flex gap-2">
            <span className="flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-800/50">
               <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
               Live Data
            </span>
         </div>
      </div>
      
      <div className="flex-1 w-full min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={mode === 'dark' ? '#27272a' : '#e4e4e7'} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: mode === 'dark' ? '#71717a' : '#a1a1aa', fontSize: 13, fontFamily: 'monospace' }} 
              dy={15}
              interval="preserveStartEnd"
            />
            <Tooltip 
              cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '4 4' }} 
              content={<CustomTooltip />}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke={color} 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
              animationDuration={1500}
              animationEasing="cubic-bezier(0.16, 1, 0.3, 1)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
