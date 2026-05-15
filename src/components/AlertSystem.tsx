import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  X,
  ChevronRight,
  Zap,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { collection, onSnapshot, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from '@/src/firebase';
import { Alert } from '@/src/types';

export default function AlertSystem({ notifications: initialNotifications, theme }: { notifications: any[], theme: string }) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [readNotifications, setReadNotifications] = useState<Set<string>>(new Set());
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'alerts'),
      where('active', '==', true),
      orderBy('createdAt', 'desc'),
      limit(5)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const newAlerts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Alert));
      if (newAlerts.length > 0) setAlerts(newAlerts);
    }, (error) => {
      console.warn('Alerts fetch error (likely empty collection):', error);
    });

    return () => unsub();
  }, []);

  const displayAlerts = alerts.length > 0 ? alerts : [
    { id: '1', type: 'Transport', message: 'Bus B-105 reported 15m delay due to traffic.', severity: 'warning', active: true, createdAt: new Date().toISOString() },
    { id: '2', type: 'Attendance', message: 'Class 8B attendance dropped significantly today.', severity: 'critical', active: true, createdAt: new Date().toISOString() },
  ];

  const allNotifications = [...displayAlerts, ...initialNotifications].filter(n => !readNotifications.has(n.id?.toString() || n.message));

  const handleMarkAllRead = () => {
    const allIds = allNotifications.map(n => n.id?.toString() || n.message);
    setReadNotifications(prev => new Set([...prev, ...allIds]));
  };

  const handleClearAll = () => {
    setReadNotifications(prev => {
      const next = new Set(prev);
      allNotifications.forEach(n => next.add(n.id?.toString() || n.message));
      return next;
    });
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 rounded-xl transition-all group bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-strong)]"
      >
        <Bell className={cn("w-5 h-5", allNotifications.length > 0 ? "text-blue-500" : "text-gray-500")} />
        {allNotifications.length > 0 && (
          <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-4 w-96 border rounded-2xl shadow-2xl z-[60] overflow-hidden bg-[var(--color-bg-secondary)] border-[var(--color-border)]"
            >
              <div className="p-4 border-b flex items-center justify-between bg-[var(--color-bg-tertiary)] border-[var(--color-border)]">
                <h4 className="font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  Notification Center
                </h4>
                <span className="text-[10px] font-bold bg-blue-500/10 text-blue-500 px-2 py-1 rounded">{allNotifications.length} New</span>
              </div>
              
              <div className="max-h-[450px] overflow-y-auto custom-scrollbar">
                {allNotifications.length === 0 ? (
                  <div className="p-12 text-center space-y-2">
                    <Bell className="w-12 h-12 mx-auto text-gray-300 opacity-20" />
                    <p className="text-sm text-gray-500 font-medium">No new notifications</p>
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--color-border)]">
                    {allNotifications.map((item, idx) => (
                      <div 
                        key={`${item.type || 'alert'}-${item.id || idx}`} 
                        onClick={() => setSelectedNotification(item)}
                        className="p-4 hover:bg-blue-500/[0.02] transition-colors cursor-pointer group"
                      >
                        <div className="flex gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                            item.severity === 'critical' || item.type === 'urgent' ? "bg-red-500/10 text-red-500" : 
                            item.severity === 'warning' ? "bg-amber-500/10 text-amber-500" : "bg-blue-500/10 text-blue-500"
                          )}>
                            {item.severity === 'critical' ? <AlertTriangle className="w-5 h-5" /> : 
                             item.type === 'info' ? <Info className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{item.type || item.source || 'System'}</span>
                              <span className="text-[10px] text-gray-400">{item.time || 'Just now'}</span>
                            </div>
                            <p className="text-sm font-bold leading-snug mb-1 text-[var(--color-text-primary)]">{item.title || item.message.split('.')[0]}</p>
                            <p className="text-xs text-gray-500 line-clamp-2">{item.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-3 border-t bg-[var(--color-bg-tertiary)] border-[var(--color-border)] flex gap-2">
                <button 
                  onClick={handleMarkAllRead}
                  className="flex-1 py-2 text-xs font-bold text-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2"
                >
                  Mark all read
                  <CheckCircle2 className="w-3 h-3" />
                </button>
                <button 
                  onClick={handleClearAll}
                  className="flex-1 py-2 text-xs font-bold text-gray-500 hover:text-red-400 transition-colors flex items-center justify-center gap-2"
                >
                  Clear all
                  <X className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notification Detail Modal */}
      <AnimatePresence>
        {selectedNotification && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNotification(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md border rounded-3xl shadow-2xl overflow-hidden bg-[var(--color-bg-secondary)] border-[var(--color-border)]"
            >
              <div className="p-6 border-b border-[var(--color-border)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    selectedNotification.severity === 'critical' ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
                  )}>
                    <Bell className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">Notification Details</h3>
                </div>
                <button onClick={() => setSelectedNotification(null)} className="p-2 hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500 bg-blue-500/10 px-2 py-1 rounded">
                    {selectedNotification.type || 'System'}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {selectedNotification.time || 'Just now'}
                  </span>
                </div>
                <h4 className="text-xl font-bold">{selectedNotification.title || selectedNotification.message.split('.')[0]}</h4>
                <p className="text-gray-400 leading-relaxed">{selectedNotification.message}</p>
                
                <div className="pt-6 flex gap-3">
                  <button 
                    onClick={() => {
                      setReadNotifications(prev => new Set([...prev, selectedNotification.id?.toString() || selectedNotification.message]));
                      setSelectedNotification(null);
                    }}
                    className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    Dismiss
                  </button>
                  <button 
                    onClick={() => setSelectedNotification(null)}
                    className="flex-1 py-3 bg-white/5 border border-white/10 text-gray-400 font-bold rounded-xl"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
