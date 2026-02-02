import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Order, Activity, ChartData, TimeRange } from '../types';
import { RECENT_ORDERS, ACTIVITIES, REVENUE_DATA } from '../constants';

interface DataContextType {
  orders: Order[];
  activities: Activity[];
  revenueData: ChartData[];
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  refreshData: () => void;
  simulateLiveEvent: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(RECENT_ORDERS);
  const [activities, setActivities] = useState<Activity[]>(ACTIVITIES);
  const [revenueData, setRevenueData] = useState<ChartData[]>(REVENUE_DATA);
  const [timeRange, setTimeRange] = useState<TimeRange>('12M');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data fetching based on time range
  useEffect(() => {
    generateChartData(timeRange);
  }, [timeRange]);

  const generateChartData = (range: TimeRange) => {
    let newData: ChartData[] = [];
    const base = range === '12M' ? 5000 : range === '30D' ? 1200 : 4000;
    const variance = range === '12M' ? 4000 : range === '30D' ? 800 : 2000;
    
    const labels = range === '12M' 
      ? ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
      : range === '30D'
      ? Array.from({length: 15}, (_, i) => `${i * 2 + 1}`)
      : ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

    newData = labels.map(name => ({
      name,
      revenue: Math.floor(base + Math.random() * variance)
    }));
    
    setRevenueData(newData);
  };

  const refreshData = () => {
    generateChartData(timeRange);
  };

  const simulateLiveEvent = useCallback(() => {
    const types: Activity['type'][] = ['order', 'deployment', 'system'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let newActivity: Activity;
    
    if (type === 'order') {
       const id = Math.floor(Math.random() * 9000) + 1000;
       newActivity = { 
         id: Date.now(), 
         type: 'order', 
         message: 'New order', 
         highlight: `#${id}`, 
         time: 'Just now',
         timestamp: Date.now()
       };
       
       // Also add a new order
       const newOrder: Order = {
         id: `#ORD-${id}`,
         customer: 'New Customer',
         status: 'Pending',
         date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
         amount: Math.floor(Math.random() * 500) + 50
       };
       setOrders(prev => [newOrder, ...prev]);
    } else if (type === 'deployment') {
       newActivity = { 
         id: Date.now(), 
         type: 'deployment', 
         message: 'Deployment', 
         highlight: `git-${Math.floor(Math.random()*1000)}`, 
         time: 'Just now',
         timestamp: Date.now()
       };
    } else {
       newActivity = { 
         id: Date.now(), 
         type: 'system', 
         message: 'System check complete', 
         time: 'Just now',
         timestamp: Date.now()
       };
    }

    setActivities(prev => [newActivity, ...prev].slice(0, 20)); // Keep last 20
  }, []);

  // Simulate incoming live data every 45 seconds
  useEffect(() => {
    const interval = setInterval(simulateLiveEvent, 45000);
    return () => clearInterval(interval);
  }, [simulateLiveEvent]);

  // Filter based on search query
  const filteredOrders = orders.filter(o => 
    o.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredActivities = activities.filter(a => 
    a.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DataContext.Provider value={{
      orders: filteredOrders,
      activities: filteredActivities,
      revenueData,
      timeRange,
      setTimeRange,
      searchQuery,
      setSearchQuery,
      refreshData,
      simulateLiveEvent
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within a DataProvider");
  return context;
};
