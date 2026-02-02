import React from 'react';

export interface Order {
  id: string;
  customer: string;
  status: 'Paid' | 'Pending' | 'Processing';
  date: string;
  amount: number;
}

export interface Activity {
  id: number;
  type: 'order' | 'deployment' | 'security' | 'alert' | 'system';
  message: string;
  highlight?: string;
  time: string;
  timestamp: number; // Added for sorting
}

export interface ChartData {
  name: string;
  revenue: number;
}

export interface SidebarLink {
  id: string; // Added ID for navigation
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string;
  badgeColor?: string;
}

export interface SidebarSection {
  title: string;
  links: SidebarLink[];
}

export type TimeRange = '12M' | '30D' | '7D';
export type ViewState = 'overview' | 'orders' | 'products' | 'inventory' | 'customers' | 'settings' | 'api';
