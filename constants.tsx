import { Activity, Order, ChartData, SidebarSection } from './types';
import { 
  Users, 
  Link as LinkIcon, 
  Key, 
  MessageSquare,
  LayoutDashboard,
  ShoppingCart,
  Package,
  ClipboardList
} from 'lucide-react';
import React from 'react';

export const REVENUE_DATA: ChartData[] = [
  { name: 'JAN', revenue: 4000 },
  { name: 'FEB', revenue: 6500 },
  { name: 'MAR', revenue: 5000 },
  { name: 'APR', revenue: 8200 },
  { name: 'MAY', revenue: 5500 },
  { name: 'JUN', revenue: 9000 },
  { name: 'JUL', revenue: 4500 },
  { name: 'AUG', revenue: 7000 },
  { name: 'SEP', revenue: 8500 },
  { name: 'OCT', revenue: 6000 },
  { name: 'NOV', revenue: 7500 },
  { name: 'DEC', revenue: 5000 },
];

export const RECENT_ORDERS: Order[] = [
  { id: '#ORD-001', customer: 'Sarah Jenkins', status: 'Paid', date: 'Oct 24, 2023', amount: 120.50 },
  { id: '#ORD-002', customer: 'Mike Alverez', status: 'Pending', date: 'Oct 24, 2023', amount: 850.00 },
  { id: '#ORD-003', customer: 'Tech Corp Inc.', status: 'Processing', date: 'Oct 23, 2023', amount: 2400.00 },
  { id: '#ORD-004', customer: 'Alex Thompson', status: 'Paid', date: 'Oct 22, 2023', amount: 45.00 },
  { id: '#ORD-005', customer: 'StartUp LLC', status: 'Paid', date: 'Oct 21, 2023', amount: 1200.00 },
  { id: '#ORD-006', customer: 'Jane Doe', status: 'Paid', date: 'Oct 20, 2023', amount: 320.00 },
  { id: '#ORD-007', customer: 'Dev Systems', status: 'Processing', date: 'Oct 19, 2023', amount: 5600.00 },
];

export const ACTIVITIES: Activity[] = [
  { id: 1, type: 'order', message: 'New order', highlight: '#4920', time: '2 mins ago', timestamp: Date.now() - 120000 },
  { id: 2, type: 'deployment', message: 'Deployment', highlight: 'git-39da', time: '14 mins ago', timestamp: Date.now() - 840000 },
  { id: 3, type: 'security', message: 'User', highlight: 'alex_dev', time: '1 hour ago', timestamp: Date.now() - 3600000 },
  { id: 4, type: 'alert', message: 'Storage usage reached 80%', time: '3 hours ago', timestamp: Date.now() - 10800000 },
  { id: 5, type: 'system', message: 'System backup completed', time: '5 hours ago', timestamp: Date.now() - 18000000 },
];

export const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: 'Commerce',
    links: [
      { id: 'overview', label: 'Overview', active: true, badgeColor: 'bg-blue-500', icon: <LayoutDashboard size={16} /> },
      { id: 'orders', label: 'Orders', icon: <ShoppingCart size={16} /> },
      { id: 'products', label: 'Products', icon: <Package size={16} /> },
      { id: 'inventory', label: 'Inventory', icon: <ClipboardList size={16} /> },
    ]
  },
  {
    title: 'Customers',
    links: [
      { id: 'customers', label: 'Segments', icon: <Users size={16} /> },
      { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={16} /> },
    ]
  },
  {
    title: 'Infrastructure',
    links: [
      { id: 'webhooks', label: 'Webhooks', icon: <LinkIcon size={16} />, badge: 'ON', badgeColor: 'text-green-500' },
      { id: 'api', label: 'API Keys', icon: <Key size={16} /> },
    ]
  }
];
