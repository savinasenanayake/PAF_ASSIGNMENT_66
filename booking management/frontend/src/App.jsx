import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Trash2, 
  Search,
  Bell,
  Settings,
  Plus,
  X,
  UserCheck,
  Edit2
} from 'lucide-react';
import { 
  AreaChart, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:8085/api/bookings';

function App() {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [newBooking, setNewBooking] = useState({
    userName: '',
    resourceName: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    purpose: '',
    expectedAttendees: '',
    status: 'APPROVED'
  });

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [bookingsRes, statsRes] = await Promise.all([
        axios.get(API_BASE),
        axios.get(`${API_BASE}/stats`)
      ]);
      setBookings(bookingsRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleCreateBooking = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`${API_BASE}/${currentId}`, newBooking);
        alert('Booking updated successfully!');
      } else {
        await axios.post(API_BASE, newBooking);
        alert('Booking created successfully!');
      }
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Error saving booking:', error);
      const msg = error.response?.data?.message || error.message;
      alert(`Failed to save booking: ${msg}`);
    }
  };

  const resetForm = () => {
    setNewBooking({
      userName: '',
      resourceName: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      purpose: '',
      expectedAttendees: '',
      status: 'APPROVED'
    });
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (booking) => {
    setNewBooking({
      userName: booking.userName || '',
      resourceName: booking.resourceName || '',
      startDate: booking.startDate || '',
      endDate: booking.endDate || '',
      startTime: booking.startTime || '',
      endTime: booking.endTime || '',
      purpose: booking.purpose || '',
      expectedAttendees: booking.expectedAttendees || '',
      status: booking.status || 'APPROVED'
    });
    setCurrentId(booking.id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await axios.put(`${API_BASE}/${id}/status`, { status: newStatus });
      fetchData();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const filteredBookings = bookings.filter(b => 
    b.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.resourceName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.purpose?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pieData = [
    { name: 'Approved', value: stats.approved, color: '#10b981' },
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'Rejected', value: stats.rejected, color: '#f43f5e' },
  ];

  return (
    <div className="dashboard-container">
      <div className="bg-glow"></div>
      
      <header>
        <div>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your campus bookings and resources</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn-primary" onClick={() => { resetForm(); setIsModalOpen(true); }}>
            <Plus size={20} /> Create Booking
          </button>
          <button className="action-btn"><Bell size={20} /></button>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
        </div>
      </header>

      <div className="stats-grid">
        <StatCard label="Total Bookings" value={stats.total} icon={<Calendar size={24} color="var(--primary)" />} delay={0.1} />
        <StatCard label="Pending" value={stats.pending} icon={<Clock size={24} color="var(--warning)" />} delay={0.2} />
        <StatCard label="Approved" value={stats.approved} icon={<CheckCircle size={24} color="var(--success)" />} delay={0.3} />
        <StatCard label="Rejected" value={stats.rejected} icon={<XCircle size={24} color="var(--danger)" />} delay={0.4} />
      </div>

      <div className="charts-section">
        <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <div className="chart-header"><h3 className="chart-title">Booking Trends</h3></div>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={bookings.slice(-7)}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="startDate" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="id" stroke="var(--primary)" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <div className="chart-header"><h3 className="chart-title">Status Distribution</h3></div>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div className="table-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
        <div className="table-header-row">
          <h3 className="chart-title">Recent Bookings</h3>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="text" placeholder="Search bookings..." className="search-input" style={{ paddingLeft: '2.5rem' }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Resource</th>
                <th>Date Range</th>
                <th>Time Window</th>
                <th>Attendees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredBookings.map((booking) => (
                  <motion.tr key={booking.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Users size={16} />
                        </div>
                        {booking.userName}
                      </div>
                    </td>
                    <td>{booking.resourceName}</td>
                    <td>
                      <div style={{ fontSize: '0.875rem' }}>{booking.startDate}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>to {booking.endDate}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.875rem' }}>{booking.startTime} - {booking.endTime}</div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <UserCheck size={14} color="var(--text-secondary)" />
                        {booking.expectedAttendees || 'N/A'}
                      </div>
                    </td>
                    <td><span className={`status-badge status-${booking.status?.toLowerCase() || 'pending'}`}>{booking.status || 'PENDING'}</span></td>
                    <td>
                      <div style={{ display: 'flex' }}>
                        <button className="action-btn btn-edit" onClick={() => handleEdit(booking)} title="Edit"><Edit2 size={18} /></button>
                        {booking.status !== 'APPROVED' && <button className="action-btn btn-approve" onClick={() => handleUpdateStatus(booking.id, 'APPROVED')} title="Approve"><CheckCircle size={18} /></button>}
                        {booking.status !== 'REJECTED' && <button className="action-btn btn-reject" onClick={() => handleUpdateStatus(booking.id, 'REJECTED')} title="Reject"><XCircle size={18} /></button>}
                        <button className="action-btn btn-delete" onClick={() => handleDelete(booking.id)} title="Delete"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Creation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-content" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
              <button className="action-btn" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }} onClick={() => setIsModalOpen(false)}><X size={20} /></button>
              <h2 className="modal-title">{isEditing ? 'Update Booking' : 'Create New Booking'}</h2>
              <form onSubmit={handleCreateBooking}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">User Name</label>
                    <input type="text" className="form-input" required value={newBooking.userName} onChange={(e) => setNewBooking({...newBooking, userName: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Resource Name</label>
                    <input type="text" className="form-input" required value={newBooking.resourceName} onChange={(e) => setNewBooking({...newBooking, resourceName: e.target.value})} />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input type="date" className="form-input" required value={newBooking.startDate} onChange={(e) => setNewBooking({...newBooking, startDate: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input type="date" className="form-input" required value={newBooking.endDate} onChange={(e) => setNewBooking({...newBooking, endDate: e.target.value})} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Start Time</label>
                    <input type="time" className="form-input" required value={newBooking.startTime} onChange={(e) => setNewBooking({...newBooking, startTime: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Time</label>
                    <input type="time" className="form-input" required value={newBooking.endTime} onChange={(e) => setNewBooking({...newBooking, endTime: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Expected Attendees</label>
                  <input type="number" className="form-input" placeholder="e.g. 50" value={newBooking.expectedAttendees} onChange={(e) => setNewBooking({...newBooking, expectedAttendees: e.target.value})} />
                </div>

                <div className="form-group">
                  <label className="form-label">Purpose</label>
                  <textarea className="form-input" rows="3" required value={newBooking.purpose} onChange={(e) => setNewBooking({...newBooking, purpose: e.target.value})}></textarea>
                </div>

                {isEditing && (
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-input" value={newBooking.status} onChange={(e) => setNewBooking({...newBooking, status: e.target.value})}>
                      <option value="PENDING">PENDING</option>
                      <option value="APPROVED">APPROVED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>
                  </div>
                )}
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">{isEditing ? 'Update Changes' : 'Save Booking'}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ label, value, icon, delay }) {
  return (
    <motion.div className="stat-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span className="stat-label">{label}</span>
        {icon}
      </div>
      <span className="stat-value">{value}</span>
    </motion.div>
  );
}

export default App;
