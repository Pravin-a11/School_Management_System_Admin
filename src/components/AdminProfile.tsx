import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Calendar, 
  Clock, 
  Award, 
  Activity, 
  Lock, 
  Edit3, 
  Camera,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  MapPin,
  Briefcase,
  Save,
  X,
  Smartphone,
  Globe,
  Key,
  LogOut,
  ChevronRight,
  ShieldCheck,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { User as FirebaseUser } from 'firebase/auth';

interface AdminProfileProps {
  user: FirebaseUser;
}

export default function AdminProfile({ user }: AdminProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const [profileData, setProfileData] = useState({
    displayName: user.displayName || "Administrator",
    phone: "+1 (555) 987-6543",
    address: "789 Admin Blvd, Knowledge City",
    department: "Executive Management",
    role: "Super Administrator",
    employeeId: "ADM-2024-001",
    joinDate: "January 15, 2022",
  });

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    setIsEditing(false);
    showToast('Profile updated successfully!', 'success');
  };

  const adminData = {
    lastLogin: "Today, 08:15 AM",
    permissions: ["Full Access", "User Management", "Financial Control", "System Configuration"],
    stats: [
      { label: "Decisions Made", value: "1,240", icon: Activity, color: "text-blue-500" },
      { label: "Reports Generated", value: "450", icon: TrendingUp, color: "text-green-500" },
      { label: "System Uptime", value: "99.9%", icon: Clock, color: "text-purple-500" },
    ],
    recentActivity: [
      { id: 1, action: "Approved monthly budget", time: "2 hours ago", type: "financial" },
      { id: 2, action: "Updated security protocols", time: "5 hours ago", type: "security" },
      { id: 3, action: "New teacher onboarding", time: "Yesterday", type: "staff" },
      { id: 4, action: "System backup completed", time: "Yesterday", type: "system" },
    ],
    loginHistory: [
      { id: 1, device: "MacBook Pro - Chrome", location: "New York, USA", time: "Today, 08:15 AM", ip: "192.168.1.1", status: "Success" },
      { id: 2, device: "iPhone 15 Pro - App", location: "New York, USA", time: "Yesterday, 10:30 PM", ip: "192.168.1.5", status: "Success" },
      { id: 3, device: "Windows PC - Edge", location: "London, UK", time: "Apr 02, 2026, 02:45 PM", ip: "103.45.21.9", status: "Failed (Wrong Password)" },
      { id: 4, device: "iPad Air - Safari", location: "New York, USA", time: "Apr 01, 2026, 09:12 AM", ip: "192.168.1.8", status: "Success" },
    ]
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header / Profile Card */}
      <div className="relative h-48 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }} />
        <div className="absolute -bottom-16 left-12 flex items-end gap-6">
          <div className="relative group">
            <img 
              src={user.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'} 
              className="w-32 h-32 rounded-3xl border-4 border-[#0a0a0a] shadow-2xl object-cover" 
              alt="Admin" 
            />
            <button className="absolute bottom-2 right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="pb-4">
            <h1 className="text-3xl font-bold text-white tracking-tight">{profileData.displayName}</h1>
            <p className="text-blue-100 font-medium flex items-center gap-2">
              <Shield className="w-4 h-4" /> {profileData.role}
            </p>
          </div>
        </div>
        <div className="absolute bottom-4 right-8 flex gap-3">
          {isEditing ? (
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-green-600 border border-green-500/50 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-all flex items-center gap-2 shadow-lg shadow-green-600/20"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          ) : null}
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={cn(
              "px-6 py-2 backdrop-blur-md border text-sm font-bold rounded-xl transition-all flex items-center gap-2",
              isEditing 
                ? "bg-white/10 border-white/20 text-white hover:bg-white/20" 
                : "bg-blue-600 border-blue-500 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20"
            )}
          >
            {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className={cn(
              "fixed bottom-8 left-1/2 z-50 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border backdrop-blur-xl",
              toast.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-blue-500/10 border-blue-500/20 text-blue-500"
            )}
          >
            {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span className="font-bold text-sm">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-20">
        {/* Left Column: Personal Info */}
        <div className="space-y-6">
          <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6">
            <h3 className="text-lg font-bold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" /> Personal Details
              </div>
              {isEditing && <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Editing Mode</span>}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <User className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Full Name</p>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={profileData.displayName}
                      onChange={(e) => setProfileData({...profileData, displayName: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1 mt-1 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm font-bold">{profileData.displayName}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Email Address</p>
                  <p className="text-sm font-bold">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <Phone className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Phone Number</p>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1 mt-1 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm font-bold">{profileData.phone}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Office Address</p>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1 mt-1 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm font-bold">{profileData.address}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <Briefcase className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Employee ID</p>
                  <p className="text-sm font-bold">{profileData.employeeId}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" /> Permissions
            </h3>
            <div className="flex flex-wrap gap-2">
              {adminData.permissions.map((perm, i) => (
                <span key={i} className="px-3 py-1.5 bg-blue-600/10 text-blue-500 text-xs font-bold rounded-lg border border-blue-500/20">
                  {perm}
                </span>
              ))}
            </div>
          </div>

          {/* New Feature: Security Settings */}
          <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" /> Security Settings
            </h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <Key className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium">Change Password</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-white transition-all" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium">Two-Factor Auth</span>
                </div>
                <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded uppercase">Enabled</span>
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium">Linked Accounts</span>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-[#141414] flex items-center justify-center text-[10px] font-bold">G</div>
                  <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#141414] flex items-center justify-center text-[10px] font-bold">M</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Middle Column: Stats & Activity */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {adminData.stats.map((stat, i) => (
              <div key={i} className="p-6 bg-[#141414] border border-white/5 rounded-3xl space-y-3">
                <div className={cn("p-3 bg-white/5 rounded-2xl w-fit", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-500" /> Recent Activity
              </h3>
              <button className="text-xs text-blue-500 font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {adminData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-blue-500/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      activity.type === 'financial' ? "bg-green-500/10 text-green-500" :
                      activity.type === 'security' ? "bg-red-500/10 text-red-500" :
                      activity.type === 'staff' ? "bg-blue-500/10 text-blue-500" : "bg-purple-500/10 text-purple-500"
                    )}>
                      {activity.type === 'financial' ? <Activity className="w-5 h-5" /> :
                       activity.type === 'security' ? <Lock className="w-5 h-5" /> :
                       activity.type === 'staff' ? <User className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              ))}
            </div>
          </div>

          {/* New Feature: Login History */}
          <div className="p-8 bg-[#141414] border border-white/5 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <History className="w-5 h-5 text-blue-500" /> Login History
              </h3>
              <button className="text-xs text-gray-500 hover:text-white transition-colors">Clear History</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <th className="pb-4 font-bold">Device / Browser</th>
                    <th className="pb-4 font-bold">Location</th>
                    <th className="pb-4 font-bold">Time</th>
                    <th className="pb-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {adminData.loginHistory.map((login) => (
                    <tr key={login.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/5 rounded-lg">
                            {login.device.includes('iPhone') ? <Smartphone className="w-3 h-3 text-gray-400" /> : <Globe className="w-3 h-3 text-gray-400" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold">{login.device}</p>
                            <p className="text-[10px] text-gray-500 font-mono">{login.ip}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-xs text-gray-400">{login.location}</td>
                      <td className="py-4 text-xs text-gray-400">{login.time}</td>
                      <td className="py-4">
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                          login.status === 'Success' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                        )}>
                          {login.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Account Security */}
          <div className="p-8 bg-blue-600/5 border border-blue-500/20 rounded-3xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600/20 rounded-2xl">
                <Lock className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h4 className="font-bold">Security Status</h4>
                <p className="text-xs text-gray-500">Your account is protected with 2FA and strong encryption.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-500 text-xs font-bold rounded-xl border border-green-500/20">
              <CheckCircle2 className="w-4 h-4" /> Secure
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
