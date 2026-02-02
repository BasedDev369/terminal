import React, { useState } from 'react';
import { 
  Store, 
  FileText, 
  Users, 
  Code, 
  Settings, 
  Pin,
  X,
  PlusCircle,
  Star
} from 'lucide-react';
import { SIDEBAR_SECTIONS } from '../constants';
import { ThemeSettings } from './ThemeSettings';
import { ViewState } from '../types';

interface SidebarProps {
  isPinned: boolean;
  togglePin: () => void;
  isOpenMobile: boolean;
  closeMobile: () => void;
  onShowToast: (message: string) => void;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isPinned, 
  togglePin, 
  isOpenMobile, 
  closeMobile, 
  onShowToast,
  currentView,
  onNavigate
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const showSecondary = isPinned || isOpenMobile || isHovering;
  const isFloating = !isPinned && !isOpenMobile;

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId as ViewState);
    if (isOpenMobile) closeMobile();
  };

  return (
    <>
      <ThemeSettings 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
        onShowToast={onShowToast}
      />

      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm transition-opacity duration-300 ease-snappy"
          onClick={closeMobile}
        />
      )}

      <nav 
        className={`
          fixed md:relative inset-y-0 left-0 z-50 flex h-full 
          transform transition-transform
          ${isOpenMobile 
            ? 'translate-x-0 duration-300 ease-snappy' 
            : '-translate-x-full md:translate-x-0 duration-500 ease-anticipate md:duration-300 md:ease-snappy'
          }
        `}
        onMouseEnter={() => !isOpenMobile && setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        
        {/* Tier 1: Icons - Increased Width (w-20) */}
        <div className="w-20 h-full bg-zinc-900 dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center py-6 gap-8 shrink-0 z-20 relative transition-colors duration-300 ease-snappy">
          <div className="hidden md:flex font-bold text-primary-500 tracking-tighter text-xl mb-2 animate-fade-in-up" style={{animationDelay: '0ms'}}>BD.</div>
          
          <TooltipButton 
            icon={<Store size={24} />} 
            label="Store" 
            active={['overview', 'orders', 'products'].includes(currentView)} 
            onClick={() => handleNavClick('overview')}
            delay={100} 
          />
          <TooltipButton 
            icon={<FileText size={24} />} 
            label="Content" 
            active={currentView === 'inventory'}
            onClick={() => handleNavClick('inventory')}
            delay={150} 
          />
          <TooltipButton 
            icon={<Users size={24} />} 
            label="Admin" 
            active={currentView === 'customers'}
            onClick={() => handleNavClick('customers')}
            delay={200} 
          />
          <TooltipButton 
            icon={<Code size={24} />} 
            label="API" 
            active={currentView === 'api'}
            onClick={() => handleNavClick('api')}
            delay={250} 
          />

          <div className="flex-1" />

          <div onClick={() => setShowSettings(true)}>
             <TooltipButton icon={<Settings size={24} />} label="Settings" delay={300} />
          </div>
          
          <button 
            className="md:hidden group flex items-center justify-center w-12 h-12 rounded-xl text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200 ease-snappy"
            onClick={closeMobile}
          >
            <X size={24} />
          </button>
        </div>

        {/* Tier 2: Submenu */}
        <div 
          className={`
            bg-zinc-50 dark:bg-black border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-full transition-all duration-300 ease-snappy
            ${showSecondary ? 'w-72 opacity-100' : 'w-0 opacity-0 overflow-hidden'}
            ${isFloating ? 'absolute left-20 z-10 shadow-2xl' : 'relative'}
          `}
        >
          {/* Header */}
          <div className="h-20 border-b border-zinc-200 dark:border-zinc-800/50 flex items-center justify-between px-6 shrink-0 min-w-[18rem]">
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Store</span>
              <span className="text-xs bg-zinc-200 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded-md font-medium">v2.4</span>
            </div>
            <button onClick={togglePin} className="text-zinc-300 hover:text-zinc-500 dark:text-zinc-800 dark:hover:text-zinc-600 transition-colors duration-200 hidden md:block">
              <Pin 
                size={18} 
                className={`transform transition-transform duration-300 ease-snappy ${isPinned ? 'rotate-45 text-zinc-400 dark:text-zinc-600' : ''}`} 
              />
            </button>
          </div>

          {/* Links Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-7 min-w-[18rem]">
            {SIDEBAR_SECTIONS.map((section, idx) => (
              <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${(idx + 1) * 100}ms` }}>
                <div className="px-3 mb-3 text-xs font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-wider">
                  {section.title}
                </div>
                <ul className="space-y-1">
                  {section.links.map((link, lIdx) => {
                    const isActive = currentView === link.id;
                    return (
                      <li key={lIdx}>
                        <a 
                          href="#" 
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(link.id);
                          }}
                          className={`
                            flex items-center justify-between px-3 py-3 text-[15px] rounded-lg transition-all duration-200 ease-snappy group relative overflow-hidden
                            ${isActive 
                              ? 'bg-primary-500/10 text-primary-700 dark:text-primary-400 font-medium' 
                              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/50 hover:text-zinc-900 dark:hover:text-zinc-100 hover:translate-x-1'
                            }
                          `}
                        >
                          {/* Active Decoration Line */}
                          {isActive && (
                            <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-primary-500 rounded-r-full animate-scale-in origin-left" />
                          )}

                          <div className="flex items-center gap-3 relative z-10 pl-1">
                            {link.icon ? (
                              <div className={`transition-transform duration-200 ${isActive ? 'scale-110 text-primary-500' : ''}`}>
                                {link.icon}
                              </div>
                            ) : (
                              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-primary-500 shadow-[0_0_8px_rgba(var(--color-primary-500)/0.5)]' : 'border border-zinc-400 dark:border-zinc-600'}`}></span>
                            )}
                            {link.label}
                          </div>
                          <div className="relative z-10 flex items-center">
                            {link.badge && (
                              <span className={`text-xs border px-1.5 py-0.5 rounded-md bg-opacity-20 font-medium ${link.badge === 'ON' ? 'border-green-600 text-green-600 dark:border-green-900 dark:text-green-500 bg-green-100 dark:bg-green-900' : ''}`}>
                                {link.badge}
                              </span>
                            )}
                            {!link.badge && !isActive && (
                              <PlusCircle size={16} className="opacity-0 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-200 text-zinc-400 dark:text-zinc-600" />
                            )}
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Footer / Upgrade Plan */}
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800/50 min-w-[18rem] animate-fade-in-up" style={{ animationDelay: '400ms' }}>
             <div className="p-5 rounded-2xl bg-gradient-to-b from-zinc-100 to-white dark:from-zinc-900 dark:to-zinc-950 border border-zinc-200 dark:border-zinc-800 relative group overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl -translate-y-16 translate-x-10 pointer-events-none group-hover:bg-primary-500/20 transition-all duration-200 ease-snappy"></div>

                <button className="absolute top-4 right-4 text-zinc-400 dark:text-zinc-600 hover:text-zinc-800 dark:hover:text-zinc-400 z-10 transition-colors duration-200">
                    <X size={16} />
                </button>
                <div className="mb-3 relative z-10 group-hover:scale-110 transition-transform duration-200 ease-snappy origin-left">
                  <Star size={24} className="text-primary-500 fill-primary-500 drop-shadow-sm" />
                </div>
                <h4 className="text-zinc-900 dark:text-zinc-200 text-base font-semibold mb-1 relative z-10">Upgrade Plan</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-4 leading-relaxed relative z-10">Unlock multi-tenant features and advanced analytics.</p>
                <button 
                  onClick={() => onShowToast("Upgrade functionality coming soon!")}
                  className="w-full py-2.5 text-sm text-white bg-gradient-to-r from-zinc-800 to-black dark:from-primary-600 dark:to-primary-500 hover:shadow-lg hover:shadow-primary-500/20 font-medium rounded-xl transition-all duration-200 ease-snappy relative z-10 border border-transparent dark:border-primary-400/20 transform active:scale-95"
                >
                  View Plans
                </button>
              </div>
          </div>

        </div>
      </nav>
    </>
  );
};

interface TooltipButtonProps { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  delay?: number;
  onClick?: () => void;
}

const TooltipButton: React.FC<TooltipButtonProps> = ({ icon, label, active, delay = 0, onClick }) => (
  <button 
    onClick={onClick}
    className={`
      group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ease-snappy animate-fade-in-up
      ${active 
        ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25 border border-primary-400/20 scale-100' 
        : 'text-zinc-500 dark:text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 active:scale-95'
      }
    `}
    style={{ animationDelay: `${delay}ms` }}
  >
    {icon}
    <div className="absolute left-16 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs px-2.5 py-1.5 rounded-lg opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap border border-zinc-200 dark:border-zinc-700 z-50 shadow-xl font-medium">
      {label}
    </div>
  </button>
);