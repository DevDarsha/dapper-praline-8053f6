import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Activity, 
  FileText, 
  MessageSquare, 
  Settings, 
  LogOut,
  Users,
  Star,
  Clock,
  ChevronLeft,
  Menu,
  X,
  Phone,
  Mail,
  MoreVertical,
  Search,
  Filter,
  Edit,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminDashboardProps {
  onClose: () => void;
  onLogout: () => void;
}

export default function AdminDashboard({ onClose, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [editingAppointment, setEditingAppointment] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  React.useEffect(() => {
    const fetchAppointments = () => {
      const stored = localStorage.getItem('jjm_appointments');
      if (stored) {
        try {
          setAppointments(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to parse appointments", e);
        }
      }
    };
    fetchAppointments();
    
    window.addEventListener('storage', fetchAppointments);
    return () => window.removeEventListener('storage', fetchAppointments);
  }, []);

  const handleDelete = (id: string) => {
    const updated = appointments.filter(a => a.id !== id);
    setAppointments(updated);
    localStorage.setItem('jjm_appointments', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppointment) return;
    
    const updated = appointments.map(a => a.id === editingAppointment.id ? editingAppointment : a);
    setAppointments(updated);
    localStorage.setItem('jjm_appointments', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    setEditingAppointment(null);
  };

  const today = new Date().toISOString().split('T')[0];
  const appointmentsToday = appointments.filter(a => a.date === today).length;

  const stats = [
    { title: "Appointments Today", value: appointmentsToday.toString(), icon: Calendar, trend: "Today", trendUp: true },
    { title: "Total Services", value: "24", icon: Activity, trend: "Active", trendUp: true },
    { title: "Patient Feedback", value: "4.8/5", icon: Star, trend: "124 reviews", trendUp: true },
    { title: "Active Doctors", value: "15", icon: Users, trend: "Available", trendUp: true },
  ];

  const recentAppointments = appointments.slice(0, 4);

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          apt.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          apt.phone.includes(searchQuery);
    const matchesFilter = statusFilter === 'All' || apt.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'services', label: 'Services', icon: Activity },
    { id: 'blog', label: 'Blog Posts', icon: FileText },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const SidebarContent = () => (
    <>
      <div className="p-6 flex items-center space-x-3 border-b border-teal-900">
        <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">
          JJ
        </div>
        <span className="text-xl font-heading font-bold text-white">Admin Panel</span>
      </div>
      
      <div className="flex-grow py-6 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
              activeTab === item.id 
                ? 'bg-teal-800 text-white font-medium' 
                : 'text-teal-200 hover:bg-teal-900 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-teal-900">
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-teal-200 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-teal-950 text-teal-50 flex-col hidden md:flex fixed h-full z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-sm"
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
              className="w-64 bg-teal-950 text-teal-50 flex flex-col fixed h-full z-50 md:hidden shadow-2xl"
            >
              <button 
                onClick={() => setMobileSidebarOpen(false)}
                className="absolute top-4 right-4 text-teal-200 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col w-full">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-slate-500 hover:text-teal-600"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button 
              onClick={onClose}
              className="hidden sm:flex items-center text-slate-500 hover:text-teal-600 transition-colors text-sm font-medium"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Website
            </button>
            <h2 className="text-xl font-heading font-bold text-slate-800 hidden lg:block">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onClose}
              className="sm:hidden flex items-center text-slate-500 hover:text-teal-600 transition-colors text-sm font-medium mr-2"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Website
            </button>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">Admin User</p>
              <p className="text-xs text-slate-500">adarshathapa773@gmail.com</p>
            </div>
            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold shadow-inner">
              A
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6 md:p-8 flex-grow overflow-y-auto">
          {activeTab === 'dashboard' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                        <stat.icon className="w-6 h-6 text-teal-600" />
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${stat.trendUp ? 'bg-green-50 text-green-700' : 'bg-slate-50 text-slate-600'}`}>
                        {stat.trend}
                      </span>
                    </div>
                    <h3 className="text-3xl font-heading font-bold text-slate-900 mb-1">{stat.value}</h3>
                    <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
                  </div>
                ))}
              </div>

              {/* Recent Appointments & Feedback */}
              <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-5 sm:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-heading font-bold text-lg text-slate-900">Today's Appointments</h3>
                    <button className="text-sm text-teal-600 font-medium hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg transition-colors">View All</button>
                  </div>
                  <div className="overflow-x-auto">
                    {recentAppointments.length === 0 ? (
                      <div className="p-8 text-center text-slate-500">No bookings available</div>
                    ) : (
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-white text-slate-500 text-sm border-b border-slate-100">
                            <th className="p-4 sm:p-5 font-medium">Patient</th>
                            <th className="p-4 sm:p-5 font-medium">Service</th>
                            <th className="p-4 sm:p-5 font-medium">Time</th>
                            <th className="p-4 sm:p-5 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {recentAppointments.map((apt, i) => (
                            <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                              <td className="p-4 sm:p-5">
                                <p className="font-medium text-slate-900">{apt.patient}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{apt.id}</p>
                              </td>
                              <td className="p-4 sm:p-5 text-sm text-slate-600">{apt.service}</td>
                              <td className="p-4 sm:p-5 text-sm text-slate-600">
                                <div className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
                                  {apt.date} {apt.time}
                                </div>
                              </td>
                              <td className="p-4 sm:p-5">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                                  apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                  apt.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                  'bg-amber-100 text-amber-700'
                                }`}>
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                  <div className="p-5 sm:p-6 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-heading font-bold text-lg text-slate-900">Recent Feedback</h3>
                  </div>
                  <div className="p-5 sm:p-6 flex-grow flex flex-col gap-5">
                    {[
                      { name: "Rupali G.", rating: 5, text: "Wonderful maternity care experience. Doctors were very supportive." },
                      { name: "Bikash S.", rating: 5, text: "Affordable and smooth surgery. Highly recommended." },
                      { name: "Anjali D.", rating: 4, text: "Very professional environment and clean facilities." }
                    ].map((feedback, i) => (
                      <div key={i} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-sm text-slate-900">{feedback.name}</span>
                          <div className="flex space-x-0.5">
                            {[...Array(5)].map((_, j) => (
                              <Star key={j} className={`w-3.5 h-3.5 ${j < feedback.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">"{feedback.text}"</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-slate-100 text-center bg-slate-50/50 rounded-b-2xl">
                    <button className="text-sm text-teal-600 font-bold hover:text-teal-700 transition-colors">Manage Testimonials</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'appointments' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full"
            >
              <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
                <div>
                  <h3 className="font-heading font-bold text-xl text-slate-900">All Appointments</h3>
                  <p className="text-sm text-slate-500 mt-1">Manage and view all patient appointments</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-grow sm:flex-grow-0">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search patients, ID, phone..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-sm transition-all bg-white"
                    />
                  </div>
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-2 border border-slate-200 rounded-xl text-slate-500 hover:text-teal-600 hover:border-teal-200 hover:bg-teal-50 transition-colors outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  >
                    <option value="All">All Status</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                {filteredAppointments.length === 0 ? (
                  <div className="p-12 text-center text-slate-500">No bookings available matching your criteria</div>
                ) : (
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                      <tr className="bg-white text-slate-500 text-sm border-b border-slate-100">
                        <th className="p-4 sm:p-5 font-medium">Patient Details</th>
                        <th className="p-4 sm:p-5 font-medium">Contact Info</th>
                        <th className="p-4 sm:p-5 font-medium">Service Requested</th>
                        <th className="p-4 sm:p-5 font-medium">Date & Time</th>
                        <th className="p-4 sm:p-5 font-medium">Status</th>
                        <th className="p-4 sm:p-5 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAppointments.map((apt, i) => (
                        <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                          <td className="p-4 sm:p-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold flex-shrink-0">
                                {apt.patient.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-slate-900">{apt.patient}</p>
                                <p className="text-xs text-slate-500 mt-0.5 font-medium">{apt.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 sm:p-5">
                            <div className="space-y-1">
                              <div className="flex items-center text-sm text-slate-600">
                                <Phone className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                {apt.phone}
                              </div>
                              {apt.email && (
                                <div className="flex items-center text-sm text-slate-600">
                                  <Mail className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                  {apt.email}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="p-4 sm:p-5">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-sm font-medium">
                              {apt.service}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5">
                            <div className="space-y-1">
                              <div className="flex items-center text-sm font-medium text-slate-900">
                                <Calendar className="w-3.5 h-3.5 mr-2 text-teal-600" />
                                {apt.date}
                              </div>
                              <div className="flex items-center text-sm text-slate-500">
                                <Clock className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                {apt.time}
                              </div>
                            </div>
                          </td>
                          <td className="p-4 sm:p-5">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                              apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                              apt.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                              <button 
                                onClick={() => setEditingAppointment(apt)}
                                className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDelete(apt.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50 mt-auto">
                <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900">{filteredAppointments.length > 0 ? 1 : 0}</span> to <span className="font-medium text-slate-900">{filteredAppointments.length}</span> of <span className="font-medium text-slate-900">{filteredAppointments.length}</span> results</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed" disabled>Previous</button>
                  <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed" disabled>Next</button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'appointments' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-500 bg-white rounded-2xl border border-slate-100 shadow-sm p-8"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
                <Settings className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-slate-900 mb-3">
                {navItems.find(i => i.id === activeTab)?.label} Management
              </h3>
              <p className="text-center max-w-md text-slate-500 leading-relaxed">
                This section is currently under development. You will be able to manage and configure {navItems.find(i => i.id === activeTab)?.label?.toLowerCase()} here soon.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingAppointment && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-heading font-bold text-lg text-slate-900">Edit Appointment</h3>
                <button onClick={() => setEditingAppointment(null)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="p-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Patient Name</label>
                  <input 
                    type="text" 
                    value={editingAppointment.patient} 
                    onChange={e => setEditingAppointment({...editingAppointment, patient: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input 
                    type="text" 
                    value={editingAppointment.phone} 
                    onChange={e => setEditingAppointment({...editingAppointment, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Service</label>
                  <input 
                    type="text" 
                    value={editingAppointment.service} 
                    onChange={e => setEditingAppointment({...editingAppointment, service: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                    <input 
                      type="date" 
                      value={editingAppointment.date} 
                      onChange={e => setEditingAppointment({...editingAppointment, date: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                    <input 
                      type="text" 
                      value={editingAppointment.time} 
                      onChange={e => setEditingAppointment({...editingAppointment, time: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select 
                    value={editingAppointment.status} 
                    onChange={e => setEditingAppointment({...editingAppointment, status: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setEditingAppointment(null)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">Save Changes</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
