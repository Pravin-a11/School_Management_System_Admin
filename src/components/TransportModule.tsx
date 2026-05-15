import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { 
  Bus, 
  MapPin, 
  Navigation, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  Search, 
  Filter,
  ChevronRight,
  TrendingUp,
  Zap,
  User,
  Users,
  Settings,
  Wrench,
  Info,
  X,
  Maximize2,
  Minimize2,
  RotateCcw,
  Bell,
  CheckCircle2,
  Phone,
  Mail,
  Calendar,
  Fuel,
  History as HistoryIcon,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const initialBuses = [
  { 
    id: 'B-102', 
    route: 'Route 4 (Downtown)', 
    status: 'running', 
    speed: 42, 
    delay: 0, 
    fuel: 85, 
    hasHazard: false,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
    students: { total: 45, present: 42, absent: 3 },
    driver: { name: 'John Doe', phone: '+91 98765 43210', experience: '8 years', license: 'DL-445566', rating: 4.8, safetyScore: 92, onTimeRate: 95 },
    cleaner: { name: 'Rahul Kumar', phone: '+91 98765 43211', experience: '3 years' },
    maintenance: { lastService: '2024-03-15', nextService: '2024-06-15', status: 'Good', reason: 'Routine check' },
    location: { lat: 28.6139, lng: 77.2090 }, // New Delhi
    fuelEfficiency: [8.2, 7.9, 8.5, 8.1, 8.3] // km/L for last 5 trips
  },
  { 
    id: 'B-105', 
    route: 'Route 7 (West End)', 
    status: 'delayed', 
    speed: 12, 
    delay: 8, 
    fuel: 45, 
    hasHazard: true,
    hazardDetail: 'Road Construction at West End Junction',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400',
    students: { total: 38, present: 35, absent: 3 },
    driver: { name: 'Mike Ross', phone: '+91 98765 43212', experience: '12 years', license: 'DL-112233', rating: 4.9, safetyScore: 98, onTimeRate: 88 },
    cleaner: { name: 'Suresh Singh', phone: '+91 98765 43213', experience: '5 years' },
    maintenance: { lastService: '2024-02-20', nextService: '2024-05-20', status: 'Good', reason: 'Oil change' },
    location: { lat: 28.6200, lng: 77.2200 },
    fuelEfficiency: [7.5, 7.2, 7.8, 7.4, 7.6]
  },
  { 
    id: 'B-108', 
    route: 'Route 2 (North Hills)', 
    status: 'in-school', 
    speed: 0, 
    delay: 0, 
    fuel: 92, 
    hasHazard: false,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
    students: { total: 50, present: 48, absent: 2 },
    driver: { name: 'Sarah Connor', phone: '+91 98765 43214', experience: '10 years', license: 'DL-778899', rating: 4.7, safetyScore: 94, onTimeRate: 99 },
    cleaner: { name: 'Anita Devi', phone: '+91 98765 43215', experience: '2 years' },
    maintenance: { lastService: '2024-03-01', nextService: '2024-06-01', status: 'Good', reason: 'Tire rotation' },
    location: { lat: 28.6300, lng: 77.2300 },
    fuelEfficiency: [8.8, 8.5, 9.0, 8.7, 8.9]
  },
  { 
    id: 'B-112', 
    route: 'Route 5 (East Side)', 
    status: 'maintenance', 
    speed: 0, 
    delay: 0, 
    fuel: 10, 
    hasHazard: true,
    hazardDetail: 'Major Accident on East Side Highway',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400',
    students: { total: 42, present: 0, absent: 42 },
    driver: { name: 'David Miller', phone: '+91 98765 43216', experience: '15 years', license: 'DL-334455', rating: 4.6, safetyScore: 90, onTimeRate: 92 },
    cleaner: { name: 'Vikram Sahni', phone: '+91 98765 43217', experience: '4 years' },
    maintenance: { lastService: '2024-01-10', nextService: '2024-04-10', status: 'Critical', reason: 'Brake inspection required' },
    location: { lat: 28.6000, lng: 77.2500 },
    fuelEfficiency: [7.0, 6.8, 7.2, 6.9, 7.1]
  },
  { 
    id: 'B-115', 
    route: 'Route 9 (South Park)', 
    status: 'running', 
    speed: 38, 
    delay: 2, 
    fuel: 70, 
    hasHazard: false,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
    students: { total: 40, present: 38, absent: 2 },
    driver: { name: 'Robert Brown', phone: '+91 98765 43218', experience: '6 years', license: 'DL-990011', rating: 4.5, safetyScore: 88, onTimeRate: 90 },
    cleaner: { name: 'Amit Jha', phone: '+91 98765 43219', experience: '1 year' },
    maintenance: { lastService: '2024-03-20', nextService: '2024-06-20', status: 'Good', reason: 'AC servicing' },
    location: { lat: 28.5900, lng: 77.2100 },
    fuelEfficiency: [8.0, 7.7, 8.2, 7.9, 8.1]
  },
  { 
    id: 'B-120', 
    route: 'Route 12 (Airport Rd)', 
    status: 'running', 
    speed: 45, 
    delay: 0, 
    fuel: 88, 
    hasHazard: false,
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400',
    students: { total: 48, present: 47, absent: 1 },
    driver: { name: 'Linda White', phone: '+91 98765 43220', experience: '9 years', license: 'DL-223344', rating: 4.8, safetyScore: 96, onTimeRate: 97 },
    cleaner: { name: 'Karan Singh', phone: '+91 98765 43221', experience: '3 years' },
    maintenance: { lastService: '2024-02-28', nextService: '2024-05-28', status: 'Good', reason: 'Engine tuning' },
    location: { lat: 28.6400, lng: 77.1900 },
    fuelEfficiency: [8.5, 8.2, 8.7, 8.4, 8.6]
  }
];

const hazards = [
  { id: 'H-1', type: 'Construction', location: { lat: 28.6250, lng: 77.2150 }, severity: 'medium', description: 'Road resurfacing near Main Gate' },
  { id: 'H-2', type: 'Accident', location: { lat: 28.6050, lng: 77.2350 }, severity: 'high', description: 'Major collision on Route 5' },
  { id: 'H-3', type: 'Water Logging', location: { lat: 28.6180, lng: 77.2450 }, severity: 'low', description: 'Minor flooding after rain' },
];

// Helper to center map
function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

const createBusIcon = (status: string) => {
  const color = status === 'running' ? '#1a73e8' : // Google Blue
                status === 'delayed' ? '#ea4335' : // Google Red
                status === 'in-school' ? '#34a853' : '#fbbc04'; // Google Green/Yellow
  
  return L.divIcon({
    html: `<div class="google-marker" style="--marker-color: ${color};">
            <div class="marker-pin"></div>
            <div class="marker-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 1.1.9 2 2 2h10"></path><circle cx="7" cy="17" r="2"></circle><circle cx="15" cy="17" r="2"></circle></svg>
            </div>
          </div>`,
    className: '',
    iconSize: [36, 46],
    iconAnchor: [18, 46],
    popupAnchor: [0, -40]
  });
};

export default function TransportModule() {
  const [fleet, setFleet] = useState(initialBuses);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedBus, setSelectedBus] = useState<any>(null);
  const [mapType, setMapType] = useState<'standard' | 'satellite' | 'terrain'>('standard');
  const [showTraffic, setShowTraffic] = useState(true);
  const [mapSearch, setMapSearch] = useState('');
  const [showStreetView, setShowStreetView] = useState(false);
  const [isStreetViewLoading, setIsStreetViewLoading] = useState(false);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [is3DMode, setIs3DMode] = useState(false);
  const [showMaintenanceLog, setShowMaintenanceLog] = useState(false);
  const [activeModal, setActiveModal] = useState<{ title: string; content: React.ReactNode; type?: 'success' | 'info' | 'warning' } | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([28.6139, 77.2090]);

  const schoolCenter: [number, number] = [28.6139, 77.2090];

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    if (showStreetView) {
      setIsStreetViewLoading(true);
      const timer = setTimeout(() => setIsStreetViewLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [showStreetView]);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
  };

  const filteredFleet = fleet.filter(bus => {
    const matchesSearch = bus.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bus.driver.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'All' || 
                         (filterStatus === 'Danger' ? bus.hasHazard : bus.status === filterStatus.toLowerCase().replace(' ', '-'));
    return matchesSearch && matchesFilter;
  });

  const handleMapSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!mapSearch.trim()) return;

    const query = mapSearch.toLowerCase();
    
    // Search in buses
    const foundBus = fleet.find(bus => 
      bus.id.toLowerCase().includes(query) || 
      bus.route.toLowerCase().includes(query)
    );

    if (foundBus) {
      setMapCenter([foundBus.location.lat, foundBus.location.lng]);
      setSelectedBus(foundBus);
      showToast(`Found ${foundBus.id} on ${foundBus.route}`, 'success');
      return;
    }

    // Search in hazards
    const foundHazard = hazards.find(h => 
      h.type.toLowerCase().includes(query) || 
      h.description.toLowerCase().includes(query)
    );

    if (foundHazard) {
      setMapCenter([foundHazard.location.lat, foundHazard.location.lng]);
      showToast(`Alert: ${foundHazard.type} detected`, 'info');
      return;
    }

    // Predefined locations
    const locations: Record<string, [number, number]> = {
      'school': [28.6139, 77.2090],
      'main gate': [28.6139, 77.2090],
      'downtown': [28.6100, 77.2100],
      'city center': [28.6100, 77.2100],
    };

    if (locations[query]) {
      setMapCenter(locations[query]);
      showToast(`Navigating to ${query}`, 'info');
      return;
    }

    showToast('Location or vehicle not found', 'info');
  };

  const handleNotifyParents = () => {
    setActiveModal({
      title: 'Notifications Sent',
      content: 'All parents on delayed routes have been notified via SMS and App Notification.',
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 pb-12">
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
              <Bell className="w-5 h-5 text-blue-500" />
            )}
            <span className="text-sm font-bold text-white">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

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
                activeModal.type === 'success' ? "bg-green-600/20 text-green-500" : 
                activeModal.type === 'warning' ? "bg-red-600/20 text-red-500" : "bg-blue-600/20 text-blue-500"
              )}>
                {activeModal.type === 'success' ? <CheckCircle2 className="w-10 h-10" /> : 
                 activeModal.type === 'warning' ? <AlertTriangle className="w-10 h-10" /> : <Info className="w-10 h-10" />}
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

      {/* Live Map Preview */}
      <div className={cn(
        "relative bg-[#141414] border border-white/5 rounded-3xl overflow-hidden group transition-all duration-700 z-0 perspective-1000",
        isMapExpanded ? "h-[700px]" : "h-[450px]"
      )}>
        <div className={cn(
          "w-full h-full transition-all duration-700 preserve-3d",
          is3DMode && "rotateX-90 scale-110 translate-y-20"
        )}>
          {/* Real Leaflet Map */}
          <MapContainer 
            center={mapCenter} 
            zoom={13} 
            style={{ height: '100%', width: '100%' }}
            zoomControl={false}
          >
            <TileLayer
              url={
                mapType === 'satellite' 
                  ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                  : mapType === 'terrain'
                  ? "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
                  : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              }
              attribution='&copy; Google Maps Style'
            />
            {showTraffic && (
              <TileLayer
                url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                opacity={0.3}
              />
            )}
            <RecenterMap center={mapCenter} />
            
            {fleet.map((bus) => (
              <Marker 
                key={bus.id} 
                position={[bus.location.lat, bus.location.lng]}
                icon={createBusIcon(bus.status)}
                eventHandlers={{
                  click: () => {
                    setSelectedBus(bus);
                    setMapCenter([bus.location.lat, bus.location.lng]);
                  },
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-2 min-w-[150px]">
                    <h4 className="font-bold text-gray-900">{bus.id}</h4>
                    <p className="text-xs text-gray-600">{bus.route}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                        bus.status === 'running' ? "bg-green-100 text-green-700" :
                        bus.status === 'delayed' ? "bg-amber-100 text-amber-700" :
                        bus.status === 'in-school' ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"
                      )}>
                        {bus.status.replace('-', ' ')}
                      </span>
                      <span className="text-xs font-bold text-gray-900">{bus.speed} km/h</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

            {/* Hazard Markers */}
            {hazards.map((hazard) => (
              <Marker
                key={hazard.id}
                position={[hazard.location.lat, hazard.location.lng]}
                icon={L.divIcon({
                  className: 'custom-div-icon',
                  html: `<div class="w-8 h-8 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center animate-pulse">
                          <div class="w-2 h-2 rounded-full bg-red-600"></div>
                        </div>`,
                  iconSize: [32, 32],
                  iconAnchor: [16, 16],
                })}
              >
                <Popup className="custom-popup">
                  <div className="p-2 min-w-[150px]">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <h4 className="font-bold text-red-600 uppercase text-[10px] tracking-wider">{hazard.type}</h4>
                    </div>
                    <p className="text-xs text-gray-700 font-medium">{hazard.description}</p>
                    <div className="mt-2 text-[10px] font-bold uppercase text-gray-400">
                      Severity: <span className={cn(
                        hazard.severity === 'high' ? "text-red-500" :
                        hazard.severity === 'medium' ? "text-amber-500" : "text-blue-500"
                      )}>{hazard.severity}</span>
                    </div>
                    <button 
                      onClick={() => {
                        setActiveModal({
                          title: `Hazard Alert: ${hazard.type}`,
                          content: `A ${hazard.severity} severity ${hazard.type.toLowerCase()} has been reported. ${hazard.description}. Emergency services and drivers have been notified.`,
                          type: 'warning'
                        });
                      }}
                      className="w-full mt-3 py-2 bg-red-600 text-white text-[10px] font-bold rounded-lg hover:bg-red-700 transition-all"
                    >
                      Notify Emergency Team
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Map Overlays & Controls */}
        <div className="absolute top-6 left-6 z-[10] flex flex-col gap-4 w-full max-w-md pr-12">
          {/* Danger Alert Banner */}
          <AnimatePresence>
            {hazards.some(h => h.severity === 'high') && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-red-600/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl shadow-2xl flex items-center justify-between border border-red-500/50 mb-2"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">High Severity Hazard on Route 5</span>
                </div>
                <button 
                  onClick={() => {
                    const h = hazards.find(hz => hz.severity === 'high');
                    if (h) setMapCenter([h.location.lat, h.location.lng]);
                  }} 
                  className="text-[10px] font-bold underline hover:text-white/80 transition-colors"
                >
                  View
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Google Style Search Bar */}
          <form 
            onSubmit={handleMapSearch}
            className="bg-white shadow-xl rounded-full flex items-center px-4 py-2 border border-gray-200 group focus-within:ring-2 focus-within:ring-blue-500 transition-all"
          >
            <Search className="w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search Bus ID, Route or Hazard..."
              value={mapSearch}
              onChange={(e) => setMapSearch(e.target.value)}
              className="flex-1 bg-transparent border-none focus:outline-none px-3 text-sm text-gray-800"
            />
            {mapSearch && (
              <button 
                type="button"
                onClick={() => setMapSearch('')}
                className="p-1 hover:bg-gray-100 rounded-full text-gray-400 mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="h-6 w-[1px] bg-gray-200 mx-2" />
            <button 
              type="submit"
              className="p-1 hover:bg-gray-100 rounded-full transition-all"
            >
              <Navigation className="w-5 h-5 text-blue-500" />
            </button>
          </form>

          <div className="flex gap-2">
            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-gray-200 flex items-center gap-3 shadow-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">Live Fleet Tracking</span>
            </div>
          </div>
        </div>

        {/* Right Side Controls */}
        <div className="absolute top-6 right-6 z-[10] flex flex-col gap-3">
          <div className="bg-white/90 backdrop-blur-md p-1 rounded-xl border border-gray-200 shadow-xl flex flex-col gap-1">
            <button 
              onClick={() => setMapType('standard')}
              className={cn("p-2 rounded-lg text-xs font-bold transition-all", mapType === 'standard' ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:bg-gray-100")}
            >
              Map
            </button>
            <button 
              onClick={() => setMapType('satellite')}
              className={cn("p-2 rounded-lg text-xs font-bold transition-all", mapType === 'satellite' ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:bg-gray-100")}
            >
              Satellite
            </button>
            <button 
              onClick={() => setMapType('terrain')}
              className={cn("p-2 rounded-lg text-xs font-bold transition-all", mapType === 'terrain' ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:bg-gray-100")}
            >
              Terrain
            </button>
          </div>

          <button 
            onClick={() => setIs3DMode(!is3DMode)}
            className={cn(
              "p-3 rounded-xl border transition-all flex items-center justify-center shadow-xl",
              is3DMode ? "bg-blue-600 border-blue-500 text-white" : "bg-white/90 border-gray-200 text-gray-500"
            )}
            title="Toggle 3D View"
          >
            <RotateCcw className={cn("w-5 h-5 transition-transform", is3DMode && "rotate-180")} />
          </button>

          <button 
            onClick={() => setShowTraffic(!showTraffic)}
            className={cn(
              "p-3 rounded-xl border transition-all flex items-center justify-center shadow-xl",
              showTraffic ? "bg-green-100 border-green-200 text-green-600" : "bg-white/90 border-gray-200 text-gray-500"
            )}
            title="Toggle Traffic"
          >
            <Zap className="w-5 h-5" />
          </button>

          <button 
            onClick={() => setShowStreetView(true)}
            className="p-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl text-amber-500 shadow-xl hover:bg-gray-50 transition-all"
            title="Street View"
          >
            <User className="w-5 h-5" />
          </button>

          <div className="h-4" />

          <button 
            onClick={() => setIsMapExpanded(!isMapExpanded)}
            className="p-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl text-gray-600 shadow-xl hover:bg-gray-50 transition-all"
          >
            {isMapExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-6 right-6 z-[10] flex flex-col gap-2">
          <div className="bg-white shadow-xl border border-gray-200 rounded-xl overflow-hidden flex flex-col">
            <button className="p-3 hover:bg-gray-50 border-b border-gray-100 text-gray-600 transition-all">
              <Plus className="w-5 h-5" />
            </button>
            <button className="p-3 hover:bg-gray-50 text-gray-600 transition-all">
              <Minimize2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Route Optimization Overlay */}
        <AnimatePresence>
          {is3DMode && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-6 right-6 z-[10] w-64 p-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl space-y-4"
            >
              <div className="flex items-center gap-2 text-blue-500">
                <Zap className="w-5 h-5" />
                <h4 className="font-bold text-sm">Route Optimization</h4>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Traffic Density', val: 'Low', color: 'text-green-500' },
                  { label: 'Avg Speed', val: '38 km/h', color: 'text-blue-500' },
                  { label: 'Fuel Saved', val: '12%', color: 'text-emerald-500' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{item.label}</span>
                    <span className={cn("text-xs font-bold", item.color)}>{item.val}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <button 
                  onClick={() => showToast('Routes recalculated using AI', 'success')}
                  className="w-full py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-500 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                >
                  Recalculate Routes
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected Bus Quick Info */}
        <AnimatePresence>
          {selectedBus && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-6 left-6 right-6 z-[10] p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                  <img src={selectedBus.image} alt={selectedBus.id} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white">{selectedBus.id}</h4>
                    {selectedBus.hasHazard && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white rounded-full text-[8px] font-bold animate-pulse">
                        <AlertTriangle className="w-2 h-2" /> HAZARD ON ROUTE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">{selectedBus.route}</p>
                </div>
                <div className="h-8 w-px bg-white/10 mx-2" />
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Speed</p>
                    <p className="text-sm font-bold text-white">{selectedBus.speed} <span className="text-[10px] font-normal opacity-50">km/h</span></p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Fuel</p>
                    <p className="text-sm font-bold text-white">{selectedBus.fuel}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Delay</p>
                    <p className={cn("text-sm font-bold", selectedBus.delay > 0 ? "text-red-500" : "text-green-500")}>
                      {selectedBus.delay > 0 ? `+${selectedBus.delay}m` : 'On Time'}
                    </p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedBus(null)}
                className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bus List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold">Fleet Status</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search bus, route, or driver..."
                  className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500 transition-all text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="relative">
                <select 
                  className="bg-white/5 border border-white/10 rounded-xl py-2 pl-4 pr-10 text-xs text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="All" className="bg-[#1a1a1a] text-white">All Status</option>
                  <option value="Running" className="bg-[#1a1a1a] text-white">Running</option>
                  <option value="Delayed" className="bg-[#1a1a1a] text-white">Delayed</option>
                  <option value="In School" className="bg-[#1a1a1a] text-white">In School</option>
                  <option value="Maintenance" className="bg-[#1a1a1a] text-white">Maintenance</option>
                  <option value="Danger" className="bg-[#1a1a1a] text-white">Danger Zones</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredFleet.map((bus) => (
              <motion.div
                key={bus.id}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedBus(bus)}
                className="p-4 bg-[#141414] border border-white/5 rounded-2xl flex items-center gap-6 group hover:border-blue-500/30 cursor-pointer transition-all"
              >
                <img src={bus.image} className="w-20 h-20 rounded-xl object-cover border border-white/10" alt={bus.id} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-bold group-hover:text-blue-500 transition-colors">{bus.id}</h4>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      bus.status === 'running' ? "bg-green-500/10 text-green-500" :
                      bus.status === 'delayed' ? "bg-amber-500/10 text-amber-500" :
                      bus.status === 'in-school' ? "bg-blue-500/10 text-blue-500" :
                      "bg-red-500/10 text-red-500"
                    )}>
                      {bus.status.replace('-', ' ')}
                    </span>
                    {bus.hasHazard && (
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white rounded-full text-[10px] font-bold animate-pulse">
                        <AlertTriangle className="w-3 h-3" /> DANGER
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 font-medium mb-3">{bus.route}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Navigation className="w-3 h-3" /> {bus.speed} km/h
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> {bus.delay}m delay
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Users className="w-3 h-3" /> {bus.students.present}/{bus.students.total}
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-3">
                  <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all",
                        bus.fuel > 30 ? "bg-blue-500" : "bg-red-500"
                      )} 
                      style={{ width: `${bus.fuel}%` }} 
                    />
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase">Fuel: {bus.fuel}%</p>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-[10px] font-bold text-blue-500 uppercase">View Details</span>
                    <ChevronRight className="w-4 h-4 text-blue-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Predictive Insights */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold">AI Transport Insights</h3>
          <div className="p-6 bg-blue-600/5 border border-blue-500/10 rounded-2xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <h4 className="font-bold">Predictive ETA</h4>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-xs text-gray-500 mb-1">Route 4 (Downtown)</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Estimated Arrival</span>
                  <span className="text-sm font-bold text-green-500">8:42 AM</span>
                </div>
                <p className="text-[10px] text-green-500/70 mt-1">On schedule • 4.2 km remaining</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-xs text-gray-500 mb-1">Route 7 (West End)</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Estimated Arrival</span>
                  <span className="text-sm font-bold text-amber-500">9:05 AM</span>
                </div>
                <p className="text-[10px] text-amber-500/70 mt-1">Delayed by traffic • 6.8 km remaining</p>
              </div>
            </div>
            <button 
              onClick={handleNotifyParents}
              className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              <Bell className="w-4 h-4" /> Notify Parents of Delays
            </button>
          </div>

          <div className="p-6 bg-red-600/5 border border-red-500/10 rounded-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-600/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <h4 className="font-bold">Maintenance Alerts</h4>
            </div>
            <p className="text-xs text-gray-400">Bus B-112 requires immediate brake inspection. Scheduled for maintenance today at 2:00 PM.</p>
            <button 
              onClick={() => setShowMaintenanceLog(true)}
              className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <HistoryIcon className="w-4 h-4" /> View Maintenance Log
            </button>
          </div>
        </div>
      </div>

      {/* Bus Detail Modal */}
      <AnimatePresence>
        {selectedBus && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBus(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-[#141414] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                <button 
                  onClick={() => setSelectedBus(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-8 pb-8">
                <div className="relative -mt-16 mb-8 flex items-end justify-between">
                  <div className="flex items-end gap-6">
                    <img src={selectedBus.image} className="w-32 h-32 rounded-3xl border-4 border-[#141414] shadow-xl object-cover" alt={selectedBus.id} />
                    <div className="pb-2">
                      <h3 className="text-3xl font-bold">{selectedBus.id}</h3>
                      <p className="text-blue-400 font-medium">{selectedBus.route}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 pb-2">
                    <span className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider",
                      selectedBus.status === 'running' ? "bg-green-500/10 text-green-500" :
                      selectedBus.status === 'delayed' ? "bg-amber-500/10 text-amber-500" :
                      selectedBus.status === 'in-school' ? "bg-blue-500/10 text-blue-500" :
                      "bg-red-500/10 text-red-500"
                    )}>
                      {selectedBus.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Left Column: Staff Info */}
                  <div className="space-y-6">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Driver Details
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Name</span>
                          <span className="text-sm font-bold">{selectedBus.driver.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Safety Score</span>
                          <span className="text-sm font-bold text-green-500">{selectedBus.driver.safetyScore}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">On-Time Rate</span>
                          <span className="text-sm font-bold text-blue-500">{selectedBus.driver.onTimeRate}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Rating</span>
                          <span className="text-sm font-bold text-amber-500 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-500" /> {selectedBus.driver.rating}
                          </span>
                        </div>
                        <div className="pt-2 flex gap-2">
                          <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-2">
                            <Phone className="w-3 h-3" /> Call
                          </button>
                          <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-2">
                            <Mail className="w-3 h-3" /> Message
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                        <User className="w-4 h-4" /> Cleaner Details
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Name</span>
                          <span className="text-sm font-bold">{selectedBus.cleaner.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Experience</span>
                          <span className="text-sm font-bold">{selectedBus.cleaner.experience}</span>
                        </div>
                        <div className="pt-2 flex gap-2">
                          <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-2">
                            <Phone className="w-3 h-3" /> Call
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle Column: Student & Trip Info */}
                  <div className="space-y-6">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-6">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                        <Users className="w-4 h-4" /> Student Attendance
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/10 text-center">
                          <p className="text-[10px] text-green-500 uppercase font-bold mb-1">Present</p>
                          <p className="text-2xl font-bold text-green-500">{selectedBus.students.present}</p>
                        </div>
                        <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/10 text-center">
                          <p className="text-[10px] text-red-500 uppercase font-bold mb-1">Absent</p>
                          <p className="text-2xl font-bold text-red-500">{selectedBus.students.absent}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Capacity Utilization</span>
                          <span className="font-bold">{Math.round((selectedBus.students.total / 50) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${(selectedBus.students.total / 50) * 100}%` }} />
                        </div>
                        <p className="text-[10px] text-gray-500 text-center">{selectedBus.students.total} total students assigned to this route</p>
                      </div>
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                        <Fuel className="w-4 h-4" /> Fuel Efficiency
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-end justify-between gap-1 h-16">
                          {selectedBus.fuelEfficiency.map((val: number, i: number) => (
                            <div key={i} className="flex-1 bg-blue-500/20 rounded-t-sm relative group/bar" style={{ height: `${(val / 10) * 100}%` }}>
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover/bar:opacity-100 bg-white text-black text-[8px] px-1 rounded font-bold transition-opacity">
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Avg. km/L</span>
                          <span className="text-sm font-bold">{(selectedBus.fuelEfficiency.reduce((a: number, b: number) => a + b, 0) / selectedBus.fuelEfficiency.length).toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Maintenance & Actions */}
                  <div className="space-y-6">
                    <div className={cn(
                      "p-6 rounded-2xl border space-y-4",
                      selectedBus.maintenance.status === 'Critical' ? "bg-red-500/5 border-red-500/20" : "bg-white/5 border-white/5"
                    )}>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                        <Wrench className="w-4 h-4" /> Maintenance Info
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Status</span>
                          <span className={cn(
                            "text-xs font-bold uppercase",
                            selectedBus.maintenance.status === 'Critical' ? "text-red-500" : "text-green-500"
                          )}>{selectedBus.maintenance.status}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs text-gray-400">Reason / Note</span>
                          <p className="text-sm font-medium text-gray-300">{selectedBus.maintenance.reason}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Last Service</span>
                          <span className="text-xs font-bold">{selectedBus.maintenance.lastService}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Next Service</span>
                          <span className="text-xs font-bold">{selectedBus.maintenance.nextService}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button 
                        onClick={() => {
                          showToast(`Emergency alert sent to ${selectedBus.id} driver`, 'info');
                        }}
                        className="w-full py-3 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                      >
                        <AlertTriangle className="w-4 h-4" /> Send Emergency Alert
                      </button>
                      <button 
                        onClick={() => {
                          showToast(`Route map sent to ${selectedBus.id}`, 'success');
                        }}
                        className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <Navigation className="w-4 h-4" /> Update Route
                      </button>
                      <button 
                        onClick={() => {
                          setActiveModal({
                            title: 'Route History',
                            content: `Trip history for ${selectedBus.id} shows 98% on-time performance over the last 30 days.`,
                            type: 'info'
                          });
                        }}
                        className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <HistoryIcon className="w-4 h-4" /> View Trip History
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Maintenance Log Modal */}
      <AnimatePresence>
        {showStreetView && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowStreetView(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="absolute top-6 left-6 z-20 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <div className="w-8 h-8 bg-[#fbbc04] rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20">
                  <User className="w-5 h-5 text-black" />
                </div>
                <div className="text-white">
                  <p className="text-xs font-bold uppercase tracking-wider">Google Street View</p>
                  <p className="text-[10px] opacity-70">
                    {selectedBus ? `Near ${selectedBus.route}` : 'Main Campus Entrance'}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => setShowStreetView(false)}
                className="absolute top-6 right-6 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-full h-full relative bg-[#111]">
                {isStreetViewLoading ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest animate-pulse">Loading Panorama...</p>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full h-full relative group"
                  >
                    <img 
                      src={selectedBus?.id === 'B-105' 
                        ? "https://images.unsplash.com/photo-1517733948473-98921171d210?auto=format&fit=crop&q=80&w=1920"
                        : selectedBus?.id === 'B-102'
                        ? "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920"
                        : "https://images.unsplash.com/photo-1541829070764-84a7d30dee62?auto=format&fit=crop&q=80&w=1920"
                      } 
                      className="w-full h-full object-cover" 
                      alt="Street View" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Navigation Arrows */}
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4">
                      <button className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/10 transition-all group/btn">
                        <Navigation className="w-6 h-6 -rotate-90 group-hover/btn:scale-110 transition-transform" />
                      </button>
                      <button className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/10 transition-all group/btn">
                        <Navigation className="w-6 h-6 rotate-90 group-hover/btn:scale-110 transition-transform" />
                      </button>
                    </div>

                    {/* Compass */}
                    <div className="absolute bottom-6 right-6 w-16 h-16 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <div className="relative w-10 h-10 border-2 border-white/20 rounded-full">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-red-500 rounded-full" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-white/40 rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {showMaintenanceLog && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMaintenanceLog(false)}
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
                  <h3 className="text-2xl font-bold">Fleet Maintenance Log</h3>
                  <p className="text-sm text-gray-500 mt-1">Comprehensive history of all vehicle servicing and repairs.</p>
                </div>
                <button onClick={() => setShowMaintenanceLog(false)} className="p-2 hover:bg-white/5 rounded-full transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {[
                  { id: 'B-112', date: '2024-04-03', type: 'Repair', task: 'Brake Pad Replacement', cost: '₹4,500', status: 'In Progress' },
                  { id: 'B-102', date: '2024-03-15', type: 'Service', task: 'Full Engine Service', cost: '₹12,000', status: 'Completed' },
                  { id: 'B-105', date: '2024-02-20', type: 'Repair', task: 'Oil Filter Change', cost: '₹2,200', status: 'Completed' },
                  { id: 'B-120', date: '2024-02-10', type: 'Service', task: 'Tire Replacement', cost: '₹18,000', status: 'Completed' },
                  { id: 'B-108', date: '2024-01-25', type: 'Repair', task: 'AC Gas Refill', cost: '₹3,500', status: 'Completed' },
                ].map((log, i) => (
                  <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        log.status === 'Completed' ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                      )}>
                        <Wrench className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold">{log.id}</h4>
                          <span className="text-[10px] text-gray-500">• {log.date}</span>
                        </div>
                        <p className="text-xs text-gray-400">{log.task}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{log.cost}</p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase",
                        log.status === 'Completed' ? "text-green-500" : "text-amber-500"
                      )}>{log.status}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={() => showToast('Maintenance report generated', 'success')}
                className="w-full mt-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <TrendingUp className="w-4 h-4" /> Export Full Maintenance Report
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Star = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
