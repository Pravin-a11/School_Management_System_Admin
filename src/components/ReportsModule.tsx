import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  TrendingUp, 
  PieChart as PieIcon, 
  BarChart as BarIcon,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Search,
  X,
  ChevronDown,
  AlertCircle,
  FileSpreadsheet,
  FileJson,
  Printer,
  Mail,
  Bell,
  Settings,
  ArrowRight,
  Users,
  DollarSign,
  GraduationCap,
  ListChecks,
  History,
  Info,
  UserX
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const reportsData = [
  { id: 1, title: 'Monthly Attendance Report', type: 'Attendance', date: 'Mar 2026', status: 'Generated', size: '2.4 MB' },
  { id: 2, title: 'Fee Collection Summary', type: 'Finance', date: 'Q1 2026', status: 'Generated', size: '1.8 MB' },
  { id: 3, title: 'Teacher Performance Review', type: 'Academic', date: 'Term 2', status: 'In Progress', size: '-' },
  { id: 4, title: 'Transport Efficiency Audit', type: 'Transport', date: 'Mar 2026', status: 'Generated', size: '3.1 MB' },
  { id: 5, title: 'Student Enrollment Trends', type: 'Admission', date: '2025-26', status: 'Generated', size: '4.2 MB' },
  { id: 6, title: 'Library Resource Usage', type: 'Academic', date: 'Feb 2026', status: 'Generated', size: '1.2 MB' },
  { id: 7, title: 'Staff Salary Disbursement', type: 'Finance', date: 'Mar 2026', status: 'Generated', size: '0.9 MB' },
  { id: 8, title: 'Exam Result Analysis', type: 'Academic', date: 'Term 1', status: 'Generated', size: '5.6 MB' },
  { id: 9, title: 'Canteen Inventory Report', type: 'Inventory', date: 'Mar 2026', status: 'In Progress', size: '-' },
  { id: 10, title: 'Sports Meet Participation', type: 'Extracurricular', date: 'Jan 2026', status: 'Generated', size: '2.1 MB' },
];

export default function ReportsModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [activeModal, setActiveModal] = useState<{ title: string; content: React.ReactNode } | null>(null);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduledReports, setScheduledReports] = useState([
    { id: 1, title: 'Weekly Attendance', frequency: 'Weekly', nextRun: 'Apr 06, 2026', recipients: 'admin@school.edu' },
    { id: 2, title: 'Monthly Finance Summary', frequency: 'Monthly', nextRun: 'May 01, 2026', recipients: 'finance@school.edu' }
  ]);
  const [selectedAnalytics, setSelectedAnalytics] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const filteredReports = useMemo(() => {
    return reportsData.filter(report => {
      const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'All' || report.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, filterType]);

  const handleDownload = (report: any) => {
    if (report.status !== 'Generated') {
      showToast('Report is still being generated...', 'info');
      return;
    }
    
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(59, 130, 246); // Blue-600
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text('SCHOOL MANAGEMENT SYSTEM', 14, 25);
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.text(report.title, 14, 55);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Category: ${report.type}`, 14, 65);
    doc.text(`Period: ${report.date}`, 14, 70);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 75);
    
    // Summary Data
    const summaryData = [
      ['Metric', 'Value', 'Status'],
      ['Total Records', '1,240', 'Verified'],
      ['Accuracy', '99.8%', 'Optimal'],
      ['Last Updated', report.date, 'Current'],
    ];

    autoTable(doc, {
      startY: 85,
      head: [summaryData[0]],
      body: summaryData.slice(1),
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] }
    });

    // Detailed Data (Mock)
    const detailedData = [
      ['Ref ID', 'Description', 'Department', 'Amount/Value', 'Remarks'],
      [`REP-${report.id}01`, 'Monthly Audit Entry', report.type, '$4,200.00', 'Approved'],
      [`REP-${report.id}02`, 'Resource Allocation', 'Admin', '$1,500.00', 'Pending'],
      [`REP-${report.id}03`, 'Staff Contribution', 'Academic', '$800.00', 'Approved'],
      [`REP-${report.id}04`, 'Infrastructure Maintenance', 'Facilities', '$2,300.00', 'In Review'],
      [`REP-${report.id}05`, 'Digital Library Subscription', 'Library', '$1,200.00', 'Approved'],
    ];

    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 15,
      head: [detailedData[0]],
      body: detailedData.slice(1),
      theme: 'grid',
      headStyles: { fillColor: [31, 41, 55] }
    });

    // Footer
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${i} of ${pageCount} - Confidential School Report`, 105, 285, { align: 'center' });
    }

    doc.save(`${report.title.replace(/\s+/g, '_')}.pdf`);
    showToast(`${report.title} downloaded as PDF!`, 'success');
  };

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const categories = ['All', ...new Set(reportsData.map(r => r.type))];

  const analyticsData = {
    Attendance: [
      { name: 'Mon', value: 94 },
      { name: 'Tue', value: 96 },
      { name: 'Wed', value: 92 },
      { name: 'Thu', value: 95 },
      { name: 'Fri', value: 89 },
    ],
    Financial: [
      { name: 'Jan', income: 45000, expense: 32000 },
      { name: 'Feb', income: 52000, expense: 34000 },
      { name: 'Mar', income: 48000, expense: 31000 },
    ],
    Academic: [
      { subject: 'Math', score: 85 },
      { subject: 'Science', score: 78 },
      { subject: 'English', score: 92 },
      { subject: 'History', score: 74 },
      { subject: 'Arts', score: 88 },
    ]
  };

  return (
    <div className="space-y-8 pb-12 relative">
      {/* Schedule Auto-Report Modal */}
      <AnimatePresence>
        {showScheduleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600/20 text-blue-500 rounded-lg">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">Schedule Auto-Report</h3>
                </div>
                <button onClick={() => setShowScheduleModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Report to Schedule</label>
                    <select className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all">
                      {reportsData.map(r => (
                        <option key={r.id} className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">{r.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Frequency</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Daily', 'Weekly', 'Monthly'].map(freq => (
                        <button key={freq} className="py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all">
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Delivery Method</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="w-5 h-5 rounded-full border-2 border-blue-600 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
                        </div>
                        <span className="text-sm font-medium">Email</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="w-5 h-5 rounded-full border-2 border-white/10 flex items-center justify-center" />
                        <span className="text-sm font-medium">Dashboard Alert</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Recipients</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="email" 
                        placeholder="admin@school.edu"
                        className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Existing Schedules */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase">Active Schedules</label>
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
                    {scheduledReports.map(schedule => (
                      <div key={schedule.id} className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between group">
                        <div>
                          <p className="text-sm font-bold">{schedule.title}</p>
                          <p className="text-[10px] text-gray-500">{schedule.frequency} • Next: {schedule.nextRun}</p>
                        </div>
                        <button 
                          onClick={() => {
                            setScheduledReports(prev => prev.filter(s => s.id !== schedule.id));
                            showToast('Schedule removed', 'info');
                          }}
                          className="p-1.5 text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    showToast('Auto-report schedule saved!', 'success');
                    setShowScheduleModal(false);
                  }}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Save Schedule
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Analytics Detail Modal */}
      <AnimatePresence>
        {selectedAnalytics && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600/20 text-blue-500 rounded-lg">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">{selectedAnalytics} Detailed Analysis</h3>
                </div>
                <button onClick={() => setSelectedAnalytics(null)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-8">
                {selectedAnalytics === 'Attendance Analytics' ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-blue-500">
                          <Users className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Avg. Attendance</span>
                        </div>
                        <p className="text-2xl font-bold">94.2%</p>
                        <p className="text-[10px] text-gray-500 mt-1">+2.1% from last month</p>
                      </div>
                      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-amber-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Late Arrivals</span>
                        </div>
                        <p className="text-2xl font-bold">12</p>
                        <p className="text-[10px] text-gray-500 mt-1">Daily average this week</p>
                      </div>
                      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-red-500">
                          <UserX className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Chronic Absentees</span>
                        </div>
                        <p className="text-2xl font-bold">5</p>
                        <p className="text-[10px] text-gray-500 mt-1">Students with {"<"} 75% attendance</p>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                      <div className="p-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <ListChecks className="w-4 h-4 text-blue-500" />
                          Class-wise Attendance Breakdown
                        </h4>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Current Term</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="text-xs text-gray-500 uppercase border-b border-white/5">
                              <th className="p-4 font-medium">Grade / Section</th>
                              <th className="p-4 font-medium">Total Students</th>
                              <th className="p-4 font-medium">Present</th>
                              <th className="p-4 font-medium">Absent</th>
                              <th className="p-4 font-medium">Percentage</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {[
                              { grade: 'Grade 10-A', total: 40, present: 38, absent: 2, pct: '95%' },
                              { grade: 'Grade 10-B', total: 38, present: 34, absent: 4, pct: '89%' },
                              { grade: 'Grade 9-A', total: 42, present: 41, absent: 1, pct: '97%' },
                              { grade: 'Grade 9-B', total: 35, present: 32, absent: 3, pct: '91%' },
                            ].map((row, idx) => (
                              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                <td className="p-4 font-bold">{row.grade}</td>
                                <td className="p-4 text-gray-400">{row.total}</td>
                                <td className="p-4 text-green-500">{row.present}</td>
                                <td className="p-4 text-red-500">{row.absent}</td>
                                <td className="p-4">
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                      <div className="h-full bg-blue-600" style={{ width: row.pct }} />
                                    </div>
                                    <span className="font-bold text-xs">{row.pct}</span>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : selectedAnalytics === 'Financial Reports' ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-green-500">
                          <DollarSign className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Total Revenue</span>
                        </div>
                        <p className="text-2xl font-bold">$145,200</p>
                        <p className="text-[10px] text-gray-500 mt-1">Q1 2026 Collection</p>
                      </div>
                      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-red-500">
                          <TrendingUp className="rotate-180 w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Total Expenses</span>
                        </div>
                        <p className="text-2xl font-bold">$98,450</p>
                        <p className="text-[10px] text-gray-500 mt-1">Salaries, Maintenance, Utilities</p>
                      </div>
                      <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-purple-500">
                          <History className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Outstanding Fees</span>
                        </div>
                        <p className="text-2xl font-bold">$12,800</p>
                        <p className="text-[10px] text-gray-500 mt-1">42 Students pending</p>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                      <div className="p-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <FileSpreadsheet className="w-4 h-4 text-green-500" />
                          Recent Financial Transactions
                        </h4>
                        <button className="text-[10px] font-bold text-blue-500 hover:underline uppercase">View All</button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="text-xs text-gray-500 uppercase border-b border-white/5">
                              <th className="p-4 font-medium">Transaction ID</th>
                              <th className="p-4 font-medium">Description</th>
                              <th className="p-4 font-medium">Date</th>
                              <th className="p-4 font-medium">Amount</th>
                              <th className="p-4 font-medium">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {[
                              { id: 'TXN-901', desc: 'Quarterly Tuition Fee - Grade 10', date: 'Mar 28, 2026', amt: '+$45,000', status: 'Completed' },
                              { id: 'TXN-902', desc: 'Staff Salary Disbursement', date: 'Mar 31, 2026', amt: '-$32,000', status: 'Completed' },
                              { id: 'TXN-903', desc: 'Lab Equipment Purchase', date: 'Apr 01, 2026', amt: '-$4,500', status: 'Pending' },
                              { id: 'TXN-904', desc: 'Transport Fuel & Maintenance', date: 'Apr 02, 2026', amt: '-$2,100', status: 'Completed' },
                            ].map((row, idx) => (
                              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                <td className="p-4 font-mono text-xs text-gray-400">{row.id}</td>
                                <td className="p-4 font-bold">{row.desc}</td>
                                <td className="p-4 text-gray-500">{row.date}</td>
                                <td className={cn(
                                  "p-4 font-bold",
                                  row.amt.startsWith('+') ? "text-green-500" : "text-red-500"
                                )}>{row.amt}</td>
                                <td className="p-4">
                                  <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                    row.status === 'Completed' ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                                  )}>{row.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-purple-500">
                          <GraduationCap className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Overall GPA</span>
                        </div>
                        <p className="text-2xl font-bold">3.82</p>
                        <p className="text-[10px] text-gray-500 mt-1">Class of 2026 Average</p>
                      </div>
                      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-blue-500">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Pass Rate</span>
                        </div>
                        <p className="text-2xl font-bold">98.5%</p>
                        <p className="text-[10px] text-gray-500 mt-1">Term 2 Examination</p>
                      </div>
                      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-amber-500">
                          <Info className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Top Subject</span>
                        </div>
                        <p className="text-2xl font-bold">Physics</p>
                        <p className="text-[10px] text-gray-500 mt-1">Avg Score: 92/100</p>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                      <div className="p-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <BarIcon className="w-4 h-4 text-purple-500" />
                          Subject-wise Performance Analysis
                        </h4>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Academic Year 2025-26</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="text-xs text-gray-500 uppercase border-b border-white/5">
                              <th className="p-4 font-medium">Subject</th>
                              <th className="p-4 font-medium">Highest Score</th>
                              <th className="p-4 font-medium">Average Score</th>
                              <th className="p-4 font-medium">Performance Index</th>
                              <th className="p-4 font-medium">Trend</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {[
                              { subject: 'Mathematics', high: 100, avg: 82, index: 'Excellent', trend: 'up' },
                              { subject: 'Science', high: 98, avg: 78, index: 'Good', trend: 'up' },
                              { subject: 'English', high: 95, avg: 88, index: 'Excellent', trend: 'stable' },
                              { subject: 'History', high: 92, avg: 74, index: 'Average', trend: 'down' },
                            ].map((row, idx) => (
                              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                <td className="p-4 font-bold">{row.subject}</td>
                                <td className="p-4 text-gray-400">{row.high}/100</td>
                                <td className="p-4 text-gray-400">{row.avg}/100</td>
                                <td className="p-4">
                                  <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                    row.index === 'Excellent' ? "bg-green-500/10 text-green-500" :
                                    row.index === 'Good' ? "bg-blue-500/10 text-blue-500" :
                                    "bg-amber-500/10 text-amber-500"
                                  )}>{row.index}</span>
                                </td>
                                <td className="p-4">
                                  {row.trend === 'up' ? <TrendingUp className="w-4 h-4 text-green-500" /> :
                                   row.trend === 'down' ? <TrendingUp className="w-4 h-4 text-red-500 rotate-180" /> :
                                   <ArrowRight className="w-4 h-4 text-gray-500" />}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Average</p>
                    <p className="text-2xl font-bold text-white">
                      {selectedAnalytics === 'Attendance Analytics' ? '93.2%' : selectedAnalytics === 'Financial Reports' ? '$48.3k' : '85.4%'}
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Trend</p>
                    <p className="text-2xl font-bold text-green-500">+4.2%</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Status</p>
                    <p className="text-2xl font-bold text-blue-500">Optimal</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button 
                    onClick={() => setSelectedAnalytics(null)}
                    className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => {
                      showToast('Detailed analysis exported to PDF', 'success');
                      handleDownload({
                        id: 99,
                        title: `${selectedAnalytics} Detailed Analysis`,
                        type: selectedAnalytics?.split(' ')[0],
                        date: 'Current Term',
                        status: 'Generated'
                      });
                      setSelectedAnalytics(null);
                    }}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export Detailed PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">{activeModal.title}</h3>
                <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="text-gray-400 leading-relaxed">{activeModal.content}</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Confidence Score</p>
                    <p className="text-2xl font-bold text-blue-500">94.2%</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Data Points</p>
                    <p className="text-2xl font-bold text-purple-500">12.5k+</p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button 
                    onClick={() => setActiveModal(null)}
                    className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => {
                      showToast('Analysis exported to PDF', 'success');
                      setActiveModal(null);
                    }}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all"
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Generate Report Modal */}
      <AnimatePresence>
        {showGenerateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141414] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Generate New Report</h3>
                <button onClick={() => setShowGenerateModal(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Report Type</label>
                    <select className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all">
                      <option className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Attendance Summary</option>
                      <option className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Financial Audit</option>
                      <option className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Academic Performance</option>
                      <option className="bg-[#1a1a1a] text-slate-900 dark:text-white">Staff Efficiency</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Date Range</label>
                    <div className="grid grid-cols-2 gap-3">
                      <input type="date" className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" />
                      <input type="date" className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Format</label>
                    <div className="flex gap-3">
                      {['PDF', 'CSV', 'Excel'].map(format => (
                        <button key={format} className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-blue-600 hover:border-blue-600 transition-all">
                          {format}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    showToast('Report generation started...', 'info');
                    setShowGenerateModal(false);
                  }}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Generate Report
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">Reports & Analytics</h3>
          <p className="text-sm text-gray-500">Generate, filter, and export detailed performance data.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowScheduleModal(true)}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold rounded-xl transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Schedule Auto-Report
          </button>
          <button 
            onClick={() => setShowGenerateModal(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            New Report
          </button>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Attendance Analytics', icon: BarIcon, color: 'blue', count: 12, trend: '+5%', category: 'Attendance' },
          { label: 'Financial Reports', icon: TrendingUp, color: 'green', count: 8, trend: '+12%', category: 'Finance' },
          { label: 'Academic Performance', icon: PieIcon, color: 'purple', count: 15, trend: '-2%', category: 'Academic' },
        ].map((item) => (
          <div 
            key={item.label} 
            onClick={() => {
              setFilterType(item.category);
              setSelectedAnalytics(item.label);
            }}
            className="p-6 bg-[#141414] border border-white/5 rounded-2xl flex items-center gap-4 group hover:border-blue-500/30 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className={cn(
              "p-4 rounded-2xl transition-transform group-hover:scale-110 relative z-10",
              item.color === 'blue' && "bg-blue-500/10 text-blue-500",
              item.color === 'green' && "bg-green-500/10 text-green-500",
              item.color === 'purple' && "bg-purple-500/10 text-purple-500",
            )}>
              <item.icon className="w-6 h-6" />
            </div>
            <div className="relative z-10">
              <h4 className="font-bold">{item.label}</h4>
              <div className="flex items-center gap-2">
                <p className="text-xs text-gray-500">{item.count} templates</p>
                <span className={cn(
                  "text-[10px] font-bold px-1.5 py-0.5 rounded",
                  item.trend.startsWith('+') ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                )}>
                  {item.trend}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 ml-auto text-gray-700 group-hover:text-white transition-colors relative z-10" />
            <div className={cn(
              "absolute -right-4 -bottom-4 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity",
              item.color === 'blue' && "bg-blue-500",
              item.color === 'green' && "bg-green-500",
              item.color === 'purple' && "bg-purple-500",
            )} />
          </div>
        ))}
      </div>

      {/* Controls & Table */}
      <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-lg font-bold">Recent Reports</h3>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium transition-all",
                  filterType !== 'All' ? "border-blue-500/50 text-blue-400" : "hover:bg-white/10"
                )}
              >
                <Filter className="w-4 h-4" />
                {filterType}
                <ChevronDown className={cn("w-4 h-4 transition-transform", showFilterDropdown && "rotate-180")} />
              </button>
              
              <AnimatePresence>
                {showFilterDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-20 py-2 overflow-hidden"
                  >
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => {
                          setFilterType(cat);
                          setShowFilterDropdown(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 text-sm transition-colors",
                          filterType === cat ? "bg-blue-600 text-white" : "hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-gray-400"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-white/5">
                <th className="pb-4 font-medium">Report Title</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Period</th>
                <th className="pb-4 font-medium">Size</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredReports.length > 0 ? filteredReports.map((report) => (
                <tr key={report.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg">
                        <FileText className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-bold">{report.title}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-0.5 bg-white/5 border border-white/5 rounded text-[10px] text-gray-400 font-medium">
                      {report.type}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-gray-400">{report.date}</td>
                  <td className="py-4 text-sm text-gray-500 font-mono">{report.size}</td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 w-fit",
                      report.status === 'Generated' ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                    )}>
                      {report.status === 'Generated' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {report.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleDownload(report)}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          report.status === 'Generated' ? "text-blue-400 hover:bg-blue-400/10" : "text-gray-600 cursor-not-allowed"
                        )}
                        title="Download CSV"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => showToast('Opening printer dialog...', 'info')}
                        className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                        title="Print Report"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-8 h-8 opacity-20" />
                      <p>No reports found matching your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Analytics Insight */}
      <div className="p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-3xl relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Predictive Analytics</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">
            Our AI models have analyzed current trends and suggest that student enrollment for the next academic year is projected to increase by <span className="text-blue-400 font-bold">15-18%</span>. We recommend preparing for additional staff requirements in Grade 6 and Grade 9.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button 
              onClick={() => setActiveModal({
                title: 'Full Enrollment Forecast 2026-27',
                content: 'Based on historical data from the last 5 years and local demographic shifts, we anticipate a significant surge in primary school applications. The forecast indicates a peak in Grade 1 and Grade 6. Resource allocation should prioritize classroom expansion and digital infrastructure in these blocks.'
              })}
              className="px-6 py-2 bg-white text-black text-sm font-bold rounded-xl hover:bg-gray-200 transition-all"
            >
              View Full Forecast
            </button>
            <button 
              onClick={() => {
                showToast('Preparing analysis export...', 'info');
                setTimeout(() => handleDownload(reportsData[4]), 1500);
              }}
              className="px-6 py-2 bg-white/10 text-white text-sm font-bold rounded-xl border border-white/10 hover:bg-white/20 transition-all"
            >
              Export Analysis
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />
      </div>
    </div>
  );
}
