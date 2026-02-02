import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { DashboardHeader } from './components/DashboardHeader';
import { StatsCard } from './components/StatsCard';
import { RevenueChart } from './components/RevenueChart';
import { ActivityFeed } from './components/ActivityFeed';
import { OrdersTable } from './components/OrdersTable';
import { Wallet, Users, Server, Activity, Download } from 'lucide-react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { DataProvider, useData } from './contexts/DataContext';
import { ViewState } from './types';

// Separate component to use hooks inside providers
function DashboardContent() {
  const [isPinned, setIsPinned] = useState(() => {
    if (typeof window !== 'undefined') {
       const saved = localStorage.getItem('baseddev_sidebar_pinned');
       return saved !== 'false';
    }
    return true;
  });
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{message: string, visible: boolean}>({message: '', visible: false});
  const [currentView, setCurrentView] = useState<ViewState>('overview');
  
  const { contentWidth } = useTheme();
  const { timeRange, setTimeRange, simulateLiveEvent } = useData();

  useEffect(() => {
    localStorage.setItem('baseddev_sidebar_pinned', String(isPinned));
  }, [isPinned]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const togglePin = () => {
    setIsPinned(!isPinned);
  };

  const showToast = (message: string) => {
    setToast({message, visible: true});
    setTimeout(() => setToast(prev => ({...prev, visible: false})), 3000);
  };

  const handleExport = () => {
    showToast("Downloading report...");
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = 'data:text/plain;charset=utf-8,Mock%20Data%20Report';
        link.download = `report-${timeRange}-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }, 800);
  };

  const maxWidthClass = {
    narrow: 'max-w-6xl',
    normal: 'max-w-[1280px]', 
    full: 'max-w-full'
  }[contentWidth];

  const renderViewContent = () => {
    if (currentView === 'overview') {
      return (
        <div className="space-y-8 animate-fade-in-up" key="overview">
             {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ animationDelay: '100ms' }}>
              <StatsCard 
                label="Total Revenue" 
                value={timeRange === '12M' ? "$45,231.89" : timeRange === '30D' ? "$12,450.20" : "$3,200.00"}
                change={timeRange === '12M' ? "+20.1%" : timeRange === '30D' ? "+5.4%" : "-1.2%"} 
                isPositive={timeRange !== '7D'} 
                icon={Wallet} 
              />
              <StatsCard 
                label="Subscriptions" 
                value={timeRange === '12M' ? "+2350" : "+120"} 
                change="+180.1%" 
                isPositive={true} 
                icon={Users} 
              />
              <StatsCard 
                label="API Requests" 
                value="1.2M" 
                change="Latency 45ms" 
                isPositive={false}
                icon={Server} 
                subtext={<span className="text-zinc-500 text-sm ml-1"></span>}
              />
              <StatsCard 
                label="Active Now" 
                value="573" 
                change="" 
                isPositive={true}
                icon={Activity} 
                active={true}
              />
            </div>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ animationDelay: '200ms' }}>
              <RevenueChart />
              <ActivityFeed />
            </div>

            {/* Data Table */}
            <div style={{ animationDelay: '300ms' }}>
              <OrdersTable onShowToast={showToast} />
            </div>
        </div>
      );
    }

    // Placeholder views for other tabs
    return (
      <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 animate-fade-in-up">
        <h2 className="text-xl font-medium text-zinc-900 dark:text-white mb-2 capitalize">{currentView}</h2>
        <p>This view is currently under development.</p>
        <button 
          onClick={() => setCurrentView('overview')}
          className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Back to Overview
        </button>
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row h-full transition-colors duration-300 ease-snappy">
      
      {/* Toast Notification */}
      {toast.visible && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300 ease-snappy">
          <div className="bg-zinc-900/90 dark:bg-white/90 backdrop-blur-md text-white dark:text-zinc-900 px-4 py-2.5 rounded-full text-sm font-medium shadow-2xl flex items-center gap-2 border border-white/10 dark:border-black/5">
            {toast.message}
          </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <Sidebar 
        isPinned={isPinned} 
        togglePin={togglePin} 
        isOpenMobile={isMobileMenuOpen}
        closeMobile={() => setIsMobileMenuOpen(false)}
        onShowToast={showToast}
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden transition-colors duration-300 ease-snappy">
        
        {/* Mobile Header (Only visible on < md) */}
        <MobileHeader onOpenMenu={() => setIsMobileMenuOpen(true)} />
        
        {/* Desktop/Tablet Header */}
        <DashboardHeader currentView={currentView} />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className={`${maxWidthClass} mx-auto space-y-8 transition-all duration-300 ease-snappy`}>
            
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
              <div>
                <h1 className="text-3xl font-medium text-zinc-900 dark:text-white tracking-tight">Dashboard</h1>
                <p className="text-base text-zinc-500 mt-1">Real-time overview of your store performance.</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex bg-zinc-100 dark:bg-zinc-900 rounded-xl p-1 border border-zinc-200 dark:border-zinc-800 items-center">
                  {(['12M', '30D', '7D'] as const).map((range) => (
                    <button 
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-5 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ease-snappy
                        ${timeRange === range 
                          ? 'bg-primary-600 text-white shadow-sm scale-100' 
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                        }
                      `}
                    >
                      {range}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={handleExport}
                  className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 ease-snappy shadow-md shadow-primary-500/20 active:scale-95"
                >
                  <Download size={18} />
                  Export
                </button>
              </div>
            </div>

            {renderViewContent()}

            {/* Footer */}
            <footer className="mt-12 mb-4 text-center animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <p className="text-sm text-zinc-500 font-mono">
                BasedDev v1.0.4 • 
                <span className="hover:text-zinc-800 dark:hover:text-zinc-300 cursor-pointer mx-1.5 transition-colors">Status</span> • 
                <span className="hover:text-zinc-800 dark:hover:text-zinc-300 cursor-pointer mx-1.5 transition-colors">Docs</span>
              </p>
            </footer>

          </div>
        </div>

      </main>

      {/* FAB for Mobile (Simulate Add Order) */}
      <button 
        onClick={() => {
            simulateLiveEvent();
            showToast("New order simulated!");
        }}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary-500 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center z-30 hover:scale-110 active:scale-95 transition-transform duration-200 ease-snappy border border-white/10"
      >
        <PlusIcon />
      </button>
    </div>
  );
}

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <DashboardContent />
      </DataProvider>
    </ThemeProvider>
  );
}
