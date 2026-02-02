import React, { useState } from 'react';
import { Filter, ArrowUpDown, MoreHorizontal, CheckCircle, Clock, RefreshCw, ArrowRight, Download, Trash, Eye } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Order } from '../types';

interface OrdersTableProps {
  onShowToast?: (message: string) => void;
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let styles = '';
  let icon = null;

  switch (status) {
    case 'Paid':
      styles = 'bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50';
      icon = <CheckCircle size={12} />;
      break;
    case 'Pending':
      styles = 'bg-amber-100 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50';
      icon = <Clock size={12} />;
      break;
    case 'Processing':
      styles = 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700';
      icon = <RefreshCw size={12} />;
      break;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-sm font-medium ${styles}`}>
      {icon}
      {status}
    </span>
  );
};

export const OrdersTable: React.FC<OrdersTableProps> = ({ onShowToast }) => {
  const { orders } = useData();
  const [sortField, setSortField] = useState<keyof Order | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [showAll, setShowAll] = useState(false);
  const [activeActionId, setActiveActionId] = useState<string | null>(null);

  const handleSort = (field: keyof Order) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    if (!sortField) return 0;
    
    let valA = a[sortField];
    let valB = b[sortField];

    if (sortField === 'amount') {
       // already numbers
    } else {
      valA = String(valA).toLowerCase();
      valB = String(valB).toLowerCase();
    }

    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const displayOrders = showAll ? sortedOrders : sortedOrders.slice(0, 5);
  const pendingCount = orders.filter(o => o.status === 'Pending').length;

  const handleAction = (action: string, id: string) => {
    onShowToast?.(`${action} for order ${id}`);
    setActiveActionId(null);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/30 overflow-visible shadow-sm dark:shadow-none mb-8 transition-all duration-300 ease-snappy">
      <div className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-medium text-zinc-900 dark:text-white">Recent Orders</h3>
          <span className="text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800">{pendingCount} Pending</span>
        </div>
        
        <div className="flex gap-2">
          <button 
            className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            title="Filter (Mock)"
            onClick={() => onShowToast?.('Filter opened')}
          >
            <Filter size={18} />
          </button>
          <button 
             className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
             onClick={() => handleSort('date')}
             title="Sort by Date"
          >
            <ArrowUpDown size={18} />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-left">
          <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 font-medium border-b border-zinc-200 dark:border-zinc-800/50 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors" onClick={() => handleSort('id')}>Order ID</th>
              <th className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors" onClick={() => handleSort('customer')}>Customer</th>
              <th className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors" onClick={() => handleSort('status')}>Status</th>
              <th className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors" onClick={() => handleSort('date')}>Date</th>
              <th className="px-6 py-4 font-medium text-right cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors" onClick={() => handleSort('amount')}>Amount</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/50 text-sm">
            {displayOrders.length > 0 ? displayOrders.map((order) => (
              <tr key={order.id} className="group hover:bg-primary-50 dark:hover:bg-primary-900/5 transition-colors">
                <td className="px-6 py-4 font-mono text-zinc-600 dark:text-zinc-300 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">
                  <span className="cursor-pointer font-medium" onClick={() => onShowToast?.(`Copied ${order.id}`)}>{order.id}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${
                      order.status === 'Paid' ? 'from-indigo-500 to-purple-600' : 
                      order.status === 'Pending' ? 'from-orange-500 to-red-600' : 
                      'from-primary-500 to-cyan-600'
                    }`}></div>
                    <span className="text-zinc-700 dark:text-zinc-200 font-medium group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">{order.customer}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-6 py-4 text-zinc-500">{order.date}</td>
                <td className="px-6 py-4 text-right text-zinc-900 dark:text-zinc-200 font-medium text-base">
                  ${order.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 text-right relative">
                  <button 
                    onClick={() => setActiveActionId(activeActionId === order.id ? null : order.id)}
                    className="text-zinc-400 hover:text-primary-600 dark:text-zinc-600 dark:hover:text-primary-400 opacity-0 group-hover:opacity-100 transition-all p-1"
                  >
                    <MoreHorizontal size={18} />
                  </button>
                  
                  {/* Action Dropdown */}
                  {activeActionId === order.id && (
                    <div className="absolute right-8 top-8 w-32 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-xl z-50 py-1 animate-scale-in origin-top-right">
                       <button onClick={() => handleAction('View Details', order.id)} className="w-full text-left px-3 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2">
                         <Eye size={14} /> View
                       </button>
                       <button onClick={() => handleAction('Download Invoice', order.id)} className="w-full text-left px-3 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2">
                         <Download size={14} /> Invoice
                       </button>
                       <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-1" />
                       <button onClick={() => handleAction('Delete Order', order.id)} className="w-full text-left px-3 py-2 text-xs hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 flex items-center gap-2">
                         <Trash size={14} /> Delete
                       </button>
                    </div>
                  )}
                  {/* Backdrop to close dropdown */}
                  {activeActionId === order.id && (
                    <div className="fixed inset-0 z-40" onClick={() => setActiveActionId(null)} />
                  )}
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                  No orders found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 flex justify-center">
        {sortedOrders.length > 5 && (
            <button 
            onClick={() => setShowAll(!showAll)}
            className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors flex items-center gap-1.5 font-medium group px-4 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/10"
            >
            {showAll ? 'Show Less' : 'Show All Orders'}
            <ArrowRight size={16} className={`group-hover:translate-x-0.5 transition-transform ${showAll ? '-rotate-90' : ''}`} />
            </button>
        )}
      </div>
    </div>
  );
};
