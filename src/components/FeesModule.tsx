import React, { useState } from 'react';
import { 
  CreditCard, 
  Wallet, 
  TrendingUp, 
  AlertCircle, 
  Search, 
  Filter, 
  Download,
  ArrowUpRight,
  ChevronDown,
  PieChart as PieIcon,
  Zap,
  Home,
  Bus,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from '@/src/lib/utils';

interface StudentFee {
  id: string;
  name: string;
  grade: string;
  section: string;
  tuition: { total: number; paid: number };
  hostel: { total: number; paid: number; enrolled: boolean };
  bus: { total: number; paid: number; enrolled: boolean };
  scholarship: { amount: number; type: string; active: boolean };
  status: 'paid' | 'pending' | 'unpaid';
}

const generateStudentFees = (): StudentFee[] => {
  const students: StudentFee[] = [];
  const grades = ['LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const sections = ['A', 'B', 'C', 'D'];
  const names = ['Alice Johnson', 'Bob Smith', 'Charlie Brown', 'Diana Prince', 'Ethan Hunt', 'Fiona Gallagher', 'George Miller', 'Hannah Abbott', 'Ian Wright', 'Jane Doe'];
  const scholarshipTypes = ['Merit Based', 'Sports Excellence', 'Financial Aid', 'Artistic Talent'];

  grades.forEach((grade) => {
    sections.forEach((section) => {
      // Generate approx 22 students per section to reach ~1240 total
      const count = 22 + (Math.floor(Math.random() * 3) - 1); // 21, 22, or 23
      for (let i = 0; i < count; i++) {
        const id = `S-${grade}-${section}-${i + 1000}`;
        const name = names[Math.floor(Math.random() * names.length)] + " " + (i + 1);
        
        const hasHostel = Math.random() > 0.7;
        const hasBus = Math.random() > 0.4;
        const hasScholarship = Math.random() > 0.85;
        
        const tuitionTotal = 30000 + (grades.indexOf(grade) * 2000);
        const scholarshipAmount = hasScholarship ? Math.floor(tuitionTotal * 0.25) : 0;
        const adjustedTuitionTotal = tuitionTotal - scholarshipAmount;
        
        const tuitionPaid = Math.random() > 0.3 ? adjustedTuitionTotal : Math.random() > 0.5 ? adjustedTuitionTotal / 2 : 0;
        
        const hostelTotal = hasHostel ? 15000 : 0;
        const hostelPaid = hasHostel ? (Math.random() > 0.5 ? hostelTotal : 0) : 0;
        
        const busTotal = hasBus ? 8000 : 0;
        const busPaid = hasBus ? (Math.random() > 0.5 ? busTotal : 0) : 0;
        
        const totalExpected = adjustedTuitionTotal + hostelTotal + busTotal;
        const totalPaid = tuitionPaid + hostelPaid + busPaid;
        
        let status: 'paid' | 'pending' | 'unpaid' = 'unpaid';
        if (totalPaid >= totalExpected) status = 'paid';
        else if (totalPaid > 0) status = 'pending';

        students.push({
          id,
          name,
          grade,
          section,
          tuition: { total: tuitionTotal, paid: tuitionPaid },
          hostel: { total: hostelTotal, paid: hostelPaid, enrolled: hasHostel },
          bus: { total: busTotal, paid: busPaid, enrolled: hasBus },
          scholarship: { 
            amount: scholarshipAmount, 
            type: scholarshipTypes[Math.floor(Math.random() * scholarshipTypes.length)],
            active: hasScholarship 
          },
          status
        });
      }
    });
  });

  return students;
};

const allStudentFees = generateStudentFees();

export default function FeesModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<StudentFee | null>(null);
  const [reminderSent, setReminderSent] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const handlePayFee = (student: StudentFee) => {
    const totalExpected = (student.tuition.total - student.scholarship.amount) + student.hostel.total + student.bus.total;
    const totalPaid = student.tuition.paid + student.hostel.paid + student.bus.paid;
    const amount = totalExpected - totalPaid;
    
    if (amount <= 0) return;

    const gpayUrl = `https://pay.google.com/gp/v/home/pay?amount=${amount}&currency=INR&merchant=EduCommand_School_OS`;
    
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

  const filteredFees = allStudentFees.filter(fee => {
    const matchesSearch = fee.name.toLowerCase().includes(searchQuery.toLowerCase()) || fee.id.includes(searchQuery);
    const matchesGrade = selectedGrade === 'All' || fee.grade === selectedGrade;
    const matchesStatus = selectedStatus === 'All' || fee.status === selectedStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const stats = {
    total: allStudentFees.length,
    paid: allStudentFees.filter(f => f.status === 'paid').length,
    pending: allStudentFees.filter(f => f.status === 'pending').length,
    unpaid: allStudentFees.filter(f => f.status === 'unpaid').length,
    totalExpected: allStudentFees.reduce((acc, f) => acc + (f.tuition.total - f.scholarship.amount) + f.hostel.total + f.bus.total, 0),
    totalCollected: allStudentFees.reduce((acc, f) => acc + f.tuition.paid + f.hostel.paid + f.bus.paid, 0),
  };

  const handleSendReminder = () => {
    setReminderSent(true);
    setTimeout(() => setReminderSent(false), 3000);
  };

  const handleDownload = () => {
    const headers = ['ID', 'Name', 'Grade', 'Section', 'Tuition Total', 'Tuition Paid', 'Hostel Total', 'Hostel Paid', 'Bus Total', 'Bus Paid', 'Scholarship Amount', 'Scholarship Type', 'Total Expected', 'Total Paid', 'Status'];
    const csvRows = filteredFees.map(fee => {
      const totalExpected = (fee.tuition.total - fee.scholarship.amount) + fee.hostel.total + fee.bus.total;
      const totalPaid = fee.tuition.paid + fee.hostel.paid + fee.bus.paid;
      return [
        fee.id,
        `"${fee.name}"`,
        fee.grade,
        fee.section,
        fee.tuition.total,
        fee.tuition.paid,
        fee.hostel.total,
        fee.hostel.paid,
        fee.bus.total,
        fee.bus.paid,
        fee.scholarship.amount,
        `"${fee.scholarship.type}"`,
        totalExpected,
        totalPaid,
        fee.status
      ].join(',');
    });

    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Student_Fees_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadReceipt = (student: StudentFee) => {
    const totalPaid = student.tuition.paid + student.hostel.paid + student.bus.paid;
    const receiptText = `
SMART SCHOOL OS - OFFICIAL FEE RECEIPT
---------------------------------------
Receipt No: #REC-${student.id.split('-').pop()}-${new Date().getTime().toString().slice(-4)}
Date: ${new Date().toLocaleDateString()}

STUDENT INFORMATION
Name: ${student.name}
ID: ${student.id}
Grade: ${student.grade} - ${student.section}

FEE BREAKDOWN
Tuition Fee: ${formatCurrency(student.tuition.paid)} (Total: ${formatCurrency(student.tuition.total - student.scholarship.amount)})
${student.scholarship.active ? `Scholarship: -${formatCurrency(student.scholarship.amount)} (${student.scholarship.type})` : ''}
${student.hostel.enrolled ? `Hostel Fee: ${formatCurrency(student.hostel.paid)} (Total: ${formatCurrency(student.hostel.total)})` : ''}
${student.bus.enrolled ? `Bus Fee: ${formatCurrency(student.bus.paid)} (Total: ${formatCurrency(student.bus.total)})` : ''}

---------------------------------------
TOTAL PAID: ${formatCurrency(totalPaid)}
STATUS: ${student.status.toUpperCase()}
---------------------------------------
Generated by Smart School OS Digital Assistant
    `;

    const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Receipt_${student.name.replace(/\s+/g, '_')}.txt`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const feeDistribution = [
    { name: 'Tuition', value: Math.round((allStudentFees.reduce((acc, f) => acc + f.tuition.paid, 0) / stats.totalCollected) * 100), color: '#3b82f6' },
    { name: 'Hostel', value: Math.round((allStudentFees.reduce((acc, f) => acc + f.hostel.paid, 0) / stats.totalCollected) * 100), color: '#f59e0b' },
    { name: 'Bus', value: Math.round((allStudentFees.reduce((acc, f) => acc + f.bus.paid, 0) / stats.totalCollected) * 100), color: '#10b981' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {[
          { label: 'Total Students', value: stats.total, icon: BookOpen, color: 'purple' },
          { label: 'Total Expected', value: formatCurrency(stats.totalExpected), icon: CreditCard, color: 'blue' },
          { label: 'Total Collected', value: formatCurrency(stats.totalCollected), icon: Wallet, color: 'green' },
          { label: 'Paid Members', value: stats.paid, icon: CheckCircle2, color: 'green' },
          { label: 'Pending Members', value: stats.pending, icon: Clock, color: 'amber' },
          { label: 'Unpaid Members', value: stats.unpaid, icon: XCircle, color: 'red' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center mb-4",
              stat.color === 'blue' && "bg-blue-500/10 text-blue-500",
              stat.color === 'green' && "bg-green-500/10 text-green-500",
              stat.color === 'amber' && "bg-amber-500/10 text-amber-500",
              stat.color === 'red' && "bg-red-500/10 text-red-500",
              stat.color === 'purple' && "bg-purple-500/10 text-purple-500",
            )}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fee Distribution Chart */}
        <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <h3 className="text-lg font-bold">Fee Distribution</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={feeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {feeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {feeDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-400">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Financial Prediction */}
        <div className="lg:col-span-2 p-6 bg-blue-600/5 border border-blue-500/10 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold">AI Financial Prediction</h3>
                <p className="text-sm text-gray-500">Expected collection for April 2026</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-400 tracking-tight">{formatCurrency(680000)}</p>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">92% Confidence Score</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-1">
              <p className="text-xs text-gray-500">Projected Growth</p>
              <p className="text-lg font-bold text-green-500">+12.4%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-1">
              <p className="text-xs text-gray-500">Default Risk</p>
              <p className="text-lg font-bold text-amber-500">Low (4.2%)</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-1">
              <p className="text-xs text-gray-500">Scholarship Impact</p>
              <p className="text-lg font-bold text-purple-500">5.8%</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 italic">"Based on historical trends, 85% of pending fees are likely to be cleared by the 15th of this month. Automated reminders are scheduled for overdue accounts."</p>
        </div>
      </div>

      {/* Student Fee Table */}
      <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-bold">Student Fee Records</h3>
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
              Showing {filteredFees.length} of {stats.total} students
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search student or ID..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select 
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="bg-white dark:bg-[#1a1a1a] border border-white/10 rounded-xl py-2 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="All" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">All Grades</option>
              {['LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(g => (
                <option key={g} value={g} className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Grade {g}</option>
              ))}
            </select>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-white dark:bg-[#1a1a1a] border border-white/10 rounded-xl py-2 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="All" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">All Status</option>
              <option value="paid" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Paid</option>
              <option value="pending" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Pending</option>
              <option value="unpaid" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Unpaid</option>
            </select>
            <button 
              onClick={handleDownload}
              className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
              title="Download CSV Report"
            >
              <Download className="w-4 h-4 text-gray-400 group-hover:text-white" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-white/5">
                <th className="pb-4 font-medium">Student Info</th>
                <th className="pb-4 font-medium">Class</th>
                <th className="pb-4 font-medium">Tuition</th>
                <th className="pb-4 font-medium">Hostel</th>
                <th className="pb-4 font-medium">Bus</th>
                <th className="pb-4 font-medium">Total Paid</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredFees.map((fee) => {
                const totalPaid = fee.tuition.paid + fee.hostel.paid + fee.bus.paid;
                const totalExpected = (fee.tuition.total - fee.scholarship.amount) + fee.hostel.total + fee.bus.total;
                return (
                  <tr key={fee.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="py-4">
                      <p className="font-bold">{fee.name}</p>
                      <p className="text-xs text-gray-500">{fee.id}</p>
                    </td>
                    <td className="py-4 text-sm">{fee.grade}-{fee.section}</td>
                    <td className="py-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium">{formatCurrency(fee.tuition.paid)}</span>
                        <span className="text-[10px] text-gray-500">of {formatCurrency(fee.tuition.total - fee.scholarship.amount)}</span>
                        {fee.scholarship.active && (
                          <span className="text-[9px] text-purple-400 font-bold uppercase mt-0.5">-{formatCurrency(fee.scholarship.amount)} Schol.</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4">
                      {fee.hostel.enrolled ? (
                        <div className="flex flex-col">
                          <span className="text-xs font-medium">{formatCurrency(fee.hostel.paid)}</span>
                          <span className="text-[10px] text-gray-500">of {formatCurrency(fee.hostel.total)}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-600">N/A</span>
                      )}
                    </td>
                    <td className="py-4">
                      {fee.bus.enrolled ? (
                        <div className="flex flex-col">
                          <span className="text-xs font-medium">{formatCurrency(fee.bus.paid)}</span>
                          <span className="text-[10px] text-gray-500">of {formatCurrency(fee.bus.total)}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-600">N/A</span>
                      )}
                    </td>
                    <td className="py-4 text-sm font-bold text-blue-400">{formatCurrency(totalPaid)}</td>
                    <td className="py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        fee.status === 'paid' ? "bg-green-500/10 text-green-500" :
                        fee.status === 'pending' ? "bg-amber-500/10 text-amber-500" :
                        "bg-red-500/10 text-red-500"
                      )}>
                        {fee.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button 
                        onClick={() => setSelectedStudent(fee)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-all text-blue-400"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#121212] border border-white/10 rounded-3xl p-8 w-full max-w-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                  <p className="text-gray-500">ID: {selectedStudent.id} • Grade {selectedStudent.grade}-{selectedStudent.section}</p>
                </div>
                <button onClick={() => setSelectedStudent(null)} className="text-gray-500 hover:text-white">Close</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center gap-3 text-blue-500">
                    <BookOpen className="w-5 h-5" />
                    <span className="font-bold">Tuition Fee</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Total</span>
                      <span>{formatCurrency(selectedStudent.tuition.total - selectedStudent.scholarship.amount)}</span>
                    </div>
                    {selectedStudent.scholarship.active && (
                      <div className="flex justify-between text-[10px] text-purple-400">
                        <span>Scholarship Applied</span>
                        <span>-{formatCurrency(selectedStudent.scholarship.amount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Paid</span>
                      <span className="text-green-500">{formatCurrency(selectedStudent.tuition.paid)}</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full mt-2">
                      <div 
                        className="h-full bg-blue-500 rounded-full" 
                        style={{ width: `${(selectedStudent.tuition.paid / (selectedStudent.tuition.total - selectedStudent.scholarship.amount)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center gap-3 text-amber-500">
                    <Home className="w-5 h-5" />
                    <span className="font-bold">Hostel Fee</span>
                  </div>
                  {selectedStudent.hostel.enrolled ? (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Total</span>
                        <span>{formatCurrency(selectedStudent.hostel.total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Paid</span>
                        <span className="text-green-500">{formatCurrency(selectedStudent.hostel.paid)}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full mt-2">
                        <div 
                          className="h-full bg-amber-500 rounded-full" 
                          style={{ width: `${(selectedStudent.hostel.paid / selectedStudent.hostel.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">Not Enrolled</p>
                  )}
                </div>

                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center gap-3 text-green-500">
                    <Bus className="w-5 h-5" />
                    <span className="font-bold">Bus Fee</span>
                  </div>
                  {selectedStudent.bus.enrolled ? (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Total</span>
                        <span>{formatCurrency(selectedStudent.bus.total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Paid</span>
                        <span className="text-green-500">{formatCurrency(selectedStudent.bus.paid)}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full mt-2">
                        <div 
                          className="h-full bg-green-500 rounded-full" 
                          style={{ width: `${(selectedStudent.bus.paid / selectedStudent.bus.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">Not Enrolled</p>
                  )}
                </div>

                <div className="p-4 bg-purple-500/5 rounded-2xl border border-purple-500/10 space-y-4">
                  <div className="flex items-center gap-3 text-purple-500">
                    <Zap className="w-5 h-5" />
                    <span className="font-bold">Scholarship</span>
                  </div>
                  {selectedStudent.scholarship.active ? (
                    <div className="space-y-1">
                      <p className="text-xs text-gray-400">Type</p>
                      <p className="text-sm font-bold text-purple-400">{selectedStudent.scholarship.type}</p>
                      <div className="flex justify-between text-sm mt-2">
                        <span className="text-gray-500">Benefit</span>
                        <span className="text-purple-400 font-bold">{formatCurrency(selectedStudent.scholarship.amount)}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No Scholarship</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
                <div>
                  <p className="text-xs text-blue-400 font-bold uppercase">Total Outstanding</p>
                  <p className="text-3xl font-bold text-white">
                    {formatCurrency(
                      ((selectedStudent.tuition.total - selectedStudent.scholarship.amount) - selectedStudent.tuition.paid) +
                      (selectedStudent.hostel.total - selectedStudent.hostel.paid) +
                      (selectedStudent.bus.total - selectedStudent.bus.paid)
                    )}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setShowReceipt(true)}
                    className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                  >
                    View Receipt
                  </button>
                  {selectedStudent.status !== 'paid' ? (
                    <button 
                      onClick={() => handlePayFee(selectedStudent)}
                      className="px-8 py-4 bg-blue-600 text-white hover:bg-blue-700 font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
                    >
                      <CreditCard className="w-5 h-5" />
                      Pay Now
                    </button>
                  ) : (
                    <button 
                      onClick={handleSendReminder}
                      disabled={reminderSent}
                      className={cn(
                        "px-8 py-4 font-bold rounded-xl transition-all shadow-lg",
                        reminderSent 
                          ? "bg-green-600 text-white shadow-green-600/20" 
                          : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20"
                      )}
                    >
                      {reminderSent ? "Reminder Sent!" : "Send Reminder"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceipt && selectedStudent && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white text-black rounded-3xl p-8 w-full max-w-xl relative overflow-hidden shadow-2xl"
            >
              {/* Receipt Header */}
              <div className="flex justify-between items-start border-b-2 border-dashed border-gray-200 pb-6 mb-6">
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tighter text-blue-600">Smart School OS</h2>
                  <p className="text-xs text-gray-500 font-bold">OFFICIAL FEE RECEIPT</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">No: #REC-{selectedStudent.id.split('-').pop()}-{new Date().getTime().toString().slice(-4)}</p>
                  <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Student Info */}
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Student Name</p>
                  <p className="font-bold text-lg">{selectedStudent.name}</p>
                  <p className="text-sm text-gray-600">ID: {selectedStudent.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Class & Section</p>
                  <p className="font-bold text-lg">{selectedStudent.grade} - {selectedStudent.section}</p>
                </div>
              </div>

              {/* Fee Breakdown Table */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase border-b border-gray-100 pb-2">
                  <span>Description</span>
                  <span>Amount Paid</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">Tuition Fee</p>
                      {selectedStudent.scholarship.active && (
                        <p className="text-[10px] text-purple-600 font-bold italic">Scholarship Applied: {selectedStudent.scholarship.type}</p>
                      )}
                    </div>
                    <p className="font-bold text-sm">{formatCurrency(selectedStudent.tuition.paid)}</p>
                  </div>
                  {selectedStudent.hostel.enrolled && (
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-sm">Hostel Fee</p>
                      <p className="font-bold text-sm">{formatCurrency(selectedStudent.hostel.paid)}</p>
                    </div>
                  )}
                  {selectedStudent.bus.enrolled && (
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-sm">Bus Fee</p>
                      <p className="font-bold text-sm">{formatCurrency(selectedStudent.bus.paid)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Total Section */}
              <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 mb-8 relative overflow-hidden">
                <div className="flex justify-between items-center relative z-10">
                  <p className="text-sm font-bold text-gray-500 uppercase">Total Amount Paid</p>
                  <p className="text-3xl font-black text-blue-600">
                    {formatCurrency(selectedStudent.tuition.paid + selectedStudent.hostel.paid + selectedStudent.bus.paid)}
                  </p>
                </div>
                {selectedStudent.status === 'paid' && (
                  <div className="absolute -right-4 -bottom-4 opacity-10 rotate-[-15deg]">
                    <CheckCircle2 className="w-32 h-32 text-green-600" />
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="flex gap-4">
                <button 
                  onClick={() => handleDownloadReceipt(selectedStudent)}
                  className="flex-1 py-4 bg-black text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-900 transition-all"
                >
                  <Download className="w-5 h-5" />
                  Download Receipt
                </button>
                <button 
                  onClick={() => setShowReceipt(false)}
                  className="px-8 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all"
                >
                  Close
                </button>
              </div>

              {/* Paid Stamp Simulation */}
              {selectedStudent.status === 'paid' && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
                  <div className="border-8 border-green-600 px-12 py-4 rounded-3xl rotate-[-25deg]">
                    <p className="text-6xl font-black text-green-600 uppercase tracking-widest">PAID</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
