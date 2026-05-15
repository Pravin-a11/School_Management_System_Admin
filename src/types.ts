export interface SchoolStats {
  totalStudents: number;
  attendancePercentage: number;
  teachersPresent: number;
  totalTeachers: number;
  activeBuses: number;
  totalBuses: number;
  feesCollectedToday: number;
  pendingFees: number;
  openComplaints: number;
  updatedAt: string;
}

export interface AttendanceRecord {
  id?: string;
  class: string;
  section: string;
  present: number;
  absent: number;
  longLeave: number;
  date: string;
}

export interface Teacher {
  id?: string;
  name: string;
  subject: string;
  status: 'present' | 'absent' | 'on-leave';
  performanceScore: number;
  attendanceConsistency: number;
}

export interface Bus {
  id?: string;
  busNumber: string;
  status: 'running' | 'in-school' | 'maintenance';
  location: {
    lat: number;
    lng: number;
  };
  speed: number;
  delayMinutes: number;
  route: string;
}

export interface FeeRecord {
  id?: string;
  studentName: string;
  class: string;
  totalFees: number;
  paid: number;
  pending: number;
  dueDate: string;
  scholarship: boolean;
}

export interface Complaint {
  id?: string;
  source: 'parent' | 'student' | 'teacher';
  category: 'academic' | 'transport' | 'fees' | 'discipline';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'resolved';
  description: string;
  createdAt: string;
}

export interface Circular {
  id?: string;
  title: string;
  content: string;
  target: 'all' | 'class-wise' | 'staff';
  readCount: number;
  totalTarget: number;
  createdAt: string;
}

export interface Alert {
  id?: string;
  type: string;
  message: string;
  severity: 'warning' | 'critical';
  active: boolean;
  createdAt: string;
}
