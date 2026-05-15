import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Bell, 
  FileText, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  Plus,
  Eye,
  Frown,
  Meh,
  Smile,
  ShieldAlert,
  TrendingDown,
  UserX,
  Calendar,
  Users,
  Video,
  MapPin,
  Paperclip,
  Image as ImageIcon,
  Smile as SmileIcon,
  Trash2,
  Edit3,
  CheckCircle,
  Info,
  History,
  Layout,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const complaints = [
  { id: 'C-201', source: 'Parent', parentName: 'John Doe', category: 'Transport', priority: 'high', status: 'open', description: 'Bus B-105 is consistently 10 minutes late at the downtown stop.', time: '2h ago', sentiment: 'angry', frequency: 3, details: 'The bus driver seems to be taking a longer route. Multiple parents at the same stop have noticed this.' },
  { id: 'C-202', source: 'Teacher', parentName: 'Sarah Smith', category: 'Academic', priority: 'medium', status: 'resolved', description: 'Smart board in Grade 10-A is flickering.', time: '5h ago', sentiment: 'neutral', frequency: 1, details: 'Technician visited and replaced the HDMI cable. Issue resolved.' },
  { id: 'C-203', source: 'Student', parentName: 'Rahul Verma', category: 'Discipline', priority: 'critical', status: 'open', description: 'Bullying incident reported in the playground during lunch break.', time: '1h ago', sentiment: 'angry', frequency: 2, details: 'Incident involved three students from Grade 8. Counselor has been notified.' },
  { id: 'C-204', source: 'Parent', parentName: 'Alice Johnson', category: 'Fees', priority: 'low', status: 'open', description: 'Clarification needed on the new extracurricular fee structure.', time: '1d ago', sentiment: 'satisfied', frequency: 1, details: 'Parent wants to know if the fee covers equipment for the sports club.' },
  { id: 'C-205', source: 'Parent', parentName: 'John Doe', category: 'Security', priority: 'critical', status: 'open', description: 'Gate 4 was left unattended for 20 minutes this morning.', time: '30m ago', sentiment: 'angry', frequency: 3, details: 'Security guard was found at the canteen. This is a recurring issue with the morning shift.' },
];

const circulars = [
  { id: 1, title: 'Annual Sports Meet 2026', target: 'All', read: 840, total: 1240, date: '02 Apr 2026', content: 'We are excited to announce the Annual Sports Meet for the academic year 2025-26. Participation is mandatory for all students.' },
  { id: 2, title: 'Staff Meeting: New Curriculum', target: 'Staff', read: 78, total: 85, date: '01 Apr 2026', content: 'A mandatory staff meeting to discuss the implementation of the new NEP-aligned curriculum for the upcoming term.' },
  { id: 3, title: 'Holiday Notice: Easter', target: 'All', read: 1120, total: 1240, date: '30 Mar 2026', content: 'The school will remain closed on Friday, April 3rd, 2026, on account of Good Friday and Sunday, April 5th, for Easter.' },
];

const notifications = [
  { id: 1, title: 'New Complaint Assigned', description: 'A new high-priority transport issue has been assigned to you.', time: '10m ago', type: 'alert', read: false },
  { id: 2, title: 'Circular Read Milestone', description: 'Annual Sports Meet circular has reached 80% read rate.', time: '1h ago', type: 'info', read: true },
  { id: 3, title: 'Meeting Reminder', description: 'PTM with John Doe starts in 30 minutes.', time: '20m ago', type: 'calendar', read: false },
  { id: 4, title: 'System Update', description: 'Communication module updated with new analytics features.', time: '2d ago', type: 'success', read: true },
];

const messages = [
  { id: 1, sender: 'John Doe', role: 'Parent', lastMessage: 'Thank you for the update on the bus route.', time: '10:30 AM', unread: 2, avatar: 'JD' },
  { id: 2, sender: 'Sarah Smith', role: 'Teacher', lastMessage: 'The smart board is working perfectly now.', time: 'Yesterday', unread: 0, avatar: 'SS' },
  { id: 3, sender: 'Principal Office', role: 'Admin', lastMessage: 'Please review the sports meet schedule.', time: '2 days ago', unread: 0, avatar: 'PO' },
];

const ptmSchedules = [
  { id: 1, parent: 'John Doe', student: 'Kevin Doe', date: 'Apr 10, 2026', time: '10:00 AM', status: 'Confirmed', type: 'Virtual' },
  { id: 2, parent: 'Alice Johnson', student: 'Emma Johnson', date: 'Apr 10, 2026', time: '11:30 AM', status: 'Pending', type: 'In-Person' },
  { id: 3, parent: 'Rahul Verma', student: 'Aryan Verma', date: 'Apr 11, 2026', time: '02:00 PM', status: 'Confirmed', type: 'Virtual' },
];

export default function CommunicationModule() {
  const [activeSubTab, setActiveSubTab] = useState('complaints');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [selectedCircular, setSelectedCircular] = useState<any>(null);
  const [showNewCircularModal, setShowNewCircularModal] = useState(false);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [showPTMModal, setShowPTMModal] = useState(false);
  const [ptmType, setPtmType] = useState('Virtual');
  const [activeChat, setActiveChat] = useState<any>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  
  const [localComplaints, setLocalComplaints] = useState(complaints);
  const [localCirculars, setLocalCirculars] = useState(circulars);
  const [localMessages, setLocalMessages] = useState(messages);
  const [localPTM, setLocalPTM] = useState(ptmSchedules);
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const [newCircular, setNewCircular] = useState({ title: '', target: 'All Students & Parents', content: '' });
  const [newMessage, setNewMessage] = useState({ recipient: '', content: '' });
  const [newPTM, setNewPTM] = useState({ parent: '', student: '', date: '', time: '' });
  const [chatInput, setChatInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [activeChat]);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredComplaints = localComplaints.filter(c => 
    c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const complaintStats = [
    { label: 'Total Complaints', value: localComplaints.length.toString(), icon: MessageSquare, color: 'blue' },
    { label: 'Open', value: localComplaints.filter(c => c.status === 'open').length.toString(), icon: Clock, color: 'amber' },
    { label: 'Resolved', value: localComplaints.filter(c => c.status === 'resolved').length.toString(), icon: CheckCircle2, color: 'green' },
    { label: 'Critical Priority', value: localComplaints.filter(c => c.priority === 'critical').length.toString(), icon: AlertCircle, color: 'red' },
  ];

  const filteredCirculars = localCirculars.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBroadcastCircular = () => {
    if (!newCircular.title || !newCircular.content) {
      showToast('Please fill in all fields', 'info');
      return;
    }
    const circular = {
      id: localCirculars.length + 1,
      title: newCircular.title,
      target: newCircular.target,
      read: 0,
      total: 1240,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      content: newCircular.content
    };
    setLocalCirculars([circular, ...localCirculars]);
    setNewCircular({ title: '', target: 'All Students & Parents', content: '' });
    setShowNewCircularModal(false);
    showToast('Circular broadcasted successfully!', 'success');
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    // In a real app, we'd update the messages list for this chat
    showToast('Message sent', 'success');
    setChatInput('');
  };

  const handleSchedulePTM = () => {
    if (!newPTM.parent || !newPTM.student || !newPTM.date || !newPTM.time) {
      showToast('Please fill in all fields', 'info');
      return;
    }
    const ptm = {
      id: localPTM.length + 1,
      parent: newPTM.parent,
      student: newPTM.student,
      date: new Date(newPTM.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: newPTM.time,
      status: 'Pending',
      type: ptmType
    };
    setLocalPTM([ptm, ...localPTM]);
    setNewPTM({ parent: '', student: '', date: '', time: '' });
    setShowPTMModal(false);
    showToast('PTM scheduled and invite sent!', 'success');
  };

  const handleCancelPTM = (id: number) => {
    setLocalPTM(localPTM.filter(p => p.id !== id));
    showToast('PTM cancelled successfully', 'info');
  };

  const handleReschedulePTM = (id: number) => {
    // For demo, just show toast
    showToast('Reschedule request sent to parent', 'info');
  };

  const handleMarkAllAsRead = () => {
    setLocalNotifications(localNotifications.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'success');
  };

  const handleUpdateComplaintStatus = (id: string, status: string) => {
    setLocalComplaints(localComplaints.map(c => c.id === id ? { ...c, status } : c));
    setSelectedComplaint(null);
    showToast(`Complaint status updated to ${status}`, 'success');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Sub-navigation */}
      <div className="flex items-center gap-4 border-b border-white/5 pb-4 overflow-x-auto no-scrollbar">
        {[
          { id: 'complaints', label: 'Complaints', icon: MessageSquare },
          { id: 'circulars', label: 'Circulars', icon: Send },
          { id: 'messages', label: 'Messaging', icon: MessageSquare },
          { id: 'ptm', label: 'PTM Scheduler', icon: Calendar },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap",
              activeSubTab === tab.id 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className={cn(
              "fixed bottom-8 left-1/2 z-[100] px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border backdrop-blur-xl",
              toast.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-blue-500/10 border-blue-500/20 text-blue-500"
            )}
          >
            {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span className="font-bold text-sm">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {selectedComplaint && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Complaint Details</h3>
                <button onClick={() => setSelectedComplaint(null)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-2xl",
                    selectedComplaint.priority === 'critical' ? "bg-red-500/20 text-red-500" : "bg-amber-500/20 text-amber-500"
                  )}>
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">{selectedComplaint.category} Issue</h4>
                    <p className="text-sm text-gray-500">ID: {selectedComplaint.id} • {selectedComplaint.time}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">Description</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{selectedComplaint.description}</p>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">Additional Details</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{selectedComplaint.details}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-xs font-bold text-gray-500 uppercase mb-1">Parent</p>
                      <p className="text-sm font-bold">{selectedComplaint.parentName}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-xs font-bold text-gray-500 uppercase mb-1">Status</p>
                      <span className={cn(
                        "text-xs font-bold uppercase",
                        selectedComplaint.status === 'open' ? "text-amber-500" : "text-green-500"
                      )}>{selectedComplaint.status}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  {selectedComplaint.status === 'open' && (
                    <button 
                      onClick={() => handleUpdateComplaintStatus(selectedComplaint.id, 'resolved')}
                      className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-600/20"
                    >
                      Mark Resolved
                    </button>
                  )}
                  <button 
                    onClick={() => setSelectedComplaint(null)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {selectedCircular && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Circular Details</h3>
                <button onClick={() => setSelectedCircular(null)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600/20 text-blue-500 rounded-2xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">{selectedCircular.title}</h4>
                    <p className="text-sm text-gray-500">{selectedCircular.date} • Target: {selectedCircular.target}</p>
                  </div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{selectedCircular.content}</p>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-600/5 border border-blue-500/20 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-xs font-bold">Read Receipt Status</p>
                      <p className="text-[10px] text-gray-500">{selectedCircular.read} of {selectedCircular.total} acknowledged</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-blue-500">{Math.round((selectedCircular.read / selectedCircular.total) * 100)}%</p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button 
                    onClick={() => setSelectedCircular(null)}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {showNewCircularModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Create New Circular</h3>
                <button onClick={() => setShowNewCircularModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
                    <input 
                      type="text" 
                      value={newCircular.title}
                      onChange={(e) => setNewCircular({...newCircular, title: e.target.value})}
                      placeholder="e.g. Annual Sports Meet" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Target Audience</label>
                    <select 
                      value={newCircular.target}
                      onChange={(e) => setNewCircular({...newCircular, target: e.target.value})}
                      className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
                    >
                      <option className="bg-white dark:bg-[#1a1a1a]">All Students & Parents</option>
                      <option className="bg-white dark:bg-[#1a1a1a]">Staff Only</option>
                      <option className="bg-white dark:bg-[#1a1a1a]">Grade 10-12 Only</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Content</label>
                    <textarea 
                      rows={4} 
                      value={newCircular.content}
                      onChange={(e) => setNewCircular({...newCircular, content: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none" 
                      placeholder="Write your announcement here..." 
                    />
                  </div>
                </div>
                <button 
                  onClick={handleBroadcastCircular}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Broadcast Circular
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showNewMessageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">New Message</h3>
                <button onClick={() => setShowNewMessageModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Recipient</label>
                    <input 
                      type="text" 
                      value={newMessage.recipient}
                      onChange={(e) => setNewMessage({...newMessage, recipient: e.target.value})}
                      placeholder="Search parent or staff..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Message</label>
                    <textarea 
                      rows={4} 
                      value={newMessage.content}
                      onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none" 
                      placeholder="Type your message..." 
                    />
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if (!newMessage.recipient || !newMessage.content) {
                      showToast('Please fill in all fields', 'info');
                      return;
                    }
                    showToast('Message sent successfully!', 'success');
                    setShowNewMessageModal(false);
                    setNewMessage({ recipient: '', content: '' });
                  }}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Send Message
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showPTMModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Schedule PTM</h3>
                <button onClick={() => setShowPTMModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Parent Name</label>
                    <input 
                      type="text" 
                      value={newPTM.parent}
                      onChange={(e) => setNewPTM({...newPTM, parent: e.target.value})}
                      placeholder="Search parent..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Student Name</label>
                    <input 
                      type="text" 
                      value={newPTM.student}
                      onChange={(e) => setNewPTM({...newPTM, student: e.target.value})}
                      placeholder="Student name..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Date</label>
                      <input 
                        type="date" 
                        value={newPTM.date}
                        onChange={(e) => setNewPTM({...newPTM, date: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Time</label>
                      <input 
                        type="time" 
                        value={newPTM.time}
                        onChange={(e) => setNewPTM({...newPTM, time: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Meeting Type</label>
                    <div className="flex gap-3">
                      {['Virtual', 'In-Person'].map(type => (
                        <button 
                          key={type} 
                          onClick={() => setPtmType(type)}
                          className={cn(
                            "flex-1 py-3 border rounded-xl text-sm font-bold transition-all",
                            ptmType === type 
                              ? "bg-blue-600 border-blue-600 text-white" 
                              : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={handleSchedulePTM}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Schedule Meeting
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {activeSubTab === 'complaints' && (
        <div className="space-y-6">
          {/* Sentiment & Trust Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-red-500" />
                  Sentiment Analysis Overview
                </h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Live Updates</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl text-center">
                  <Frown className="w-6 h-6 text-red-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-500">42%</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Angry/Frustrated</p>
                </div>
                <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl text-center">
                  <Meh className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-amber-500">38%</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Neutral</p>
                </div>
                <div className="p-4 bg-green-500/5 border border-green-500/10 rounded-xl text-center">
                  <Smile className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-500">20%</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Satisfied</p>
                </div>
              </div>
              <div className="p-4 bg-[var(--color-bg-tertiary)] rounded-xl border border-[var(--color-border)]">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-xs font-bold">AI Insight:</span>
                </div>
                  <p className="text-xs text-gray-400">
                    Sentiment has dropped by <span className="text-red-500 font-bold">8%</span> this week, primarily due to transport delays. 
                    <span 
                      onClick={() => showToast('Generating detailed sentiment report...', 'info')}
                      className="text-blue-400 cursor-pointer hover:underline ml-1"
                    >
                      View detailed report
                    </span>
                  </p>
              </div>
            </div>

            <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <UserX className="w-5 h-5 text-amber-500" />
                Flagged Parents
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'John Doe', complaints: 3, trust: 42 },
                  { name: 'Rahul Verma', complaints: 2, trust: 58 },
                ].map((parent) => (
                  <div key={parent.name} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold">{parent.name}</p>
                      <p className="text-[10px] text-gray-500">{parent.complaints} Frequent Complaints</p>
                    </div>
                    <div className="text-right">
                      <p className={cn(
                        "text-xs font-bold",
                        parent.trust < 50 ? "text-red-500" : "text-amber-500"
                      )}>{parent.trust}% Trust</p>
                      <div className="w-16 h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
                        <div 
                          className={cn("h-full", parent.trust < 50 ? "bg-red-500" : "bg-amber-500")} 
                          style={{ width: `${parent.trust}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => showToast('Loading all parent trust indices...', 'info')}
                className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all"
              >
                View All Trust Indices
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {complaintStats.map((stat) => (
              <div key={stat.label} className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center mb-4",
                  stat.color === 'blue' && "bg-blue-500/10 text-blue-500",
                  stat.color === 'amber' && "bg-amber-500/10 text-amber-500",
                  stat.color === 'green' && "bg-green-500/10 text-green-500",
                  stat.color === 'red' && "bg-red-500/10 text-red-500",
                )}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            ))}
          </div>

          {/* Complaints List */}
          <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Recent Complaints</h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
                <button className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                  <Filter className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {filteredComplaints.length > 0 ? filteredComplaints.map((complaint) => (
                <div 
                  key={complaint.id} 
                  onClick={() => setSelectedComplaint(complaint)}
                  className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-start gap-4 group hover:border-white/10 transition-all relative overflow-hidden cursor-pointer"
                >
                  {complaint.sentiment === 'angry' && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500" />
                  )}
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    complaint.priority === 'critical' ? "bg-red-500/20 text-red-500" :
                    complaint.priority === 'high' ? "bg-amber-500/20 text-amber-500" :
                    "bg-blue-500/20 text-blue-500"
                  )}>
                    {complaint.sentiment === 'angry' ? <Frown className="w-5 h-5" /> :
                     complaint.sentiment === 'satisfied' ? <Smile className="w-5 h-5" /> :
                     <AlertCircle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{complaint.source}</span>
                        {complaint.parentName && (
                          <span className="text-xs text-gray-300 font-bold">({complaint.parentName})</span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500 font-medium">{complaint.time}</span>
                      {complaint.frequency > 1 && (
                        <span className="px-2 py-0.5 bg-red-500/10 text-red-500 text-[10px] font-bold rounded-full uppercase">
                          Frequent ({complaint.frequency})
                        </span>
                      )}
                      <span className={cn(
                        "ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        complaint.status === 'open' ? "bg-amber-500/10 text-amber-500" : "bg-green-500/10 text-green-500"
                      )}>
                        {complaint.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold">{complaint.category} Issue</h4>
                      {complaint.sentiment === 'angry' && (
                        <span className="text-[10px] font-bold text-red-500 uppercase flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3" /> HIGH PRIORITY
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 line-clamp-2">{complaint.description}</p>
                  </div>
                  <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              )) : (
                <div className="py-12 text-center text-gray-500">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  <p>No complaints found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'circulars' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Circulars & Broadcasts</h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search circulars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <button 
                onClick={() => setShowNewCircularModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20"
              >
                <Plus className="w-4 h-4" />
                Create New Circular
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCirculars.map((circular) => (
              <motion.div
                key={circular.id}
                whileHover={{ y: -5 }}
                className="p-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl space-y-6 relative overflow-hidden group"
              >
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-blue-600/10 text-blue-500 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{circular.date}</span>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold tracking-tight group-hover:text-blue-400 transition-colors">{circular.title}</h4>
                  <p className="text-xs text-gray-500 font-medium">Target: <span className="text-blue-400">{circular.target}</span></p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-gray-500">Read Receipt Tracking</span>
                    <span className="text-blue-500">{Math.round((circular.read / circular.total) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                      style={{ width: `${(circular.read / circular.total) * 100}%` }} 
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500">
                    <span>{circular.read} Read</span>
                    <span>{circular.total} Total</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button 
                    onClick={() => setSelectedCircular(circular)}
                    className="flex-1 py-2 bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-strong)] rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Eye className="w-3 h-3" /> View
                  </button>
                  <button 
                    onClick={() => showToast('Additional options coming soon', 'info')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                  >
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'messages' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <div className="lg:col-span-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-[var(--color-border)]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search messages..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {localMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  onClick={() => setActiveChat(msg)}
                  className={cn(
                    "p-4 border-b border-white/5 cursor-pointer transition-all hover:bg-white/[0.02]",
                    activeChat?.id === msg.id && "bg-blue-600/10 border-l-4 border-l-blue-600"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500 font-bold text-xs">
                      {msg.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="text-sm font-bold truncate">{msg.sender}</h4>
                        <span className="text-[10px] text-gray-500">{msg.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{msg.lastMessage}</p>
                    </div>
                    {msg.unread > 0 && (
                      <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-[8px] font-bold">
                        {msg.unread}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setShowNewMessageModal(true)}
              className="m-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> New Message
            </button>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2 bg-[#141414] border border-white/5 rounded-2xl overflow-hidden flex flex-col">
            {activeChat ? (
              <>
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500 font-bold text-xs">
                      {activeChat.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">{activeChat.sender}</h4>
                      <p className="text-[10px] text-green-500 font-medium">Online</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-all"><Video className="w-4 h-4 text-gray-400" /></button>
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-all"><MoreVertical className="w-4 h-4 text-gray-400" /></button>
                  </div>
                </div>
                <div ref={chatScrollRef} className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
                  <div className="flex justify-start">
                    <div className="max-w-[70%] p-3 bg-white/5 rounded-2xl rounded-tl-none text-sm text-gray-300">
                      Hello, I wanted to check on the progress of the smart board repair in Grade 10-A.
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-[70%] p-3 bg-blue-600 rounded-2xl rounded-tr-none text-sm text-white">
                      Hi Sarah, the technician has already visited and replaced the cable. It should be working now!
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[70%] p-3 bg-white/5 rounded-2xl rounded-tl-none text-sm text-gray-300">
                      {activeChat.lastMessage}
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-all"><Paperclip className="w-4 h-4 text-gray-500" /></button>
                    <input 
                      type="text" 
                      placeholder="Type a message..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500 space-y-4">
                <div className="p-6 bg-white/5 rounded-full">
                  <MessageSquare className="w-12 h-12 opacity-20" />
                </div>
                <p className="text-sm font-medium">Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeSubTab === 'ptm' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Parent-Teacher Meetings</h3>
            <button 
              onClick={() => setShowPTMModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20"
            >
              <Plus className="w-4 h-4" />
              Schedule New PTM
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localPTM.map((ptm) => (
              <div key={ptm.id} className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className={cn(
                    "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                    ptm.status === 'Confirmed' ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                  )}>
                    {ptm.status}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400 uppercase">
                    {ptm.type === 'Virtual' ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                    {ptm.type}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold">{ptm.parent}</h4>
                  <p className="text-xs text-gray-500">Student: {ptm.student}</p>
                </div>
                <div className="flex items-center gap-4 py-2 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-medium">{ptm.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-medium">{ptm.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button 
                    onClick={() => handleReschedulePTM(ptm.id)}
                    className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all"
                  >
                    Reschedule
                  </button>
                  <button 
                    onClick={() => handleCancelPTM(ptm.id)}
                    className="flex-1 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-xs font-bold transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'notifications' && (
        <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Unified Notifications</h3>
            <button 
              onClick={handleMarkAllAsRead}
              className="text-xs font-bold text-blue-500 hover:underline"
            >
              Mark all as read
            </button>
          </div>
          <div className="space-y-4">
            {localNotifications.map((notif) => (
              <div 
                key={notif.id} 
                className={cn(
                  "p-4 rounded-2xl border transition-all flex items-start gap-4",
                  notif.read ? "bg-transparent border-white/5" : "bg-blue-600/5 border-blue-600/20"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  notif.type === 'alert' ? "bg-red-500/10 text-red-500" :
                  notif.type === 'calendar' ? "bg-amber-500/10 text-amber-500" :
                  "bg-blue-500/10 text-blue-500"
                )}>
                  {notif.type === 'alert' ? <AlertCircle className="w-5 h-5" /> :
                   notif.type === 'calendar' ? <Calendar className="w-5 h-5" /> :
                   <Info className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold">{notif.title}</h4>
                    <span className="text-[10px] text-gray-500">{notif.time}</span>
                  </div>
                  <p className="text-sm text-gray-400">{notif.description}</p>
                </div>
                {!notif.read && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                )}
              </div>
            ))}
          </div>
          <button 
            onClick={() => showToast('Loading notification history...', 'info')}
            className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all"
          >
            View Notification History
          </button>
        </div>
      )}
    </div>
  );
}
