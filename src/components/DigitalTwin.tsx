import React, { useState } from 'react';
import { 
  Box, 
  Users, 
  UserCheck, 
  Thermometer, 
  Wind, 
  Volume2, 
  Zap,
  Info,
  ExternalLink,
  Map as MapIcon,
  Search,
  Smile,
  Navigation,
  Wrench,
  Calendar,
  User,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Classroom {
  id: string;
  name: string;
  floor: number;
  status: 'occupied' | 'free' | 'maintenance';
  teacher: string | null;
  students: number;
  present: number;
  absent: number;
  capacity: number;
  temp: number;
  airQuality: string;
  noise: number;
  lights: boolean;
  ac: boolean;
}

const generateClassrooms = (): Classroom[] => {
  const rooms: Classroom[] = [];
  const grades = ['LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const sections = ['A', 'B', 'C', 'D'];
  const teachers = ['Sarah Johnson', 'Michael Chen', 'Emily Davis', 'Kevin Wilson', 'Robert Smith', 'Jessica Lee', 'David Brown', 'Maria Garcia', 'James Wilson', 'Linda Taylor'];

  grades.forEach((grade, gIdx) => {
    sections.forEach((section, sIdx) => {
      const floor = gIdx < 4 ? 1 : gIdx < 8 ? 2 : gIdx < 12 ? 3 : 4;
      const id = `${floor}${gIdx.toString().padStart(2, '0')}${sIdx}`;
      const status: 'occupied' | 'free' | 'maintenance' = Math.random() > 0.8 ? 'free' : Math.random() > 0.95 ? 'maintenance' : 'occupied';
      const capacity = 30;
      const present = status === 'occupied' ? Math.floor(Math.random() * 5) + 25 : 0;
      const absent = status === 'occupied' ? capacity - present : 0;
      
      rooms.push({
        id,
        name: `Class ${grade}${section}`,
        floor,
        status,
        teacher: status === 'occupied' ? teachers[Math.floor(Math.random() * teachers.length)] : null,
        students: present,
        present,
        absent,
        capacity,
        temp: 20 + Math.floor(Math.random() * 5),
        airQuality: ['Excellent', 'Good', 'Moderate'][Math.floor(Math.random() * 3)],
        noise: status === 'occupied' ? 30 + Math.floor(Math.random() * 40) : 5,
        lights: status === 'occupied',
        ac: status === 'occupied' && Math.random() > 0.5,
      });
    });
  });

  // Add Labs
  const labs = [
    { name: 'Physics Lab', floor: 4 },
    { name: 'Chemistry Lab', floor: 4 },
    { name: 'Biology Lab', floor: 4 },
    { name: 'Computer Lab 1', floor: 3 },
    { name: 'Computer Lab 2', floor: 3 },
    { name: 'Art Room', floor: 1 },
    { name: 'Library', floor: 1 },
    { name: 'Music Room', floor: 2 },
    { name: 'Auditorium', floor: 1 },
  ];

  labs.forEach((lab, idx) => {
    const id = `LAB-${idx + 1}`;
    const status: 'occupied' | 'free' | 'maintenance' = Math.random() > 0.5 ? 'occupied' : 'free';
    const capacity = 40;
    const present = status === 'occupied' ? 25 : 0;
    rooms.push({
      id,
      name: lab.name,
      floor: lab.floor,
      status,
      teacher: status === 'occupied' ? 'Specialist' : null,
      students: present,
      present,
      absent: status === 'occupied' ? capacity - present : 0,
      capacity,
      temp: 21,
      airQuality: 'Excellent',
      noise: status === 'occupied' ? 20 : 5,
      lights: status === 'occupied',
      ac: status === 'occupied',
    });
  });

  return rooms;
};

const classrooms = generateClassrooms();

export default function DigitalTwin() {
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Classroom | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCCTV, setShowCCTV] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [showAR, setShowAR] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceDetails, setMaintenanceDetails] = useState({
    details: '',
    date: '',
    technician: ''
  });

  const filteredRooms = classrooms.filter(room => 
    room.floor === selectedFloor && 
    (room.name.toLowerCase().includes(searchQuery.toLowerCase()) || room.id.includes(searchQuery))
  );

  const toggleLight = (roomId: string) => {
    if (selectedRoom && selectedRoom.id === roomId) {
      setSelectedRoom({ ...selectedRoom, lights: !selectedRoom.lights });
    }
  };

  const toggleAC = (roomId: string) => {
    if (selectedRoom && selectedRoom.id === roomId) {
      setSelectedRoom({ ...selectedRoom, ac: !selectedRoom.ac });
    }
  };

  const totalPresent = classrooms.reduce((acc, room) => acc + room.present, 0);
  const totalAbsent = classrooms.reduce((acc, room) => acc + room.absent, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Digital Twin</h2>
          <p className="text-gray-500">Live virtual model of the school campus</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-sm font-bold">Present: {totalPresent}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-sm font-bold">Absent: {totalAbsent}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
            {[1, 2, 3, 4].map((floor) => (
              <button
                key={floor}
                onClick={() => setSelectedFloor(floor)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-bold transition-all",
                  selectedFloor === floor ? "bg-blue-600 text-white shadow-lg" : "text-gray-400 hover:text-white"
                )}
              >
                Floor {floor}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowAR(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20"
          >
            <Box className="w-4 h-4" />
            AR View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Virtual Map View */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[500px] overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search rooms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-black/40 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 w-64"
                />
              </div>
            </div>

            {/* Grid Layout of Classrooms */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
              {filteredRooms.map((room) => (
                <motion.button
                  key={room.id}
                  layoutId={room.id}
                  onClick={() => setSelectedRoom(room)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "relative aspect-video rounded-2xl border-2 p-4 transition-all flex flex-col justify-between text-left",
                    room.status === 'occupied' ? "bg-blue-600/10 border-blue-500/30" :
                    room.status === 'free' ? "bg-green-600/10 border-green-500/30" :
                    "bg-gray-600/10 border-gray-500/30 opacity-50"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gray-500">#{room.id}</span>
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        room.status === 'occupied' ? "bg-blue-500 animate-pulse" :
                        room.status === 'free' ? "bg-green-500" : "bg-gray-500"
                      )} />
                    </div>
                    <h4 className="font-bold truncate">{room.name}</h4>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Users className="w-3 h-3" />
                        {room.students}/{room.capacity}
                      </div>
                      <div className="flex gap-2">
                        <span className="text-[10px] text-green-500 font-bold">P: {room.present}</span>
                        <span className="text-[10px] text-red-500 font-bold">A: {room.absent}</span>
                      </div>
                    </div>
                    {room.teacher && (
                      <div className="flex items-center gap-1 text-xs text-blue-400">
                        <UserCheck className="w-3 h-3" />
                        Live
                      </div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Background Grid Pattern */}
            <div className="absolute inset-0 -z-10 opacity-5 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>
        </div>

        {/* Room Details Panel */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {selectedRoom ? (
              <motion.div
                key={selectedRoom.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{selectedRoom.name}</h3>
                  <button onClick={() => setSelectedRoom(null)} className="text-gray-500 hover:text-white">
                    <Info className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold">Status</p>
                    <p className={cn(
                      "text-sm font-bold",
                      selectedRoom.status === 'occupied' ? "text-blue-500" : "text-green-500"
                    )}>{selectedRoom.status.toUpperCase()}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold">Teacher</p>
                    <p className="text-sm font-bold truncate">{selectedRoom.teacher || 'None'}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Attendance Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
                      <p className="text-xs text-green-500 mb-1 font-bold">Present</p>
                      <p className="text-2xl font-bold text-green-400">{selectedRoom.present}</p>
                    </div>
                    <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                      <p className="text-xs text-red-500 mb-1 font-bold">Absent</p>
                      <p className="text-2xl font-bold text-red-400">{selectedRoom.absent}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Room Controls</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => toggleLight(selectedRoom.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all flex flex-col items-center gap-2",
                        selectedRoom.lights ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-500" : "bg-white/5 border-white/10 text-gray-500"
                      )}
                    >
                      <Zap className="w-6 h-6" />
                      <span className="text-xs font-bold">Lights {selectedRoom.lights ? 'ON' : 'OFF'}</span>
                    </button>
                    <button 
                      onClick={() => toggleAC(selectedRoom.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all flex flex-col items-center gap-2",
                        selectedRoom.ac ? "bg-blue-500/20 border-blue-500/50 text-blue-500" : "bg-white/5 border-white/10 text-gray-500"
                      )}
                    >
                      <Wind className="w-6 h-6" />
                      <span className="text-xs font-bold">AC {selectedRoom.ac ? 'ON' : 'OFF'}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Environmental Sensors</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-500/10 rounded-lg">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Temp</p>
                        <p className="font-bold">{selectedRoom.temp}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Wind className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Air Quality</p>
                        <p className="font-bold">{selectedRoom.airQuality}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-500/10 rounded-lg">
                        <Volume2 className="w-4 h-4 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Noise</p>
                        <p className="font-bold">{selectedRoom.noise} dB</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-500/10 rounded-lg">
                        <Zap className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Energy</p>
                        <p className="font-bold">Normal</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-pink-500/10 rounded-lg">
                        <Smile className="w-4 h-4 text-pink-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Emotion</p>
                        <p className="font-bold text-pink-500">Happy (88%)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                  {selectedRoom.status === 'maintenance' ? (
                    <button 
                      onClick={() => setShowMaintenanceModal(true)}
                      className="col-span-2 py-3 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-700 transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-amber-600/20"
                    >
                      <Wrench className="w-4 h-4" />
                      Schedule Maintenance
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={() => setShowCCTV(true)}
                        className="py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live CCTV
                      </button>
                      <button 
                        onClick={() => setShowNav(true)}
                        className="py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <Navigation className="w-4 h-4" />
                        Navigate
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center text-gray-500">
                <MapIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Select a room to view live digital twin data</p>
              </div>
            )}
          </AnimatePresence>

          {/* Modals */}
          <AnimatePresence>
            {showMaintenanceModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-[#121212] border border-white/10 rounded-3xl p-8 w-full max-w-md relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-600/20 rounded-lg">
                        <Wrench className="w-5 h-5 text-amber-500" />
                      </div>
                      <h3 className="text-xl font-bold">Schedule Maintenance</h3>
                    </div>
                    <button onClick={() => setShowMaintenanceModal(false)} className="text-gray-500 hover:text-white">Close</button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-xs text-gray-500 mb-1 uppercase font-bold">Room</p>
                      <p className="text-sm font-bold">{selectedRoom?.name} (#{selectedRoom?.id})</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Maintenance Details</label>
                      <textarea 
                        value={maintenanceDetails.details}
                        onChange={(e) => setMaintenanceDetails({...maintenanceDetails, details: e.target.value})}
                        placeholder="Describe the issue..."
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-amber-500 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input 
                            type="date"
                            value={maintenanceDetails.date}
                            onChange={(e) => setMaintenanceDetails({...maintenanceDetails, date: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-amber-500 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Technician</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <select 
                            value={maintenanceDetails.technician}
                            onChange={(e) => setMaintenanceDetails({...maintenanceDetails, technician: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-amber-500 transition-all appearance-none"
                          >
                            <option value="">Select...</option>
                            <option value="John Doe">John Doe</option>
                            <option value="Mike Ross">Mike Ross</option>
                            <option value="Sarah Connor">Sarah Connor</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setShowMaintenanceModal(false);
                        // In a real app, we'd save this
                      }}
                      className="w-full py-4 bg-amber-600 text-white font-bold rounded-2xl shadow-lg shadow-amber-600/20 hover:bg-amber-700 transition-all mt-4"
                    >
                      Confirm Schedule
                    </button>
                  </div>
                </motion.div>
              </div>
            )}

            {showCCTV && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-[#121212] border border-white/10 rounded-3xl p-6 w-full max-w-2xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                      <h3 className="text-xl font-bold">Live CCTV Feed - {selectedRoom?.name}</h3>
                    </div>
                    <button onClick={() => setShowCCTV(false)} className="text-gray-500 hover:text-white">Close</button>
                  </div>
                  <div className="aspect-video bg-black rounded-2xl relative overflow-hidden group">
                    <img 
                      src={`https://picsum.photos/seed/${selectedRoom?.id}/1280/720`} 
                      className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
                      alt="CCTV Feed"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-sm font-mono text-blue-500">ESTABLISHING SECURE LINK...</p>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-lg text-[10px] font-mono text-white">
                      CAM_01_SEC_A
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-lg text-[10px] font-mono text-white">
                      {new Date().toLocaleString()}
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 mt-6">
                    {[1, 2, 3, 4].map(cam => (
                      <button key={cam} className="aspect-video bg-white/5 rounded-lg border border-white/10 hover:border-blue-500 transition-all text-[10px] font-bold">
                        CAM 0{cam}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {showNav && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-[#121212] border border-white/10 rounded-3xl p-6 w-full max-w-md relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Indoor Navigation</h3>
                    <button onClick={() => setShowNav(false)} className="text-gray-500 hover:text-white">Close</button>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
                      <div className="p-3 bg-blue-600 rounded-xl">
                        <Navigation className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-blue-400 font-bold uppercase">Destination</p>
                        <p className="text-lg font-bold">{selectedRoom?.name}</p>
                        <p className="text-xs text-gray-500">Floor {selectedRoom?.floor}, Wing B</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold">1</div>
                        <p className="text-sm">Take the central elevator to Floor {selectedRoom?.floor}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold">2</div>
                        <p className="text-sm">Turn right after exiting the elevator</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">3</div>
                        <p className="text-sm font-bold text-blue-500">Arrive at {selectedRoom?.name}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setShowNav(false);
                        setShowAR(true);
                      }}
                      className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
                    >
                      Start AR Navigation
                    </button>
                  </div>
                </motion.div>
              </div>
            )}

            {showAR && (
              <div className="fixed inset-0 z-[60] bg-black">
                {/* AR Camera Feed Simulation */}
                <div className="absolute inset-0 overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/school-hallway/1920/1080?blur=2" 
                    className="w-full h-full object-cover opacity-40"
                    alt="AR Background"
                  />
                  
                  {/* AR Overlays */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div 
                      animate={{ 
                        y: [0, -20, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-32 h-32 border-4 border-blue-500 rounded-full flex items-center justify-center bg-blue-500/20 backdrop-blur-md">
                        <Navigation className="w-16 h-16 text-white rotate-45" />
                      </div>
                      <div className="mt-8 bg-blue-600 px-6 py-3 rounded-2xl shadow-2xl border border-blue-400/50">
                        <p className="text-xl font-black text-white">TURN RIGHT IN 5m</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* HUD Elements */}
                  <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                    <div className="bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                      <p className="text-xs text-blue-400 font-bold uppercase mb-1">Destination</p>
                      <p className="text-lg font-bold text-white">{selectedRoom?.name}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <p className="text-xs text-gray-300">Signal: Strong (GPS + Visual)</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowAR(false)}
                      className="bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 text-red-500 px-6 py-3 rounded-xl font-bold backdrop-blur-md transition-all"
                    >
                      Exit AR
                    </button>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="max-w-md mx-auto bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-bold text-white">Progress to {selectedRoom?.name}</span>
                        <span className="text-sm font-bold text-blue-400">120m remaining</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: "0%" }}
                          animate={{ width: "65%" }}
                          className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Scanning Effect */}
                  <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.5)] pointer-events-none"
                  />
                </div>
              </div>
            )}
          </AnimatePresence>

          {/* Campus-wide IoT Summary */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
            <h4 className="font-bold flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-500" />
              Campus IoT Summary
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">Total Power Usage</span>
                </div>
                <span className="font-bold">42.5 kW</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Avg. Air Quality</span>
                </div>
                <span className="font-bold text-green-500">94/100</span>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500">Energy Usage by Floor</h5>
                <span className="text-[10px] text-blue-500 font-bold">LIVE DATA</span>
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { floor: 'F1', usage: 12.5, color: '#3b82f6' },
                    { floor: 'F2', usage: 8.2, color: '#10b981' },
                    { floor: 'F3', usage: 15.4, color: '#f59e0b' },
                    { floor: 'F4', usage: 6.4, color: '#8b5cf6' },
                  ]}>
                    <XAxis 
                      dataKey="floor" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6b7280', fontSize: 10, fontWeight: 'bold' }} 
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      contentStyle={{ backgroundColor: '#121212', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Bar dataKey="usage" radius={[4, 4, 0, 0]}>
                      {[1, 2, 3, 4].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
