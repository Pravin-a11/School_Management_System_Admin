import React, { useState, useRef, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  Bus, 
  CreditCard, 
  MessageSquare, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Zap,
  Bell,
  Send,
  FileText,
  Calendar,
  Activity,
  Shield,
  Eye,
  History,
  Maximize2,
  Cpu,
  Globe,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Bookmark,
  Download,
  Check,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { SchoolStats } from '@/src/types';
import { formatCurrency, cn } from '@/src/lib/utils';

const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981'];

const kpiCards = (stats: SchoolStats | null) => [
  { label: 'Total Students', value: stats?.totalStudents || 1240, icon: Users, color: 'blue', trend: '+2.4%', up: true },
  { label: 'Attendance %', value: `${stats?.attendancePercentage || 94.2}%`, icon: UserCheck, color: 'green', trend: '+0.8%', up: true },
  { label: 'Teachers Present', value: `${stats?.teachersPresent || 82}/${stats?.totalTeachers || 85}`, icon: UserCheck, color: 'purple', trend: '96.4%', up: true },
  { label: 'Active Buses', value: `${stats?.activeBuses || 18}/${stats?.totalBuses || 20}`, icon: Bus, color: 'orange', trend: '90%', up: true },
  { label: 'Energy Usage', value: '42.5 kW', icon: Zap, color: 'emerald', trend: '-2%', up: true },
  { label: 'Campus Security', value: 'Secure', icon: Shield, color: 'blue', trend: '100%', up: true },
  { label: 'Open Complaints', value: stats?.openComplaints || 12, icon: MessageSquare, color: 'amber', trend: '-2', up: false },
  { label: 'Emergency Alerts', value: 0, icon: AlertTriangle, color: 'rose', trend: 'Stable', up: true },
];

const cameras = [
  { id: 1, label: 'Main Entrance', src: 'https://images.unsplash.com/photo-1541829070764-84a7d30dee62?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 2, label: 'Playground North', src: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/movie.mp4' },
  { id: 3, label: 'Corridor A (Science Wing)', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 4, label: 'Library Main', src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/movie.mp4' },
  { id: 5, label: 'Cafeteria', src: 'https://images.unsplash.com/photo-1577896851231-70ef14603e80?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 6, label: 'Parking Lot', src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/movie.mp4' },
  { id: 7, label: 'Admin Block', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 8, label: 'Basketball Court', src: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=300', video: 'https://www.w3schools.com/html/movie.mp4' },
];

export default function Dashboard({ stats }: { stats: SchoolStats | null }) {
  const [activeModal, setActiveModal] = useState<{ title: string; content: React.ReactNode } | null>(null);
  const [selectedCamera, setSelectedCamera] = useState<any>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [isHistoryMode, setIsHistoryMode] = useState(false);
  
  // CCTV Playback States
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(true);

  // Leave Requests State
  const [leaves, setLeaves] = useState([
    { id: 1, name: 'John Doe', role: 'Teacher', reason: 'Medical', date: 'Oct 24', status: 'pending' },
    { id: 2, name: 'Jane Smith', role: 'Staff', reason: 'Personal', date: 'Oct 25', status: 'pending' },
  ]);

  const handleAction = (label: string) => {
    setActiveModal({ title: label, content: null });
  };

  const handleDownloadReport = (report: string) => {
    // Mock download functionality
    const content = `Report: ${report}\nGenerated on: ${new Date().toLocaleString()}\nStatus: Success`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert(`${report} download started!`);
  };

  const handleLeaveAction = (id: number, status: 'approved' | 'rejected') => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const handleAddBookmark = () => {
    if (videoRef.current) {
      const time = videoRef.current.currentTime;
      if (!bookmarks.includes(time)) {
        setBookmarks(prev => [...prev, time].sort((a, b) => a - b));
      }
    }
  };

  const scrubFrame = (direction: number) => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
      videoRef.current.currentTime += direction * (1/30); // Assume 30fps
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  return (
    <div className="space-y-8 pb-12">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards(stats).map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl hover:border-blue-500/30 transition-all group relative overflow-hidden shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className={cn(
                "p-3 rounded-xl",
                card.color === 'blue' && "bg-blue-500/10 text-blue-500",
                card.color === 'green' && "bg-green-500/10 text-green-500",
                card.color === 'purple' && "bg-purple-500/10 text-purple-500",
                card.color === 'orange' && "bg-orange-500/10 text-orange-500",
                card.color === 'emerald' && "bg-emerald-500/10 text-emerald-500",
                card.color === 'red' && "bg-red-500/10 text-red-500",
                card.color === 'amber' && "bg-amber-500/10 text-amber-500",
                card.color === 'rose' && "bg-rose-500/10 text-rose-500",
              )}>
                <card.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                card.up ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
              )}>
                {card.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>
            <div className="mt-4 space-y-1">
              <p className="text-sm text-[var(--color-text-secondary)] font-medium">{card.label}</p>
              <h3 className="text-2xl font-bold tracking-tight">{card.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campus Resource & Energy Optimization Hub */}
        <div className="lg:col-span-2 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Campus Resource & Energy Optimization Hub</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Real-time monitoring of utilities and resource efficiency</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-full flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Optimized
              </div>
              <span className="text-xs font-medium text-blue-500">Last Sync: Just now</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Energy Consumption</p>
                <Zap className="w-4 h-4 text-amber-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold">42.5</span>
                <span className="text-xs text-amber-500 mb-1">kW/h</span>
              </div>
              <div className="w-full bg-[var(--color-bg-tertiary)] h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '65%' }}
                  className="h-full bg-amber-500"
                />
              </div>
              <p className="text-[10px] text-gray-500">12% lower than yesterday</p>
            </div>
            
            <div className="p-4 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Water Usage</p>
                <Globe className="w-4 h-4 text-blue-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold">1,240</span>
                <span className="text-xs text-blue-500 mb-1">L/day</span>
              </div>
              <div className="w-full bg-[var(--color-bg-tertiary)] h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '45%' }}
                  className="h-full bg-blue-500"
                />
              </div>
              <p className="text-[10px] text-gray-500">Within sustainable limits</p>
            </div>

            <div className="p-4 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Smart HVAC Status</p>
                <Cpu className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold">98%</span>
                <span className="text-xs text-emerald-500 mb-1">Efficiency</span>
              </div>
              <div className="w-full bg-[var(--color-bg-tertiary)] h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '98%' }}
                  className="h-full bg-emerald-500"
                />
              </div>
              <p className="text-[10px] text-gray-500">Auto-balancing active</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Resource Utilization by Block</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { block: 'Admin Block', usage: '92%', color: 'blue' },
                { block: 'Science Wing', usage: '78%', color: 'purple' },
                { block: 'Sports Complex', usage: '15%', color: 'orange' },
                { block: 'Primary Wing', usage: '85%', color: 'emerald' }
              ].map((item) => (
                <div key={item.block} className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg">
                  <p className="text-[10px] font-bold text-gray-500 mb-1">{item.block}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{item.usage}</span>
                    <div className={`w-2 h-2 rounded-full bg-${item.color}-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 shadow-sm">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {[
              { label: 'Send Circular', icon: Send, color: 'blue' },
              { label: 'Emergency Alert', icon: Bell, color: 'red' },
              { label: 'Approve Leaves', icon: UserCheck, color: 'green' },
              { label: 'Assign Bus', icon: Bus, color: 'orange' },
              { label: 'Generate Reports', icon: FileText, color: 'purple' },
              { label: 'Schedule Event', icon: Calendar, color: 'amber' },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => handleAction(action.label)}
                className="flex items-center gap-3 p-4 bg-[var(--color-bg-primary)] hover:bg-blue-500/5 border border-[var(--color-border)] hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className={cn(
                  "p-2 rounded-lg group-hover:scale-110 transition-transform",
                  action.color === 'blue' && "bg-blue-500/20 text-blue-500",
                  action.color === 'red' && "bg-red-500/20 text-red-500",
                  action.color === 'green' && "bg-green-500/20 text-green-500",
                  action.color === 'orange' && "bg-orange-500/20 text-orange-500",
                  action.color === 'purple' && "bg-purple-500/20 text-purple-500",
                  action.color === 'amber' && "bg-amber-500/20 text-amber-500",
                )}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">{action.label}</span>
                <ArrowUpRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CCTV & Digital Twin Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CCTV Section */}
        <div className="lg:col-span-2 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600/10 text-blue-500 rounded-lg">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">CCTV Command Center</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">Real-time surveillance & 6-month history</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowHistory(!showHistory)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all",
                  showHistory ? "bg-blue-600 text-white" : "bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                )}
              >
                <History className="w-4 h-4" />
                History
              </button>
              <button 
                onClick={() => setActiveModal({ title: 'CCTV Full View', content: null })}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-lg text-xs font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
                View All
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cameras.map((cam) => (
              <motion.div 
                key={cam.id} 
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedCamera(cam)}
                className="relative aspect-video bg-black rounded-xl overflow-hidden border border-[var(--color-border)] group cursor-pointer"
              >
                <img src={cam.src} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" alt={cam.label} />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-full">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[8px] font-bold text-white uppercase tracking-widest">LIVE</span>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-[10px] font-bold text-white truncate drop-shadow-md">{cam.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {showHistory && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 bg-blue-600/5 border border-blue-500/20 rounded-xl space-y-4"
            >
              <h4 className="text-sm font-bold text-blue-400">Recorded History (Past 6 Months)</h4>
              <div className="grid grid-cols-6 gap-2">
                {['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'].map((month) => (
                  <button 
                    key={month} 
                    onClick={() => {
                      setIsHistoryMode(true);
                      setSelectedCamera(cameras[0]); // Default to first camera for history demo
                      setBookmarks([]);
                      setPlaybackRate(1);
                    }}
                    className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg text-center hover:border-blue-500/50 transition-all"
                  >
                    <p className="text-xs font-bold">{month}</p>
                    <p className="text-[8px] text-[var(--color-text-secondary)]">2.4 TB</p>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-[75%]" />
                </div>
                <span className="text-[10px] font-bold text-gray-500">Storage: 18.2 / 24 TB Used</span>
              </div>
              <div className="p-3 bg-black/20 rounded-lg border border-white/5">
                <p className="text-[10px] text-gray-500 italic text-center">Click a month to browse timeline and download archives.</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Digital Twin Section */}
        <div className="p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600/10 text-purple-500 rounded-lg">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Digital Twin</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Virtual Campus Infrastructure</p>
            </div>
          </div>
          
          <div className="aspect-square bg-[var(--color-bg-primary)] rounded-2xl border border-[var(--color-border)] relative overflow-hidden group perspective-1000">
            {/* Improved 3D Model Visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ 
                  rotateY: [0, 360],
                  rotateX: [15, 25, 15]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative w-64 h-64 preserve-3d"
              >
                {/* 3D Campus Representation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Base Plate */}
                  <div className="w-48 h-48 bg-blue-500/10 border-2 border-blue-500/30 rounded-xl transform rotateX-90 translateZ-[-20px]" />
                  
                  {/* Building Blocks */}
                  <div className="absolute w-12 h-24 bg-purple-600/40 border border-purple-500/50 rounded-lg translate-x-[-40px] translate-y-[-20px] translateZ-[20px] shadow-[0_0_20px_rgba(147,51,234,0.3)]" />
                  <div className="absolute w-20 h-16 bg-blue-600/40 border border-blue-500/50 rounded-lg translate-x-[30px] translate-y-[10px] translateZ-[10px] shadow-[0_0_20px_rgba(37,99,235,0.3)]" />
                  <div className="absolute w-16 h-12 bg-green-600/40 border border-green-500/50 rounded-lg translate-x-[0px] translate-y-[-40px] translateZ-[30px] shadow-[0_0_20px_rgba(22,163,74,0.3)]" />
                  
                  {/* Scanning Ring */}
                  <motion.div 
                    animate={{ translateZ: [-40, 60, -40] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-56 h-56 border-t-2 border-blue-400/40 rounded-full blur-[1px]"
                  />
                </div>
              </motion.div>
            </div>
            <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
              <p className="text-[10px] font-bold text-white uppercase tracking-wider">3D Digital Twin Active</p>
            </div>
            <div className="absolute bottom-4 left-4 right-4 p-3 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-white uppercase">Campus Health</span>
                <span className="text-[10px] font-bold text-green-500">Optimal</span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                <div className="h-1 bg-green-500 rounded-full" />
                <div className="h-1 bg-green-500 rounded-full" />
                <div className="h-1 bg-green-500/30 rounded-full" />
              </div>
            </div>
          </div>

          <button 
            onClick={() => setActiveModal({ title: 'Virtual Campus Monitor', content: null })}
            className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2"
          >
            <Maximize2 className="w-4 h-4" />
            Open Virtual Monitor
          </button>
        </div>
      </div>

      {/* New Feature: Environmental Monitor */}
      <div className="p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600/10 text-emerald-500 rounded-lg">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Environmental Monitor</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Campus air quality & climate status</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Healthy
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Air Quality (AQI)', value: '42', unit: 'Good', color: 'text-emerald-500' },
            { label: 'Temperature', value: '24', unit: '°C', color: 'text-blue-500' },
            { label: 'Humidity', value: '58', unit: '%', color: 'text-blue-400' },
            { label: 'Noise Level', value: '35', unit: 'dB', color: 'text-emerald-400' },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">{item.label}</p>
              <div className="flex items-baseline gap-1">
                <span className={cn("text-2xl font-bold", item.color)}>{item.value}</span>
                <span className="text-xs text-gray-500 font-medium">{item.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-bg-primary)]">
                <h3 className="text-xl font-bold">{activeModal.title}</h3>
                <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
                {activeModal.content ? (
                  activeModal.content
                ) : activeModal.title === 'Send Circular' ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[var(--color-text-secondary)] uppercase">Target Audience</label>
                      <select className="w-full p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl text-sm">
                        <option>All Students & Parents</option>
                        <option>Staff Only</option>
                        <option>Grade 10-12</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[var(--color-text-secondary)] uppercase">Message</label>
                      <textarea className="w-full p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl text-sm h-32" placeholder="Type your circular message here..."></textarea>
                    </div>
                    <button onClick={() => setActiveModal(null)} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20">Broadcast Now</button>
                  </div>
                ) : activeModal.title === 'Emergency Alert' ? (
                  <div className="space-y-6">
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-4">
                      <AlertTriangle className="w-8 h-8 text-red-500" />
                      <div>
                        <p className="text-sm font-bold text-red-500">CRITICAL ACTION</p>
                        <p className="text-xs text-gray-400">This will trigger an immediate broadcast to all devices.</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {['Fire Emergency', 'Medical Emergency', 'Security Lockdown', 'Weather Alert'].map(type => (
                        <button key={type} className="p-4 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-red-500/10 hover:border-red-500/30 transition-all">
                          {type}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setActiveModal(null)} className="w-full py-4 bg-red-600 text-white font-bold rounded-xl">TRIGGER EMERGENCY BROADCAST</button>
                  </div>
                ) : activeModal.title === 'Approve Leaves' ? (
                  <div className="space-y-4">
                    {leaves.filter(l => l.status === 'pending').map(leave => (
                      <div key={leave.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold">{leave.name}</p>
                          <p className="text-xs text-gray-500">{leave.role} • {leave.reason}</p>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleLeaveAction(leave.id, 'approved')}
                            className="px-3 py-1.5 bg-green-500/10 text-green-500 text-[10px] font-bold rounded-lg hover:bg-green-500/20"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleLeaveAction(leave.id, 'rejected')}
                            className="px-3 py-1.5 bg-red-500/10 text-red-500 text-[10px] font-bold rounded-lg hover:bg-red-500/20"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                    {leaves.filter(l => l.status === 'pending').length === 0 && (
                      <div className="p-8 text-center text-gray-500">
                        <Check className="w-12 h-12 mx-auto mb-2 opacity-20" />
                        <p>No pending leave requests.</p>
                      </div>
                    )}
                  </div>
                ) : activeModal.title === 'Assign Bus' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Select Bus</label>
                        <select className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm">
                          <option>Bus B-101</option>
                          <option>Bus B-102</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Select Route</label>
                        <select className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm">
                          <option>Route North-A</option>
                          <option>Route South-B</option>
                        </select>
                      </div>
                    </div>
                    <button onClick={() => setActiveModal(null)} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl">Confirm Assignment</button>
                  </div>
                ) : activeModal.title === 'Generate Reports' ? (
                  <div className="grid grid-cols-2 gap-4">
                    {['Attendance Report', 'Financial Summary', 'Transport Efficiency', 'Staff Performance'].map(report => (
                      <button 
                        key={report} 
                        onClick={() => handleDownloadReport(report)}
                        className="p-6 bg-white/5 border border-white/10 rounded-2xl text-center space-y-3 hover:border-blue-500/50 transition-all group"
                      >
                        <FileText className="w-8 h-8 mx-auto text-blue-500 group-hover:scale-110 transition-transform" />
                        <p className="text-sm font-bold">{report}</p>
                        <p className="text-[10px] text-gray-500">PDF • CSV • Excel</p>
                      </button>
                    ))}
                  </div>
                ) : activeModal.title === 'Schedule Event' ? (
                  <div className="space-y-4">
                    <input type="text" placeholder="Event Title" className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="date" className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm" />
                      <input type="time" className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm" />
                    </div>
                    <button onClick={() => setActiveModal(null)} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl">Add to Calendar</button>
                  </div>
                ) : activeModal.title === 'Virtual Campus Monitor' ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-500 mb-1">HVAC Status</p>
                        <p className="text-lg font-bold text-green-500">Operational</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-500 mb-1">Water Pressure</p>
                        <p className="text-lg font-bold text-blue-500">Normal</p>
                      </div>
                    </div>
                    <div className="aspect-video bg-black rounded-2xl flex items-center justify-center border border-white/10">
                      <p className="text-sm text-gray-500 font-mono">3D RENDER VIEW ACTIVE</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-12 text-center space-y-4">
                    <Activity className="w-16 h-16 mx-auto text-blue-500 animate-pulse" />
                    <p className="text-gray-400">The {activeModal.title} interface is currently being initialized with real-time data.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCamera && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedCamera(null);
                setIsHistoryMode(false);
              }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
              <div className="relative aspect-video">
                <video 
                  ref={videoRef}
                  src={selectedCamera.video} 
                  autoPlay={isPlaying}
                  loop 
                  muted 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <div className={cn("w-3 h-3 rounded-full", isHistoryMode ? "bg-blue-500" : "bg-red-500 animate-pulse")} />
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">
                    {selectedCamera.label} - {isHistoryMode ? 'RECORDED FOOTAGE' : 'LIVE'}
                  </h3>
                </div>
                <button 
                  onClick={() => {
                    setSelectedCamera(null);
                    setIsHistoryMode(false);
                  }}
                  className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Advanced Playback Controls (History Mode) */}
                {isHistoryMode && (
                  <div className="absolute bottom-24 left-6 right-6 flex items-center justify-center gap-4 p-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
                    <button onClick={() => scrubFrame(-1)} className="p-2 text-white hover:bg-white/10 rounded-lg" title="Frame Back">
                      <SkipBack className="w-5 h-5" />
                    </button>
                    <button onClick={() => setIsPlaying(!isPlaying)} className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all">
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </button>
                    <button onClick={() => scrubFrame(1)} className="p-2 text-white hover:bg-white/10 rounded-lg" title="Frame Forward">
                      <SkipForward className="w-5 h-5" />
                    </button>
                    <div className="h-8 w-px bg-white/10 mx-2" />
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">Speed:</span>
                      {[0.25, 0.5, 1, 2].map(rate => (
                        <button 
                          key={rate}
                          onClick={() => setPlaybackRate(rate)}
                          className={cn(
                            "px-2 py-1 rounded text-[10px] font-bold transition-all",
                            playbackRate === rate ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"
                          )}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                    <div className="h-8 w-px bg-white/10 mx-2" />
                    <button 
                      onClick={handleAddBookmark}
                      className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 rounded-lg text-xs font-bold transition-all"
                    >
                      <Bookmark className="w-4 h-4" />
                      Bookmark
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 flex items-center justify-between bg-[var(--color-bg-secondary)] border-t border-white/10">
                <div className="flex gap-6">
                  <div className="text-center">
                    <p className="text-[8px] text-gray-400 uppercase font-bold">Resolution</p>
                    <p className="text-xs text-white font-bold">4K Ultra HD</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] text-gray-400 uppercase font-bold">Bitrate</p>
                    <p className="text-xs text-white font-bold">12.4 Mbps</p>
                  </div>
                  {isHistoryMode && bookmarks.length > 0 && (
                    <div className="flex items-center gap-2">
                      <p className="text-[8px] text-gray-400 uppercase font-bold">Bookmarks:</p>
                      <div className="flex gap-1">
                        {bookmarks.map((time, idx) => (
                          <button 
                            key={idx}
                            onClick={() => {
                              if (videoRef.current) videoRef.current.currentTime = time;
                            }}
                            className="w-5 h-5 bg-amber-500/20 text-amber-500 rounded flex items-center justify-center text-[8px] font-bold hover:bg-amber-500/40"
                          >
                            {idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      alert('Footage captured and saved to secure storage.');
                    }}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Capture
                  </button>
                  {!isHistoryMode && (
                    <button 
                      onClick={() => {
                        alert('PTZ Control activated. Use keyboard arrows to move camera.');
                      }}
                      className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg transition-all"
                    >
                      PTZ Control
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
        {/* CCTV Full View Modal */}
        {activeModal?.title === 'CCTV Full View' && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-6xl bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">CCTV Multi-View Command</h3>
                <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
                {cameras.map(cam => (
                  <div key={cam.id} className="aspect-video bg-black rounded-xl overflow-hidden border border-white/5 relative group">
                    <img src={cam.src} className="w-full h-full object-cover opacity-60" alt={cam.label} />
                    <div className="absolute top-2 left-2 flex items-center gap-1">
                      <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-[6px] font-bold text-white uppercase tracking-widest">LIVE</span>
                    </div>
                    <p className="absolute bottom-2 left-2 text-[8px] font-bold text-white truncate">{cam.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
