import React, { useState, useEffect } from 'react';
import { 
  UserCheck, 
  UserX, 
  Clock, 
  Star, 
  TrendingUp, 
  Search, 
  Filter,
  MoreVertical,
  Mail,
  Phone,
  CheckCircle2,
  Plus,
  X,
  Save,
  CreditCard,
  Briefcase,
  Calendar,
  ChevronRight,
  ArrowRight,
  Wallet,
  Building2,
  History as HistoryIcon,
  Activity,
  BookOpen,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

const initialTeachers = [
  { 
    id: 1, 
    name: 'Dr. Sarah Wilson', 
    subject: 'Mathematics', 
    status: 'present', 
    score: 98, 
    attendance: 99, 
    image: 'https://i.pravatar.cc/150?u=1',
    salary: 75000,
    pendingMonths: 0,
    experience: 12,
    email: 'sarah.wilson@edu.com',
    phone: '+91 98765 43201',
    joinDate: '2012-06-15',
    bankDetails: { account: 'XXXX-XXXX-5566', ifsc: 'HDFC0001234', bank: 'HDFC Bank' },
    currentClass: '10-A',
    nextClass: '12-B',
    certifications: ['National Math Award', 'Advanced Pedagogy'],
    bio: 'Dedicated mathematics educator with over 12 years of experience in high school education. Specialized in making complex algebraic concepts accessible to all students.',
    philosophy: 'I believe that every student has a "math brain"; it just needs the right environment and encouragement to flourish.',
    assignments: [
      { grade: '10', section: 'A', subject: 'Mathematics' },
      { grade: '12', section: 'B', subject: 'Advanced Calculus' }
    ],
    performanceTrend: [92, 95, 98]
  },
  { 
    id: 2, 
    name: 'Prof. James Miller', 
    subject: 'Physics', 
    status: 'present', 
    score: 95, 
    attendance: 96, 
    image: 'https://i.pravatar.cc/150?u=2',
    salary: 82000,
    pendingMonths: 1,
    experience: 15,
    email: 'james.miller@edu.com',
    phone: '+91 98765 43202',
    joinDate: '2009-08-20',
    bankDetails: { account: 'XXXX-XXXX-1122', ifsc: 'ICIC0005678', bank: 'ICICI Bank' },
    currentClass: '12-C',
    nextClass: '11-A',
    certifications: ['Physics Research Fellow', 'Digital Teaching'],
    bio: 'Passionate about unveiling the mysteries of the physical world. I focus on hands-on experiments and real-world applications of physics principles.',
    philosophy: 'Physics is not just about formulas; it is about understanding how the universe breathes.',
    assignments: [
      { grade: '12', section: 'C', subject: 'Physics' },
      { grade: '11', section: 'A', subject: 'Mechanics' }
    ],
    performanceTrend: [88, 92, 95]
  },
  { 
    id: 3, 
    name: 'Ms. Emily Brown', 
    subject: 'English', 
    status: 'absent', 
    score: 92, 
    attendance: 94, 
    image: 'https://i.pravatar.cc/150?u=3',
    salary: 65000,
    pendingMonths: 0,
    experience: 8,
    email: 'emily.brown@edu.com',
    phone: '+91 98765 43203',
    joinDate: '2016-01-10',
    bankDetails: { account: 'XXXX-XXXX-9988', ifsc: 'SBIN0004321', bank: 'State Bank of India' },
    currentClass: 'None',
    nextClass: '9-B',
    certifications: ['TESOL Certified', 'Creative Writing'],
    bio: 'Lover of literature and creative expression. I aim to inspire students to find their own voice through the power of words.',
    philosophy: 'Literature is a mirror to the soul and a window to the world.',
    assignments: [
      { grade: '9', section: 'B', subject: 'English Literature' },
      { grade: '10', section: 'C', subject: 'Creative Writing' }
    ],
    performanceTrend: [95, 90, 92]
  },
  { 
    id: 4, 
    name: 'Mr. Robert Chen', 
    subject: 'Computer Science', 
    status: 'on-leave', 
    score: 97, 
    attendance: 98, 
    image: 'https://i.pravatar.cc/150?u=4',
    salary: 90000,
    pendingMonths: 2,
    experience: 10,
    email: 'robert.chen@edu.com',
    phone: '+91 98765 43204',
    joinDate: '2014-03-25',
    bankDetails: { account: 'XXXX-XXXX-3344', ifsc: 'AXIS0009876', bank: 'Axis Bank' },
    currentClass: 'None',
    nextClass: 'None',
    certifications: ['AWS Certified', 'Python Expert']
  },
  { 
    id: 5, 
    name: 'Dr. Maria Garcia', 
    subject: 'Biology', 
    status: 'present', 
    score: 94, 
    attendance: 95, 
    image: 'https://i.pravatar.cc/150?u=5',
    salary: 78000,
    pendingMonths: 0,
    experience: 14,
    email: 'maria.garcia@edu.com',
    phone: '+91 98765 43205',
    joinDate: '2010-11-05',
    bankDetails: { account: 'XXXX-XXXX-7788', ifsc: 'KKBK0001122', bank: 'Kotak Mahindra' },
    currentClass: '11-B',
    nextClass: '10-C',
    certifications: ['Bio-Tech Specialist', 'Stem Education'],
    performanceTrend: [90, 92, 94]
  },
  { 
    id: 6, 
    name: 'Mr. David Wilson', 
    subject: 'History', 
    status: 'present', 
    score: 91, 
    attendance: 93, 
    image: 'https://i.pravatar.cc/150?u=6',
    salary: 62000,
    pendingMonths: 0,
    experience: 7,
    email: 'david.wilson@edu.com',
    phone: '+91 98765 43206',
    joinDate: '2017-05-12',
    bankDetails: { account: 'XXXX-XXXX-2233', ifsc: 'BARB0001234', bank: 'Bank of Baroda' },
    currentClass: '9-A',
    nextClass: '8-C',
    certifications: ['History Scholar', 'Archival Research'],
    performanceTrend: [85, 88, 91]
  },
  { 
    id: 7, 
    name: 'Ms. Sophia Taylor', 
    subject: 'Chemistry', 
    status: 'present', 
    score: 96, 
    attendance: 97, 
    image: 'https://i.pravatar.cc/150?u=7',
    salary: 72000,
    pendingMonths: 1,
    experience: 9,
    email: 'sophia.taylor@edu.com',
    phone: '+91 98765 43207',
    joinDate: '2015-09-18',
    bankDetails: { account: 'XXXX-XXXX-4455', ifsc: 'CNRB0005678', bank: 'Canara Bank' },
    currentClass: '12-A',
    nextClass: '11-C',
    certifications: ['Organic Chem Expert', 'Lab Safety'],
    performanceTrend: [92, 94, 96]
  },
  { 
    id: 8, 
    name: 'Mr. Michael Ross', 
    subject: 'Geography', 
    status: 'present', 
    score: 89, 
    attendance: 92, 
    image: 'https://i.pravatar.cc/150?u=8',
    salary: 60000,
    pendingMonths: 0,
    experience: 6,
    email: 'michael.ross@edu.com',
    phone: '+91 98765 43208',
    joinDate: '2018-02-20',
    bankDetails: { account: 'XXXX-XXXX-6677', ifsc: 'UBIN0009876', bank: 'Union Bank' },
    currentClass: '8-A',
    nextClass: '7-B',
    certifications: ['GIS Specialist', 'Environmental Science'],
    performanceTrend: [82, 85, 89]
  },
  { 
    id: 9, 
    name: 'Dr. Linda White', 
    subject: 'Psychology', 
    status: 'present', 
    score: 99, 
    attendance: 99, 
    image: 'https://i.pravatar.cc/150?u=9',
    salary: 85000,
    pendingMonths: 0,
    experience: 18,
    email: 'linda.white@edu.com',
    phone: '+91 98765 43209',
    joinDate: '2006-04-15',
    bankDetails: { account: 'XXXX-XXXX-8899', ifsc: 'IDIB0001122', bank: 'Indian Bank' },
    currentClass: '12-D',
    nextClass: 'Counseling',
    certifications: ['Child Psychology', 'Mental Health First Aid'],
    performanceTrend: [97, 98, 99]
  },
  { 
    id: 10, 
    name: 'Mr. Thomas Anderson', 
    subject: 'Physical Education', 
    status: 'present', 
    score: 93, 
    attendance: 98, 
    image: 'https://i.pravatar.cc/150?u=10',
    salary: 55000,
    pendingMonths: 0,
    experience: 5,
    email: 'thomas.anderson@edu.com',
    phone: '+91 98765 43210',
    joinDate: '2019-07-01',
    bankDetails: { account: 'XXXX-XXXX-0011', ifsc: 'PUNB0004321', bank: 'Punjab National Bank' },
    currentClass: 'Ground',
    nextClass: 'Sports Room',
    certifications: ['Sports Coaching', 'First Aid'],
    performanceTrend: [88, 90, 93]
  },
  { 
    id: 11, 
    name: 'Ms. Rachel Green', 
    subject: 'Art & Design', 
    status: 'present', 
    score: 95, 
    attendance: 96, 
    image: 'https://i.pravatar.cc/150?u=11',
    salary: 63000,
    pendingMonths: 1,
    experience: 8,
    email: 'rachel.green@edu.com',
    phone: '+91 98765 43211',
    joinDate: '2016-10-10',
    bankDetails: { account: 'XXXX-XXXX-2244', ifsc: 'YESB0001234', bank: 'Yes Bank' },
    currentClass: 'Art Studio',
    nextClass: '10-B',
    certifications: ['Fine Arts Master', 'Digital Illustration'],
    performanceTrend: [91, 93, 95]
  },
  { 
    id: 12, 
    name: 'Mr. Chandler Bing', 
    subject: 'Economics', 
    status: 'absent', 
    score: 90, 
    attendance: 91, 
    image: 'https://i.pravatar.cc/150?u=12',
    salary: 70000,
    pendingMonths: 0,
    experience: 11,
    email: 'chandler.bing@edu.com',
    phone: '+91 98765 43212',
    joinDate: '2013-12-15',
    bankDetails: { account: 'XXXX-XXXX-5577', ifsc: 'KKBK0005678', bank: 'Kotak Mahindra' },
    currentClass: 'None',
    nextClass: '11-D',
    certifications: ['Macroeconomics Expert', 'Data Analysis'],
    performanceTrend: [85, 88, 90]
  },
  { 
    id: 13, 
    name: 'Ms. Monica Geller', 
    subject: 'Home Science', 
    status: 'present', 
    score: 98, 
    attendance: 100, 
    image: 'https://i.pravatar.cc/150?u=13',
    salary: 68000,
    pendingMonths: 0,
    experience: 10,
    email: 'monica.geller@edu.com',
    phone: '+91 98765 43213',
    joinDate: '2014-05-20',
    bankDetails: { account: 'XXXX-XXXX-1133', ifsc: 'HDFC0004321', bank: 'HDFC Bank' },
    currentClass: 'Kitchen Lab',
    nextClass: '9-C',
    certifications: ['Culinary Arts', 'Nutrition Specialist'],
    performanceTrend: [94, 96, 98]
  },
  { 
    id: 14, 
    name: 'Mr. Joey Tribbiani', 
    subject: 'Drama', 
    status: 'present', 
    score: 85, 
    attendance: 88, 
    image: 'https://i.pravatar.cc/150?u=14',
    salary: 58000,
    pendingMonths: 1,
    experience: 4,
    email: 'joey.t@edu.com',
    phone: '+91 98765 43214',
    joinDate: '2020-01-15',
    bankDetails: { account: 'XXXX-XXXX-4466', ifsc: 'ICIC0001234', bank: 'ICICI Bank' },
    currentClass: 'Auditorium',
    nextClass: 'Free',
    certifications: ['Acting Workshop', 'Stage Design'],
    performanceTrend: [80, 82, 85]
  },
  { 
    id: 15, 
    name: 'Dr. Ross Geller', 
    subject: 'Paleontology', 
    status: 'present', 
    score: 97, 
    attendance: 99, 
    image: 'https://i.pravatar.cc/150?u=15',
    salary: 88000,
    pendingMonths: 0,
    experience: 16,
    email: 'ross.geller@edu.com',
    phone: '+91 98765 43215',
    joinDate: '2008-09-10',
    bankDetails: { account: 'XXXX-XXXX-7799', ifsc: 'SBIN0005678', bank: 'SBI' },
    currentClass: 'Museum Room',
    nextClass: '12-E',
    certifications: ['PhD in Paleontology', 'Museum Curation'],
    performanceTrend: [93, 95, 97]
  }
];

const freeTeachers = [
  { id: 101, name: 'Mr. David Lee', subject: 'Mathematics', experience: 5, image: 'https://i.pravatar.cc/150?u=101' },
  { id: 102, name: 'Ms. Sarah Connor', subject: 'Physics', experience: 7, image: 'https://i.pravatar.cc/150?u=102' },
  { id: 103, name: 'Dr. Alan Grant', subject: 'Biology', experience: 12, image: 'https://i.pravatar.cc/150?u=103' },
];

export default function TeacherModule() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [editingBio, setEditingBio] = useState('');
  const [editingPhilosophy, setEditingPhilosophy] = useState('');
  const [editingAssignments, setEditingAssignments] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSubstituteModal, setShowSubstituteModal] = useState(false);
  const [activeModal, setActiveModal] = useState<{ title: string; content: React.ReactNode; type?: 'success' | 'info' } | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (selectedTeacher) {
      setEditingBio(selectedTeacher.bio || '');
      setEditingPhilosophy(selectedTeacher.philosophy || '');
      setEditingAssignments(selectedTeacher.assignments || []);
    }
  }, [selectedTeacher]);

  const handleUpdateProfile = () => {
    if (!selectedTeacher) return;
    
    setTeachers(prev => prev.map(t => 
      t.id === selectedTeacher.id 
        ? { ...t, bio: editingBio, philosophy: editingPhilosophy, assignments: editingAssignments }
        : (t as any)
    ));
    
    showToast('Teacher profile updated successfully!', 'success');
    setSelectedTeacher(null);
  };

  const addAssignment = () => {
    setEditingAssignments([...editingAssignments, { grade: '10', section: 'A', subject: selectedTeacher.subject }]);
  };

  const removeAssignment = (index: number) => {
    setEditingAssignments(editingAssignments.filter((_, i) => i !== index));
  };

  const updateAssignment = (index: number, field: string, value: string) => {
    const newAssignments = [...editingAssignments];
    newAssignments[index] = { ...newAssignments[index], [field]: value };
    setEditingAssignments(newAssignments);
  };

  const filteredTeachers = teachers.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'All' || t.status === filterStatus.toLowerCase().replace(' ', '-');
    return matchesSearch && matchesFilter;
  });

  const handlePaySalary = (teacher: any) => {
    const amount = teacher.salary * (teacher.pendingMonths || 1);
    // More realistic Google Pay URL for demo purposes
    const gpayUrl = `https://pay.google.com/gp/v/home/pay?amount=${amount}&currency=INR&merchant=EduCommand_School_OS`;
    
    setActiveModal({
      title: 'Salary Payment Initiated',
      content: (
        <div className="space-y-4">
          <p>Redirecting to Google Pay to process payment of ₹{amount.toLocaleString()} for {teacher.name}.</p>
          <p className="text-sm text-gray-500">If the payment window didn't open automatically, please click the button below:</p>
          <a 
            href={gpayUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all"
          >
            Open Payment Window <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      ),
      type: 'success'
    });
    
    // Attempt to open in a new tab
    try {
      const paymentWindow = window.open(gpayUrl, '_blank');
      if (!paymentWindow || paymentWindow.closed || typeof paymentWindow.closed === 'undefined') {
        console.warn('Payment window blocked by browser');
      }
    } catch (e) {
      console.error('Error opening payment window:', e);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Action Feedback Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 shadow-2xl text-center space-y-6"
            >
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center mx-auto",
                activeModal.type === 'success' ? "bg-green-600/20" : "bg-blue-600/20"
              )}>
                {activeModal.type === 'success' ? (
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                ) : (
                  <HistoryIcon className="w-10 h-10 text-blue-500" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{activeModal.title}</h3>
                <div className="text-gray-400 mt-2">{activeModal.content}</div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-[200] px-6 py-3 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            ) : (
              <Activity className="w-5 h-5 text-blue-500" />
            )}
            <span className="text-sm font-bold text-white">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Teachers', value: teachers.length.toString(), icon: UserCheck, color: 'blue' },
          { label: 'Present Today', value: teachers.filter(t => t.status === 'present').length.toString(), icon: UserCheck, color: 'green' },
          { label: 'On Leave', value: teachers.filter(t => t.status === 'on-leave' || t.status === 'absent').length.toString(), icon: UserX, color: 'red' },
          { label: 'Avg Performance', value: '94.8', icon: Star, color: 'amber' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center mb-4",
              stat.color === 'blue' && "bg-blue-500/10 text-blue-500",
              stat.color === 'green' && "bg-green-500/10 text-green-500",
              stat.color === 'red' && "bg-red-500/10 text-red-500",
              stat.color === 'amber' && "bg-amber-500/10 text-amber-500",
            )}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#141414] p-4 border border-white/5 rounded-2xl">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search teachers by name or subject..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <select 
              className="w-full md:w-40 bg-white dark:bg-[#1a1a1a] border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">All Status</option>
              <option value="Present" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Present</option>
              <option value="Absent" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Absent</option>
              <option value="On Leave" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">On Leave</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex-1 md:flex-none px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Teacher
          </button>
        </div>
      </div>

      {/* Teacher Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher, i) => (
          <motion.div
            key={teacher.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedTeacher(teacher)}
            className="p-6 bg-[#141414] border border-white/5 rounded-2xl hover:border-blue-500/30 cursor-pointer transition-all group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="relative">
                <img src={teacher.image} className="w-16 h-16 rounded-2xl object-cover border border-white/10" alt={teacher.name} />
                <div className={cn(
                  "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#141414]",
                  teacher.status === 'present' ? "bg-green-500" : teacher.status === 'absent' ? "bg-red-500" : "bg-amber-500"
                )} />
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal({
                    title: 'Teacher Options',
                    content: `Management options for ${teacher.name} are now accessible. You can modify permissions, view full history, or archive this profile.`
                  });
                }}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <MoreVertical className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-1 mb-6">
              <h4 className="text-lg font-bold tracking-tight group-hover:text-blue-500 transition-colors">{teacher.name}</h4>
              <div className="flex items-center justify-between">
                <p className="text-sm text-blue-400 font-medium">{teacher.subject}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>Now: {teacher.currentClass || 'Free'}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Performance</p>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span className="font-bold">{teacher.score}%</span>
                  </div>
                </div>
                <div className="w-16 h-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={(teacher.performanceTrend || [85, 88, 90]).map((v: number, i: number) => ({ value: v, id: i }))}>
                      <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#f59e0b" 
                        strokeWidth={2} 
                        dot={false} 
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Attendance</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="font-bold">{teacher.attendance}%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal({
                    title: 'Message Sent',
                    content: `Your message has been successfully delivered to ${teacher.name}'s official portal.`
                  });
                }}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-3 h-3" /> Message
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal({
                    title: 'Call Initiated',
                    content: `Connecting you to ${teacher.name} at ${teacher.phone}...`
                  });
                }}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-3 h-3" /> Call
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Staff Announcements & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-blue-600/5 border border-blue-600/10 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500" />
              Staff Announcements
            </h3>
            <span className="text-xs text-blue-500 font-bold cursor-pointer hover:underline">View All</span>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Annual Sports Meet Planning', date: 'Today, 10:00 AM', tag: 'Urgent' },
              { title: 'New Digital Learning Tools Workshop', date: 'Tomorrow, 2:00 PM', tag: 'Training' },
              { title: 'Quarterly Performance Review Schedule', date: '5 Apr, 2026', tag: 'Admin' }
            ].map((ann, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-blue-500 rounded-full" />
                  <div>
                    <p className="text-sm font-bold">{ann.title}</p>
                    <p className="text-[10px] text-gray-500">{ann.date}</p>
                  </div>
                </div>
                <span className={cn(
                  "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
                  ann.tag === 'Urgent' ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
                )}>
                  {ann.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-purple-600/5 border border-purple-600/10 rounded-2xl">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={() => showToast('Attendance marking enabled for all staff', 'info')}
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4" /> Mark Bulk Attendance
            </button>
            <button 
              onClick={() => showToast('Generating monthly salary reports...', 'info')}
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <HistoryIcon className="w-4 h-4" /> Export Salary Reports
            </button>
            <button 
              onClick={() => showToast('Opening leave management portal...', 'info')}
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Manage Leave Requests
            </button>
          </div>
        </div>
      </div>

      {/* Substitute Management */}
      <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Substitute Assignment Required</h3>
              <p className="text-sm text-gray-500">3 classes currently without assigned teachers due to absence.</p>
            </div>
          </div>
          <button 
            onClick={() => setShowSubstituteModal(true)}
            className="px-6 py-2 bg-amber-500 text-black text-sm font-bold rounded-xl hover:bg-amber-600 transition-all"
          >
            Assign Now
          </button>
        </div>
      </div>

      {/* Teacher Profile Modal */}
      <AnimatePresence>
        {selectedTeacher && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeacher(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-[#141414] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative flex-shrink-0">
                <button 
                  onClick={() => setSelectedTeacher(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md z-20 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="px-8 pb-8">
                <div className="relative -mt-16 mb-6 flex items-end justify-between">
                  <div className="flex items-end gap-6">
                    <img src={selectedTeacher.image} className="w-32 h-32 rounded-3xl border-4 border-[#141414] shadow-xl object-cover" alt={selectedTeacher.name} />
                    <div className="pb-2">
                      <h3 className="text-2xl font-bold">{selectedTeacher.name}</h3>
                      <p className="text-blue-400 font-medium">{selectedTeacher.subject} Specialist</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pb-2">
                    <button className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all">
                      <Mail className="w-5 h-5 text-gray-400" />
                    </button>
                    <button className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all">
                      <Phone className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                    {/* Professional Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="w-4 h-4 text-blue-500" />
                          <span className="text-xs font-bold text-gray-500 uppercase">Experience</span>
                        </div>
                        <p className="text-lg font-bold">{selectedTeacher.experience} Years Professional</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3 mb-2">
                          <Calendar className="w-4 h-4 text-purple-500" />
                          <span className="text-xs font-bold text-gray-500 uppercase">Joined On</span>
                        </div>
                        <p className="text-lg font-bold">{new Date(selectedTeacher.joinDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {/* Bio & Philosophy */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Activity className="w-5 h-5 text-blue-500" />
                          <h4 className="font-bold">Biography & Teaching Philosophy</h4>
                        </div>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Biography</label>
                            <textarea 
                              value={editingBio}
                              onChange={(e) => setEditingBio(e.target.value)}
                              rows={3}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all text-white resize-none"
                              placeholder="Enter teacher biography..."
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Teaching Philosophy</label>
                            <textarea 
                              value={editingPhilosophy}
                              onChange={(e) => setEditingPhilosophy(e.target.value)}
                              rows={2}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all text-white resize-none"
                              placeholder="Enter teaching philosophy..."
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Class Assignments */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-5 h-5 text-amber-500" />
                          <h4 className="font-bold">Class Assignments</h4>
                        </div>
                        <button 
                          onClick={addAssignment}
                          className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-500 rounded-lg transition-all"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-3">
                        {editingAssignments.map((assignment, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                            <div className="grid grid-cols-3 gap-2 flex-1">
                              <div className="space-y-1">
                                <label className="text-[8px] text-gray-500 uppercase font-bold">Grade</label>
                                <input 
                                  type="text" 
                                  value={assignment.grade}
                                  onChange={(e) => updateAssignment(idx, 'grade', e.target.value)}
                                  className="w-full bg-transparent border-none text-xs font-bold focus:outline-none text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[8px] text-gray-500 uppercase font-bold">Section</label>
                                <input 
                                  type="text" 
                                  value={assignment.section}
                                  onChange={(e) => updateAssignment(idx, 'section', e.target.value)}
                                  className="w-full bg-transparent border-none text-xs font-bold focus:outline-none text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[8px] text-gray-500 uppercase font-bold">Subject</label>
                                <input 
                                  type="text" 
                                  value={assignment.subject}
                                  onChange={(e) => updateAssignment(idx, 'subject', e.target.value)}
                                  className="w-full bg-transparent border-none text-xs font-bold focus:outline-none text-white"
                                />
                              </div>
                            </div>
                            <button 
                              onClick={() => removeAssignment(idx)}
                              className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        {editingAssignments.length === 0 && (
                          <p className="text-center text-xs text-gray-500 py-4 italic">No classes assigned yet.</p>
                        )}
                      </div>
                    </div>

                    {/* Financial Details */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Wallet className="w-5 h-5 text-green-500" />
                          <h4 className="font-bold">Salary & Financials</h4>
                        </div>
                        {selectedTeacher.pendingMonths > 0 && (
                          <span className="px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {selectedTeacher.pendingMonths} Months Pending
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Monthly Salary</p>
                          <p className="text-xl font-bold text-white">₹{selectedTeacher.salary.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Total Outstanding</p>
                          <p className="text-xl font-bold text-red-500">₹{(selectedTeacher.salary * (selectedTeacher.pendingMonths || 0)).toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <div className="flex items-center gap-3 mb-3">
                          <Building2 className="w-4 h-4 text-gray-500" />
                          <p className="text-xs font-bold text-gray-500 uppercase">Bank Details</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Bank Name</p>
                            <p className="font-medium">{selectedTeacher.bankDetails.bank}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">IFSC Code</p>
                            <p className="font-medium">{selectedTeacher.bankDetails.ifsc}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-gray-500">Account Number</p>
                            <p className="font-medium">{selectedTeacher.bankDetails.account}</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <div className="flex items-center gap-3 mb-3">
                          <HistoryIcon className="w-4 h-4 text-gray-500" />
                          <p className="text-xs font-bold text-gray-500 uppercase">Salary History (Last 3 Months)</p>
                        </div>
                        <div className="space-y-2">
                          {[
                            { month: 'March 2026', amount: selectedTeacher.salary, status: 'Paid', date: '01 Mar' },
                            { month: 'February 2026', amount: selectedTeacher.salary, status: 'Paid', date: '02 Feb' },
                            { month: 'January 2026', amount: selectedTeacher.salary, status: 'Paid', date: '01 Jan' }
                          ].map((pay, i) => (
                            <div key={i} className="flex items-center justify-between p-2 bg-white/5 rounded-lg text-xs">
                              <div>
                                <p className="font-bold">{pay.month}</p>
                                <p className="text-gray-500">Paid on {pay.date}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">₹{pay.amount.toLocaleString()}</p>
                                <p className="text-green-500 font-bold text-[10px] uppercase">{pay.status}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button 
                          onClick={handleUpdateProfile}
                          className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20"
                        >
                          <Save className="w-5 h-5" /> Save Profile Changes
                        </button>
                        <button 
                          onClick={() => handlePaySalary(selectedTeacher)}
                          className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-green-600/20"
                        >
                          <CreditCard className="w-5 h-5" /> Pay Now
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Contact Details */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Contact Details</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-blue-500" />
                          <p className="text-sm truncate">{selectedTeacher.email}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-green-500" />
                          <p className="text-sm">{selectedTeacher.phone}</p>
                        </div>
                      </div>
                    </div>

                    {/* Performance Stats */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Performance Metrics</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-400">Student Rating</span>
                            <span className="font-bold text-amber-500">{selectedTeacher.score}%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500" style={{ width: `${selectedTeacher.score}%` }} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-400">Attendance Rate</span>
                            <span className="font-bold text-green-500">{selectedTeacher.attendance}%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500" style={{ width: `${selectedTeacher.attendance}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Features: Recent Activity & Leave History */}
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Certifications</h4>
                      <div className="flex flex-wrap gap-2">
                        {(selectedTeacher.certifications || ['Teaching Excellence', 'Digital Literacy']).map((cert: string, i: number) => (
                          <span key={i} className="px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full text-[10px] font-bold">
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Recent Activity</h4>
                      <div className="space-y-3">
                        {[
                          { action: 'Uploaded Math Quiz Results', time: '2h ago' },
                          { action: 'Marked Attendance for Class 10-A', time: '4h ago' },
                          { action: 'Updated Lesson Plan', time: 'Yesterday' },
                        ].map((act, i) => (
                          <div key={i} className="flex items-center gap-3 text-xs">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <p className="text-gray-300 flex-1">{act.action}</p>
                            <span className="text-gray-600">{act.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Leave History</h4>
                        <span className="text-[10px] font-bold text-blue-500">Total: 4 Days</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 bg-white/5 rounded-lg text-center">
                          <p className="text-[10px] text-gray-500 uppercase">Casual</p>
                          <p className="text-sm font-bold">2</p>
                        </div>
                        <div className="p-2 bg-white/5 rounded-lg text-center">
                          <p className="text-[10px] text-gray-500 uppercase">Sick</p>
                          <p className="text-sm font-bold">2</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Teacher Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Add New Teacher</h3>
                <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                setShowAddModal(false);
                showToast('New teacher profile created successfully!', 'success');
              }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="Dr. John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Subject</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="Mathematics" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="john.doe@edu.com" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Monthly Salary</label>
                    <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="75000" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Experience (Years)</label>
                    <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="5" required />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20">
                  Create Teacher Profile
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Substitute Assignment Modal */}
      <AnimatePresence>
        {showSubstituteModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSubstituteModal(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold">Assign Substitute Teacher</h3>
                  <p className="text-sm text-gray-500 mt-1">Select from available teachers currently in free periods.</p>
                </div>
                <button onClick={() => setShowSubstituteModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {freeTeachers.map((teacher) => (
                  <div key={teacher.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <img src={teacher.image} className="w-12 h-12 rounded-xl object-cover" alt={teacher.name} />
                      <div>
                        <h4 className="font-bold">{teacher.name}</h4>
                        <p className="text-xs text-blue-400">{teacher.subject} • {teacher.experience}y Exp</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setShowSubstituteModal(false);
                        showToast(`Substitute assigned: ${teacher.name} for Class 8-B`, 'success');
                      }}
                      className="px-4 py-2 bg-blue-600/10 text-blue-500 text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2"
                    >
                      Assign Now <ArrowRight className="w-3 h-3" />
                    </button>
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
