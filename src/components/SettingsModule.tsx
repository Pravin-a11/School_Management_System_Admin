import React, { useState } from 'react';
import { 
  Settings, 
  Bell, 
  Shield, 
  Globe, 
  Database, 
  Palette, 
  Mail, 
  Phone, 
  MapPin,
  Save,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Languages,
  Clock,
  Zap,
  MousePointer2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface SettingsSectionProps {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}

const SettingsSection = ({ title, description, icon: Icon, children }: SettingsSectionProps) => (
  <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6 shadow-xl">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-blue-600/20 rounded-2xl">
        <Icon className="w-6 h-6 text-blue-500" />
      </div>
      <div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

interface SettingsModuleProps {
  theme: 'dark' | 'light' | 'system';
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
}

export default function SettingsModule({ theme: currentTheme, setTheme }: SettingsModuleProps) {
  const [activeSection, setActiveSection] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1500);
  };

  const sections = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: MousePointer2 },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'backup', label: 'Backup & Data', icon: Database },
    { id: 'advanced', label: 'Advanced API', icon: Settings },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-gray-500 mt-1">Configure your school management system preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving ? (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
            />
          ) : <Save className="w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all",
                activeSection === section.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <section.icon className="w-5 h-5" />
              <span className="font-medium">{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-8">
          {activeSection === 'general' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="School Information" 
                description="Basic details about your educational institution."
                icon={Globe}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">School Name</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="text" 
                        defaultValue="EduCommand International School"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">School ID</label>
                    <input 
                      type="text" 
                      defaultValue="EC-2024-001"
                      disabled
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm opacity-50 cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Contact Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="email" 
                        defaultValue="admin@educommand.edu"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="tel" 
                        defaultValue="+1 (555) 123-4567"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-4 h-4 text-gray-500" />
                      <textarea 
                        defaultValue="123 Education Way, Knowledge City, ST 54321"
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'notifications' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Notification Preferences" 
                description="Control how and when you receive system alerts."
                icon={Bell}
              >
                <div className="space-y-4">
                  {[
                    { id: 'email_alerts', label: 'Email Notifications', desc: 'Receive daily summaries and critical alerts via email.' },
                    { id: 'sms_alerts', label: 'SMS Alerts', desc: 'Send urgent emergency notifications to staff via SMS.' },
                    { id: 'app_push', label: 'App Push Notifications', desc: 'Receive real-time updates directly in your browser.' },
                    { id: 'attendance_reports', label: 'Attendance Reports', desc: 'Automatically send monthly attendance reports to parents.' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <p className="font-bold">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'preferences' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Daily Preferences" 
                description="Optimize your day-to-day workflow with these productivity settings."
                icon={MousePointer2}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-blue-600/5 border border-blue-500/20 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-600/20 rounded-xl">
                        <Save className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-bold">Auto-Save Changes</p>
                        <p className="text-xs text-gray-500">Automatically save your work as you type.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">System Language</label>
                      <div className="relative">
                        <Languages className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select 
                          defaultValue="English (US)" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all appearance-none dark:text-white text-slate-900"
                        >
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">English (US)</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">English (UK)</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Spanish</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">French</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Hindi</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Session Timeout</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select 
                          defaultValue="30 Minutes" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all appearance-none dark:text-white text-slate-900"
                        >
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">15 Minutes</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">30 Minutes</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">1 Hour</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">4 Hours</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Never</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Quick Action Shortcuts</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        { label: 'Quick Student Add', icon: Zap },
                        { label: 'Instant Attendance', icon: Zap },
                        { label: 'One-Click Reports', icon: Zap },
                        { label: 'Direct Fee Payment', icon: Zap },
                      ].map((action, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                          <div className="flex items-center gap-3">
                            <action.icon className="w-4 h-4 text-amber-500" />
                            <span className="text-sm">{action.label}</span>
                          </div>
                          <input type="checkbox" defaultChecked={idx < 2} className="w-4 h-4 rounded border-white/10 bg-white/5 text-blue-600 focus:ring-blue-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Security & Access" 
                description="Manage system security and administrator access."
                icon={Shield}
              >
                <div className="space-y-6">
                  <div className="p-6 bg-blue-600/5 border border-blue-500/20 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-600/20 rounded-xl">
                        <Lock className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-bold">Two-Factor Authentication</p>
                        <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-all">
                      Enable 2FA
                    </button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Password Policy</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-xs font-bold mb-1">Minimum Length</p>
                        <select 
                          defaultValue="12 Characters" 
                          className="w-full bg-transparent border-none text-sm focus:outline-none dark:text-white text-slate-900"
                        >
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">8 Characters</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">10 Characters</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">12 Characters</option>
                        </select>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-xs font-bold mb-1">Password Expiry</p>
                        <select 
                          defaultValue="90 Days" 
                          className="w-full bg-transparent border-none text-sm focus:outline-none dark:text-white text-slate-900"
                        >
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">30 Days</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">90 Days</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Never</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button className="text-sm text-red-500 font-bold hover:underline flex items-center gap-2">
                      <Shield className="w-4 h-4" /> Revoke All Active Sessions
                    </button>
                  </div>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'appearance' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Appearance" 
                description="Customize the look and feel of your dashboard."
                icon={Palette}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'dark', label: 'Dark Mode', color: 'bg-[#0a0a0a]' },
                    { id: 'light', label: 'Light Mode', color: 'bg-white' },
                    { id: 'system', label: 'System Default', color: 'bg-gradient-to-r from-[#0a0a0a] to-white' },
                  ].map((themeItem) => (
                    <button 
                      key={themeItem.id}
                      onClick={() => setTheme(themeItem.id as any)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all text-center space-y-3",
                        currentTheme === themeItem.id ? "border-blue-500 bg-blue-500/5 ring-2 ring-blue-500/20" : "border-white/5 bg-white/5 hover:border-white/10"
                      )}
                    >
                      <div className={cn("w-full h-20 rounded-xl border border-white/10", themeItem.color)} />
                      <p className="text-sm font-bold">{themeItem.label}</p>
                    </button>
                  ))}
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'backup' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Backup & Data Management" 
                description="Secure your data and manage database exports."
                icon={Database}
              >
                <div className="space-y-6">
                  <div className="p-6 bg-white/5 border border-white/5 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-blue-500" />
                        <h4 className="font-bold">Automated Backups</h4>
                      </div>
                      <span className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold rounded-full uppercase">Active</span>
                    </div>
                    <p className="text-xs text-gray-500">Your data is automatically backed up every 24 hours to a secure cloud storage.</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-gray-400">Last Backup: <span className="text-white font-bold">Today, 04:00 AM</span></span>
                      <span className="text-gray-400">Storage Used: <span className="text-white font-bold">1.2 GB / 10 GB</span></span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                      <Save className="w-4 h-4" /> Create Manual Backup
                    </button>
                    <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                      <Globe className="w-4 h-4" /> Export Database (JSON)
                    </button>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <button 
                      onClick={() => setShowLogs(!showLogs)}
                      className="text-sm text-blue-500 font-bold hover:underline flex items-center gap-2"
                    >
                      <Database className="w-4 h-4" /> {showLogs ? 'Hide' : 'View'} System Audit Logs
                    </button>
                    {showLogs && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-[10px] space-y-1 max-h-40 overflow-y-auto"
                      >
                        <p className="text-green-500">[2026-04-04 05:20:08] Backup completed successfully.</p>
                        <p className="text-blue-500">[2026-04-04 05:15:22] User kppravin74@gmail.com logged in.</p>
                        <p className="text-amber-500">[2026-04-04 04:55:10] Database optimization triggered.</p>
                        <p className="text-gray-500">[2026-04-04 04:00:00] Scheduled backup started.</p>
                        <p className="text-red-500">[2026-04-03 23:45:12] Failed login attempt from 192.168.1.45.</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeSection === 'advanced' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettingsSection 
                title="Advanced API Settings" 
                description="Configure external integrations and developer options."
                icon={Settings}
              >
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <p className="font-bold">Maintenance Mode</p>
                        <p className="text-xs text-gray-500">Disable public access to the dashboard for maintenance.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">API Access Token</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input 
                          type="password" 
                          defaultValue="sk_test_51Mz9X8L2Wq7Vp0N1"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-sm focus:outline-none focus:border-blue-500 transition-all"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Webhook URL</label>
                        <input 
                          type="url" 
                          placeholder="https://hooks.example.com/..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Environment</label>
                        <select 
                          defaultValue="Production" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all dark:text-white text-slate-900"
                        >
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Development</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Staging</option>
                          <option className="dark:bg-[#1a1a1a] dark:text-white bg-white text-slate-900">Production</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </SettingsSection>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
