import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  TrendingUp, 
  AlertCircle,
  ChevronDown,
  UserCheck,
  UserX,
  Clock,
  ChevronRight,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  MapPin,
  X,
  ArrowLeft,
  User,
  ShieldCheck,
  CreditCard,
  Cake,
  Award,
  Activity,
  CheckCircle2,
  Trophy,
  Star,
  BookOpen,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const classData = [
  { class: 'LKG-A', present: 28, absent: 2, leave: 0, total: 30 },
  { class: 'LKG-B', present: 27, absent: 3, leave: 0, total: 30 },
  { class: 'UKG-A', present: 25, absent: 5, leave: 0, total: 30 },
  { class: 'UKG-B', present: 29, absent: 1, leave: 0, total: 30 },
  { class: '1-A', present: 32, absent: 3, leave: 1, total: 36 },
  { class: '1-B', present: 34, absent: 2, leave: 0, total: 36 },
  { class: '2-A', present: 30, absent: 4, leave: 2, total: 36 },
  { class: '2-B', present: 33, absent: 3, leave: 0, total: 36 },
  { class: '3-A', present: 35, absent: 0, leave: 1, total: 36 },
  { class: '4-A', present: 28, absent: 7, leave: 0, total: 35 },
  { class: '5-A', present: 31, absent: 2, leave: 2, total: 35 },
  { class: '6-A', present: 29, absent: 5, leave: 1, total: 35 },
  { class: '7-A', present: 33, absent: 2, leave: 0, total: 35 },
  { class: '8-A', present: 25, absent: 8, leave: 2, total: 35 },
  { class: '8-B', present: 22, absent: 10, leave: 3, total: 35 },
  { class: '9-A', present: 38, absent: 2, leave: 0, total: 40 },
  { class: '10-A', present: 35, absent: 5, leave: 0, total: 40 },
  { class: '11-A', present: 42, absent: 3, leave: 0, total: 45 },
  { class: '12-A', present: 44, absent: 1, leave: 0, total: 45 },
];

const mockStudents = [
  { id: 'STU001', name: 'Arjun Sharma', photo: 'https://i.pravatar.cc/150?u=arjun', roll: '01', parent: 'Rajesh Sharma', phone: '+91 98765 43210', email: 'arjun.s@example.com', address: '123, Green Valley, Delhi', attendance: '92%', performance: 'A', bloodGroup: 'O+' },
  { id: 'STU002', name: 'Priya Patel', photo: 'https://i.pravatar.cc/150?u=priya', roll: '02', parent: 'Suresh Patel', phone: '+91 98765 43211', email: 'priya.p@example.com', address: '456, Blue Hills, Delhi', attendance: '95%', performance: 'A+', bloodGroup: 'B+' },
  { id: 'STU003', name: 'Rahul Verma', photo: 'https://i.pravatar.cc/150?u=rahul', roll: '03', parent: 'Amit Verma', phone: '+91 98765 43212', email: 'rahul.v@example.com', address: '789, Rose Garden, Delhi', attendance: '88%', performance: 'B', bloodGroup: 'A-' },
  { id: 'STU004', name: 'Ananya Iyer', photo: 'https://i.pravatar.cc/150?u=ananya', roll: '04', parent: 'Karthik Iyer', phone: '+91 98765 43213', email: 'ananya.i@example.com', address: '101, Lotus Lane, Delhi', attendance: '98%', performance: 'A+', bloodGroup: 'AB+' },
  { id: 'STU005', name: 'Ishaan Gupta', photo: 'https://i.pravatar.cc/150?u=ishaan', roll: '05', parent: 'Vikram Gupta', phone: '+91 98765 43214', email: 'ishaan.g@example.com', address: '202, Pine Street, Delhi', attendance: '75%', performance: 'C', bloodGroup: 'O-' },
  { id: 'STU006', name: 'Sanya Malhotra', photo: 'https://i.pravatar.cc/150?u=sanya', roll: '06', parent: 'Deepak Malhotra', phone: '+91 98765 43215', email: 'sanya.m@example.com', address: '303, Oak Avenue, Delhi', attendance: '91%', performance: 'A', bloodGroup: 'B-' },
  { id: 'STU007', name: 'Vikram Singh', photo: 'https://i.pravatar.cc/150?u=vikram', roll: '07', parent: 'Harsh Singh', phone: '+91 98765 43216', email: 'vikram.s@example.com', address: '404, Cedar Road, Delhi', attendance: '84%', performance: 'B+', bloodGroup: 'A+' },
  { id: 'STU008', name: 'Meera Reddy', photo: 'https://i.pravatar.cc/150?u=meera', roll: '08', parent: 'Venkat Reddy', phone: '+91 98765 43217', email: 'meera.r@example.com', address: '505, Maple Lane, Delhi', attendance: '96%', performance: 'A+', bloodGroup: 'O+' },
  { id: 'STU009', name: 'Aditya Das', photo: 'https://i.pravatar.cc/150?u=aditya', roll: '09', parent: 'Pradip Das', phone: '+91 98765 43218', email: 'aditya.d@example.com', address: '606, Birch Blvd, Delhi', attendance: '89%', performance: 'B', bloodGroup: 'AB-' },
  { id: 'STU010', name: 'Kavya Nair', photo: 'https://i.pravatar.cc/150?u=kavya', roll: '10', parent: 'Mohan Nair', phone: '+91 98765 43219', email: 'kavya.n@example.com', address: '707, Willow Way, Delhi', attendance: '93%', performance: 'A', bloodGroup: 'B+' },
  { id: 'STU011', name: 'Zoya Khan', photo: 'https://i.pravatar.cc/150?u=zoya', roll: '11', parent: 'Imran Khan', phone: '+91 98765 43220', email: 'zoya.k@example.com', address: '808, Elm Street, Delhi', attendance: '90%', performance: 'A-', bloodGroup: 'O-' },
  { id: 'STU012', name: 'Kabir Bakshi', photo: 'https://i.pravatar.cc/150?u=kabir', roll: '12', parent: 'Sanjay Bakshi', phone: '+91 98765 43221', email: 'kabir.b@example.com', address: '909, Ash Drive, Delhi', attendance: '82%', performance: 'C+', bloodGroup: 'A-' },
  { id: 'STU013', name: 'Riya Sen', photo: 'https://i.pravatar.cc/150?u=riya', roll: '13', parent: 'Alok Sen', phone: '+91 98765 43222', email: 'riya.s@example.com', address: '1010, Poplar Path, Delhi', attendance: '97%', performance: 'A+', bloodGroup: 'B+' },
  { id: 'STU014', name: 'Aryan Goel', photo: 'https://i.pravatar.cc/150?u=aryan', roll: '14', parent: 'Manoj Goel', phone: '+91 98765 43223', email: 'aryan.g@example.com', address: '1111, Spruce Street, Delhi', attendance: '85%', performance: 'B', bloodGroup: 'O+' },
  { id: 'STU015', name: 'Tara Deshmukh', photo: 'https://i.pravatar.cc/150?u=tara', roll: '15', parent: 'Vijay Deshmukh', phone: '+91 98765 43224', email: 'tara.d@example.com', address: '1212, Fir Forest, Delhi', attendance: '94%', performance: 'A', bloodGroup: 'AB+' },
  { id: 'STU016', name: 'Dev Joshi', photo: 'https://i.pravatar.cc/150?u=dev', roll: '16', parent: 'Anil Joshi', phone: '+91 98765 43225', email: 'dev.j@example.com', address: '1313, Pine Peak, Delhi', attendance: '88%', performance: 'B+', bloodGroup: 'A+' },
  { id: 'STU017', name: 'Kiara Advani', photo: 'https://i.pravatar.cc/150?u=kiara', roll: '17', parent: 'Jagdish Advani', phone: '+91 98765 43226', email: 'kiara.a@example.com', address: '1414, Rose Ridge, Delhi', attendance: '99%', performance: 'A+', bloodGroup: 'O-' },
  { id: 'STU018', name: 'Sahil Kapoor', photo: 'https://i.pravatar.cc/150?u=sahil', roll: '18', parent: 'Rishi Kapoor', phone: '+91 98765 43227', email: 'sahil.k@example.com', address: '1515, Lily Lake, Delhi', attendance: '78%', performance: 'C', bloodGroup: 'B+' },
  { id: 'STU019', name: 'Navya Naveli', photo: 'https://i.pravatar.cc/150?u=navya', roll: '19', parent: 'Nikhil Nanda', phone: '+91 98765 43228', email: 'navya.n@example.com', address: '1616, Daisy Dell, Delhi', attendance: '92%', performance: 'A', bloodGroup: 'A-' },
  { id: 'STU020', name: 'Armaan Malik', photo: 'https://i.pravatar.cc/150?u=armaan', roll: '20', parent: 'Daboo Malik', phone: '+91 98765 43229', email: 'armaan.m@example.com', address: '1717, Orchid Orchard, Delhi', attendance: '86%', performance: 'B', bloodGroup: 'AB-' },
  { id: 'STU021', name: 'Janhavi Kapoor', photo: 'https://i.pravatar.cc/150?u=janhavi', roll: '21', parent: 'Boney Kapoor', phone: '+91 98765 43230', email: 'janhavi.k@example.com', address: '1818, Tulip Terrace, Delhi', attendance: '95%', performance: 'A', bloodGroup: 'O+' },
  { id: 'STU022', name: 'Ishan Khatter', photo: 'https://i.pravatar.cc/150?u=ishan', roll: '22', parent: 'Rajesh Khatter', phone: '+91 98765 43231', email: 'ishan.k@example.com', address: '1919, Jasmine Junction, Delhi', attendance: '81%', performance: 'C+', bloodGroup: 'B-' },
  { id: 'STU023', name: 'Sara Ali Khan', photo: 'https://i.pravatar.cc/150?u=sara', roll: '23', parent: 'Saif Ali Khan', phone: '+91 98765 43232', email: 'sara.k@example.com', address: '2020, Royal Road, Delhi', attendance: '98%', performance: 'A+', bloodGroup: 'A+' },
  { id: 'STU024', name: 'Kartik Aaryan', photo: 'https://i.pravatar.cc/150?u=kartik', roll: '24', parent: 'Manish Tiwari', phone: '+91 98765 43233', email: 'kartik.a@example.com', address: '2121, Star Street, Delhi', attendance: '87%', performance: 'B', bloodGroup: 'O-' },
  { id: 'STU025', name: 'Ananya Panday', photo: 'https://i.pravatar.cc/150?u=ananya_p', roll: '25', parent: 'Chunky Panday', phone: '+91 98765 43234', email: 'ananya.p@example.com', address: '2222, Glamour Garden, Delhi', attendance: '93%', performance: 'A', bloodGroup: 'B+' },
  { id: 'STU026', name: 'Tiger Shroff', photo: 'https://i.pravatar.cc/150?u=tiger', roll: '26', parent: 'Jackie Shroff', phone: '+91 98765 43235', email: 'tiger.s@example.com', address: '2323, Action Avenue, Delhi', attendance: '89%', performance: 'B+', bloodGroup: 'A-' },
  { id: 'STU027', name: 'Disha Patani', photo: 'https://i.pravatar.cc/150?u=disha', roll: '27', parent: 'Jagdish Patani', phone: '+91 98765 43236', email: 'disha.p@example.com', address: '2424, Fitness Forest, Delhi', attendance: '96%', performance: 'A+', bloodGroup: 'AB+' },
  { id: 'STU028', name: 'Varun Dhawan', photo: 'https://i.pravatar.cc/150?u=varun', roll: '28', parent: 'David Dhawan', phone: '+91 98765 43237', email: 'varun.d@example.com', address: '2525, Comedy Court, Delhi', attendance: '84%', performance: 'B', bloodGroup: 'O+' },
  { id: 'STU029', name: 'Alia Bhatt', photo: 'https://i.pravatar.cc/150?u=alia', roll: '29', parent: 'Mahesh Bhatt', phone: '+91 98765 43238', email: 'alia.b@example.com', address: '2626, Talent Town, Delhi', attendance: '97%', performance: 'A+', bloodGroup: 'B+' },
  { id: 'STU030', name: 'Ranbir Kapoor', photo: 'https://i.pravatar.cc/150?u=ranbir', roll: '30', parent: 'Rishi Kapoor', phone: '+91 98765 43239', email: 'ranbir.k@example.com', address: '2727, Legacy Lane, Delhi', attendance: '91%', performance: 'A', bloodGroup: 'A+' },
];

export default function AttendanceModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [viewingClass, setViewingClass] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [activeModal, setActiveModal] = useState<{ title: string; content: React.ReactNode } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
  };

  const filteredClasses = classData.filter(item => {
    if (selectedGrade === 'All') return true;
    return item.class.startsWith(selectedGrade);
  });

  const displayClasses = showAllClasses ? filteredClasses : filteredClasses.slice(0, 8);

  const handleInvestigate = () => {
    setViewingClass('8-B');
  };

  if (viewingClass) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setViewingClass(null)}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-500 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Summary
          </button>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold">Class {viewingClass} Students</h2>
            <span className="px-3 py-1 bg-blue-600/10 text-blue-500 rounded-full text-xs font-bold">
              {classData.find(c => c.class === viewingClass)?.total} Total
            </span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => {
                const link = document.createElement('a');
                link.href = 'data:text/csv;charset=utf-8,Class,Present,Absent,Leave\n' + viewingClass + ',25,8,2';
                link.download = `attendance_report_${viewingClass}.csv`;
                link.click();
                showToast('Report downloaded successfully!', 'success');
              }}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Export List
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockStudents.map((student) => (
            <motion.div 
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedStudent(student)}
              className="p-6 bg-[#141414] border border-white/5 rounded-2xl cursor-pointer hover:border-blue-500/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={student.photo} className="w-16 h-16 rounded-2xl object-cover border border-white/10" alt={student.name} />
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#141414]",
                    parseInt(student.attendance) > 90 ? "bg-green-500" : "bg-red-500"
                  )} />
                </div>
                <div>
                  <h4 className="font-bold group-hover:text-blue-500 transition-colors">{student.name}</h4>
                  <p className="text-xs text-gray-500">Roll No: {student.roll} • ID: {student.id}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-500/10 text-blue-500 rounded">Grade: {student.performance}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-green-500/10 text-green-500 rounded">Att: {student.attendance}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex -space-x-2">
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      setActiveModal({ 
                        title: 'Message Sent', 
                        content: `Your message has been successfully delivered to ${student.name}'s parent (${student.parent}).` 
                      });
                    }}
                    className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center border border-white/10 hover:bg-blue-600/40 transition-all" 
                    title="Message Parent"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-500" />
                  </button>
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      setActiveModal({ 
                        title: 'Call Initiated', 
                        content: `Connecting you to ${student.parent} at ${student.phone}...` 
                      });
                    }}
                    className="w-8 h-8 rounded-full bg-green-600/20 flex items-center justify-center border border-white/10 hover:bg-green-600/40 transition-all" 
                    title="Call Parent"
                  >
                    <Phone className="w-3.5 h-3.5 text-green-500" />
                  </button>
                </div>
                <button className="text-xs font-bold text-blue-500 hover:underline">View Profile</button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Detail Modal */}
        <AnimatePresence>
          {selectedStudent && (
            <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedStudent(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-[#141414] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="px-8 pb-8">
                  <div className="relative -mt-16 mb-6">
                    <img src={selectedStudent.photo} className="w-32 h-32 rounded-3xl border-4 border-[#141414] shadow-xl object-cover" alt={selectedStudent.name} />
                    <div className="absolute bottom-2 right-2 p-2 bg-green-500 rounded-xl border-4 border-[#141414]">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                        <p className="text-gray-500">Student ID: {selectedStudent.id} • Roll No: {selectedStudent.roll}</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                          <User className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-400">Parent:</span>
                          <span className="font-medium">{selectedStudent.parent}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-400">Contact:</span>
                          <span className="font-medium">{selectedStudent.phone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-400">Email:</span>
                          <span className="font-medium">{selectedStudent.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-400">Address:</span>
                          <span className="font-medium">{selectedStudent.address}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Attendance</p>
                          <p className="text-xl font-bold text-green-500">{selectedStudent.attendance}</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Performance</p>
                          <p className="text-xl font-bold text-blue-500">{selectedStudent.performance}</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Blood Group</p>
                          <p className="text-xl font-bold text-red-500">{selectedStudent.bloodGroup}</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Behavior</p>
                          <p className="text-xl font-bold text-emerald-500">Good</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setActiveModal({ 
                            title: 'Profile Editor', 
                            content: `Profile editing interface for ${selectedStudent.name} (ID: ${selectedStudent.id}) is now active.` 
                          })}
                          className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-all"
                        >
                          Edit Profile
                        </button>
                        <button 
                          onClick={() => setActiveModal({ 
                            title: 'Academic Report', 
                            content: `Generating detailed performance and attendance analytics for ${selectedStudent.name}...` 
                          })}
                          className="flex-1 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl text-sm hover:bg-white/10 transition-all"
                        >
                          View Reports
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Digital Portfolio & Achievements */}
                  <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Digital Portfolio & Achievements</h4>
                      <button className="text-xs font-bold text-blue-500 hover:underline flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> View Full Portfolio
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                        <div className="flex items-center gap-2 text-yellow-500">
                          <Trophy className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Badges</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-[10px] font-bold rounded-lg border border-yellow-500/20">Perfect Month</span>
                          <span className="px-2 py-1 bg-blue-500/10 text-blue-500 text-[10px] font-bold rounded-lg border border-blue-500/20">Math Whiz</span>
                        </div>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                        <div className="flex items-center gap-2 text-blue-500">
                          <Star className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Streaks</span>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-black text-blue-500">15</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase">Day Attendance Streak</p>
                        </div>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                        <div className="flex items-center gap-2 text-green-500">
                          <Zap className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Rewards</span>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-black text-green-500">450</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase">Reward Points</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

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
              <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-blue-500" />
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
          { label: 'Overall Present', value: '94.2%', icon: UserCheck, color: 'green' },
          { label: 'Total Absentees', value: '42', icon: UserX, color: 'red' },
          { label: 'On Long Leave', icon: Clock, value: '12', color: 'blue' },
          { label: 'Late Entries', icon: AlertCircle, value: '8', color: 'amber' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-[#141414] border border-white/5 rounded-2xl">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center mb-4",
              stat.color === 'green' && "bg-green-500/10 text-green-500",
              stat.color === 'red' && "bg-red-500/10 text-red-500",
              stat.color === 'blue' && "bg-blue-500/10 text-blue-500",
              stat.color === 'amber' && "bg-amber-500/10 text-amber-500",
            )}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* New Feature: Academic Performance Overview */}
        <div className="lg:col-span-2 p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Academic Performance Overview</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-blue-600/10 text-blue-500 rounded-lg text-[10px] font-bold uppercase tracking-wider">Semester 1</button>
              <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider">Semester 2</button>
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search students, roll numbers, or parents..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-blue-500">
                <Award className="w-5 h-5" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Top Performers</h4>
              </div>
              <div className="space-y-3">
                {mockStudents.slice(0, 3).map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500 font-bold text-xs">#{i+1}</div>
                      <p className="text-sm font-medium">{s.name}</p>
                    </div>
                    <span className="text-sm font-bold text-green-500">{s.performance}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-purple-500">
                <TrendingUp className="w-5 h-5" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Grade Distribution</h4>
              </div>
              <div className="space-y-2">
                {[
                  { grade: 'A+', count: 12, color: 'bg-green-500' },
                  { grade: 'A', count: 45, color: 'bg-blue-500' },
                  { grade: 'B', count: 28, color: 'bg-yellow-500' },
                  { grade: 'C', count: 8, color: 'bg-red-500' },
                ].map((g) => (
                  <div key={g.grade} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500">
                      <span>{g.grade}</span>
                      <span>{g.count}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full", g.color)} style={{ width: `${g.count}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* New Feature: Upcoming Birthdays */}
        <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Upcoming Birthdays</h3>
            <Cake className="w-5 h-5 text-pink-500" />
          </div>
          <div className="space-y-4">
            {[
              { name: 'Ananya Iyer', date: 'Today', photo: 'https://i.pravatar.cc/150?u=ananya' },
              { name: 'Dev Joshi', date: 'Tomorrow', photo: 'https://i.pravatar.cc/150?u=dev' },
              { name: 'Tara Deshmukh', date: '05 April', photo: 'https://i.pravatar.cc/150?u=tara' },
            ].map((b, i) => (
              <div key={i} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <img src={b.photo} className="w-10 h-10 rounded-full object-cover border border-white/10" alt={b.name} />
                  <div>
                    <p className="text-sm font-bold">{b.name}</p>
                    <p className="text-[10px] text-gray-500">{b.date}</p>
                  </div>
                </div>
                {b.date === 'Today' && (
                  <button 
                    onClick={() => showToast(`Birthday wish sent to ${b.name}!`, 'success')}
                    className="p-2 bg-pink-500/10 text-pink-500 rounded-lg hover:bg-pink-500/20 transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all">
            View Birthday Calendar
          </button>
        </div>
      </div>

        {/* Filters & Summary */}
        <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-end gap-6">
            <div className="flex-1 space-y-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Select Grade</label>
              <div className="relative">
                <select 
                  className="w-full bg-white dark:bg-[#1a1a1a] border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 appearance-none transition-all cursor-pointer"
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                >
                  <option value="All" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">All Grades</option>
                  <option value="LKG" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">LKG</option>
                  <option value="UKG" className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">UKG</option>
                  {[1,2,3,4,5,6,7,8,9,10,11,12].map(g => (
                    <option key={g} value={g.toString()} className="bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white">Grade {g}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
            <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2">
              <Filter className="w-4 h-4" />
              Apply Advanced Filters
            </button>
            <div className="flex-1 pt-4 md:pt-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">Today's Attendance</span>
                <span className="text-xs font-bold text-green-500">94.2%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[94.2%]" />
              </div>
            </div>
          </div>
        </div>

      {/* Class-wise Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-[#141414] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Class-wise Attendance Summary</h3>
            <button 
              onClick={() => setShowAllClasses(!showAllClasses)}
              className="text-sm text-blue-400 font-medium hover:underline"
            >
              {showAllClasses ? 'Show Less' : 'View All Classes'}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-white/5">
                  <th className="pb-4 font-medium">Class & Section</th>
                  <th className="pb-4 font-medium">Present</th>
                  <th className="pb-4 font-medium">Absent</th>
                  <th className="pb-4 font-medium">Long Leave</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {displayClasses.map((item) => (
                  <tr key={item.class} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 font-bold">{item.class}</td>
                    <td className="py-4 text-green-500 font-medium">{item.present}</td>
                    <td className="py-4 text-red-500 font-medium">{item.absent}</td>
                    <td className="py-4 text-blue-500 font-medium">{item.leave}</td>
                    <td className="py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        item.absent > 5 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
                      )}>
                        {item.absent > 5 ? 'Critical' : 'Stable'}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button 
                        onClick={() => setViewingClass(item.class)}
                        className="p-2 hover:bg-blue-500/10 text-blue-500 rounded-lg transition-all flex items-center gap-2 ml-auto"
                      >
                        <span className="text-[10px] font-bold uppercase">Inspect</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* New Feature: Recent Behavioral Alerts */}
        <div className="p-6 bg-[#141414] border border-white/5 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Behavioral Alerts</h3>
            <AlertCircle className="w-5 h-5 text-rose-500" />
          </div>
          <div className="space-y-4">
            {[
              { student: 'Ishaan Gupta', class: '8-B', issue: 'Repeated Tardiness', time: '10m ago', severity: 'medium' },
              { student: 'Rahul Verma', class: '3-A', issue: 'Uniform Violation', time: '1h ago', severity: 'low' },
              { student: 'Sahil Kapoor', class: '12-A', issue: 'Unexcused Absence', time: '2h ago', severity: 'high' },
            ].map((alert, i) => (
              <div key={i} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">{alert.student}</p>
                  <span className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded uppercase font-bold",
                    alert.severity === 'high' ? "bg-rose-500/20 text-rose-500" :
                    alert.severity === 'medium' ? "bg-amber-500/20 text-amber-500" :
                    "bg-blue-500/20 text-blue-500"
                  )}>
                    {alert.severity}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{alert.issue} • {alert.class}</p>
                <p className="text-[10px] text-gray-600">{alert.time}</p>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setActiveModal({ 
              title: 'Disciplinary Logs', 
              content: 'Accessing full historical disciplinary records and behavioral tracking logs for the current academic year.' 
            })}
            className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all"
          >
            View All Disciplinary Logs
          </button>
        </div>
      </div>
    </div>
  );
}
