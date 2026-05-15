import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Bus, 
  CreditCard, 
  MessageSquare, 
  Bell, 
  FileText, 
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  ShieldAlert,
  Bot,
  Sun,
  Moon,
  User as UserIcon,
  Box,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { auth, db } from '@/src/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { doc, onSnapshot, collection, query, orderBy, limit } from 'firebase/firestore';
import { SchoolStats } from '@/src/types';

// Components
import Dashboard from './components/Dashboard';
import AttendanceModule from './components/AttendanceModule';
import TeacherModule from './components/TeacherModule';
import TransportModule from './components/TransportModule';
import FeesModule from './components/FeesModule';
import CommunicationModule from './components/CommunicationModule';
import ReportsModule from './components/ReportsModule';
import AIAssistant from './components/AIAssistant';
import AlertSystem from './components/AlertSystem';
import SettingsModule from './components/SettingsModule';
import AdminProfile from './components/AdminProfile';
import DigitalTwin from './components/DigitalTwin';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'digital-twin', label: 'Digital Twin', icon: Box },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'teachers', label: 'Teachers', icon: UserCheck },
  { id: 'transport', label: 'Transport', icon: Bus },
  { id: 'fees', label: 'Fees', icon: CreditCard },
  { id: 'communication', label: 'Communication', icon: MessageSquare },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'profile', label: 'Profile', icon: UserIcon },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [stats, setStats] = useState<SchoolStats | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const applyTheme = (currentTheme: 'dark' | 'light' | 'system') => {
      let effectiveTheme: 'dark' | 'light' = 'dark';
      
      if (currentTheme === 'system') {
        effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      } else {
        effectiveTheme = currentTheme;
      }

      document.documentElement.classList.toggle('light', effectiveTheme === 'light');
      return effectiveTheme;
    };

    const effective = applyTheme(theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(db, 'stats', 'current'), (doc) => {
      if (doc.exists()) {
        setStats(doc.data() as SchoolStats);
      }
    });

    // Mock notifications
    setNotifications([
      { id: 1, title: 'New Circular', message: 'Annual Sports Meet schedule released.', time: '5m ago', type: 'info' },
      { id: 2, title: 'Emergency Alert', message: 'Bus B-105 delayed due to heavy rain.', time: '12m ago', type: 'warning' },
      { id: 3, title: 'Fee Reminder', message: 'Quarterly fees due for Grade 10.', time: '1h ago', type: 'urgent' },
    ]);

    return () => unsub();
  }, [user]);

  const toggleTheme = () => {
    const themes: ('dark' | 'light' | 'system')[] = ['dark', 'light', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a] text-white">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 bg-[#141414] border border-white/10 rounded-2xl text-center space-y-6 shadow-2xl"
        >
          <div className="w-20 h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
            <ShieldAlert className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">EduCommand</h1>
          <p className="text-gray-400">Secure School Command Center. Please sign in to access the administrator dashboard.</p>
          <button 
            onClick={handleLogin}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
            Sign in with Google
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn("flex h-screen overflow-hidden font-sans bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] transition-colors duration-300")}>
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className={cn(
          "relative h-full border-r flex flex-col z-50 transition-colors duration-300 bg-[var(--color-bg-secondary)] border-[var(--color-border)]",
        )}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">EduCommand</span>
            </motion.div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              theme === 'dark' ? "hover:bg-white/5" : "hover:bg-slate-100"
            )}
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 mx-auto" />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative",
                activeTab === item.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", activeTab === item.id ? "text-white" : "group-hover:text-[var(--color-accent)]")} />
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-medium"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[var(--color-border)] space-y-4">
          <button 
            onClick={() => setActiveTab('profile')}
            className={cn(
              "w-full flex items-center gap-3 p-2 rounded-xl transition-all hover:bg-[var(--color-bg-tertiary)] text-left",
              activeTab === 'profile' && "bg-blue-600/10 border border-blue-500/20",
              !isSidebarOpen && "justify-center"
            )}
          >
            <img src={user.photoURL || ''} className="w-10 h-10 rounded-full border border-[var(--color-border)]" alt="User" />
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate text-[var(--color-text-primary)]">{user.displayName}</p>
                <p className="text-xs text-[var(--color-text-muted)] truncate">Administrator</p>
              </div>
            )}
          </button>
          <button 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className={cn(
          "h-20 border-b flex items-center justify-between px-8 backdrop-blur-xl z-40 transition-colors duration-300 bg-[var(--color-bg-primary)]/80 border-[var(--color-border)]",
        )}>
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold tracking-tight">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
            <div className="h-4 w-px bg-slate-300/30" />
            <span className="text-sm text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-all bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] hover:bg-[var(--color-border-strong)]"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
            </button>
            <div className="h-8 w-px bg-slate-300/30" />
            <AlertSystem notifications={notifications} theme={theme} />
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {activeTab === 'dashboard' && <Dashboard stats={stats} />}
              {activeTab === 'digital-twin' && <DigitalTwin />}
              {activeTab === 'students' && <AttendanceModule />}
              {activeTab === 'teachers' && <TeacherModule />}
              {activeTab === 'transport' && <TransportModule />}
              {activeTab === 'fees' && <FeesModule />}
              {activeTab === 'communication' && <CommunicationModule />}
              {activeTab === 'reports' && <ReportsModule />}
              {activeTab === 'ai-assistant' && <AIAssistant />}
              {activeTab === 'settings' && <SettingsModule theme={theme} setTheme={setTheme} />}
              {activeTab === 'profile' && <AdminProfile user={user} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
