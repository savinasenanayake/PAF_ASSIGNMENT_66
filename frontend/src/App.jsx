import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  Bell, 
  User, 
  MoreVertical,
  Activity,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CampusApi } from './services/CampusApi';

const App = () => {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    status: 'PENDING',
    priority: 'Medium',
    requesterName: '',
    contact: '',
    location: '',
    resourceRoom: '',
    email: ''
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resData, resStats] = await Promise.all([
        CampusApi.getAll(),
        CampusApi.getStats()
      ]);
      setData(resData.data);
      setStats(resStats.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentRecord) {
        await CampusApi.update(currentRecord.id, formData);
      } else {
        await CampusApi.create(formData);
      }
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error("Error saving record:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await CampusApi.delete(id);
        fetchData();
      } catch (error) {
        console.error("Error deleting record:", error);
      }
    }
  };

  const openEditModal = (record) => {
    setCurrentRecord(record);
    setFormData({
      title: record.title,
      description: record.description,
      category: record.category,
      status: record.status,
      priority: record.priority,
      requesterName: record.requesterName || '',
      contact: record.contact || '',
      location: record.location || '',
      resourceRoom: record.resourceRoom || '',
      email: record.email || ''
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setCurrentRecord(null);
    setFormData({
      title: '',
      description: '',
      category: 'General',
      status: 'PENDING',
      priority: 'Medium',
      requesterName: '',
      contact: '',
      location: '',
      resourceRoom: '',
      email: ''
    });
  };

  // Mock chart data based on actual data categories
  const getChartData = () => {
    const counts = {};
    data.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  return (
    <div className="app-container">
      {/* Main Content */}
      <main className="main-content">
        <header>
          <div style={{display: 'flex', alignItems: 'center', gap: '2rem'}}>
            <div style={{
              fontSize: '1.5rem', 
              fontWeight: 700, 
              background: 'linear-gradient(to right, #818cf8, #c084fc)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <Database size={28} color="#818cf8" />
              <span>Smart Campus Hub</span>
            </div>
            <div className="header-info">
              <h1>Campus Overview</h1>
              <p>Welcome back, Admin. Here's what's happening today.</p>
            </div>
          </div>
          <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
            <div style={{position: 'relative'}}>
              <Search style={{position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} size={16} />
              <input type="text" placeholder="Search records..." style={{paddingLeft: '2.5rem', width: '250px'}} />
            </div>
            <button className="btn btn-primary" onClick={() => { resetForm(); setIsModalOpen(true); }}>
              <Plus size={20} />
              New Record
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="stats-grid">
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon"><Activity size={20} /></div>
              <MoreVertical size={16} color="var(--text-muted)" />
            </div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Records</div>
          </motion.div>
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)'}}><Clock size={20} /></div>
              <MoreVertical size={16} color="var(--text-muted)" />
            </div>
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Review</div>
          </motion.div>
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.3}} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)'}}><CheckCircle size={20} /></div>
              <MoreVertical size={16} color="var(--text-muted)" />
            </div>
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </motion.div>
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.4}} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)'}}><AlertCircle size={20} /></div>
              <MoreVertical size={16} color="var(--text-muted)" />
            </div>
            <div className="stat-value">Active</div>
            <div className="stat-label">System Status</div>
          </motion.div>
        </div>

        {/* Chart & Recent */}
        <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2.5rem'}}>
          <div className="data-section" style={{padding: '1.5rem'}}>
            <h3 style={{marginBottom: '1.5rem'}}>Distribution by Category</h3>
            <div style={{height: '300px', width: '100%'}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getChartData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip 
                    contentStyle={{backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px'}}
                    itemStyle={{color: 'var(--text-main)'}}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {getChartData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="data-section" style={{padding: '1.5rem'}}>
            <h3 style={{marginBottom: '1.5rem'}}>Quick Actions</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <button className="btn btn-outline" style={{justifyContent: 'flex-start'}}><Database size={18} /> Export DB Backup</button>
              <button className="btn btn-outline" style={{justifyContent: 'flex-start'}}><Bell size={18} /> Send Campus Alert</button>
              <button className="btn btn-outline" style={{justifyContent: 'flex-start'}}><User size={18} /> Manage Permissions</button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="data-section">
          <div className="table-header">
            <h3>Recent Records</h3>
            <div style={{display: 'flex', gap: '0.5rem'}}>
              <button className="btn btn-outline btn-icon"><Search size={16} /></button>
              <button className="btn btn-outline btn-icon"><MoreVertical size={16} /></button>
            </div>
          </div>
          <div className="table-container">
            {loading ? (
              <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-muted)'}}>Loading data...</div>
            ) : data.length === 0 ? (
              <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-muted)'}}>No records found. Add your first record!</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Requester</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div style={{fontWeight: 600}}>{item.title}</div>
                        <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{item.description}</div>
                      </td>
                      <td>{item.requesterName}</td>
                      <td>{item.contact}</td>
                      <td>
                        <div>{item.location}</div>
                        <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{item.resourceRoom}</div>
                      </td>
                      <td>{item.category}</td>
                      <td>
                        <span className={`badge badge-${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <span style={{color: item.priority === 'High' ? 'var(--danger)' : 'var(--text-main)'}}>
                          {item.priority}
                        </span>
                      </td>
                      <td>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                          <button className="btn btn-outline btn-icon" onClick={() => openEditModal(item)}>
                            <Edit size={16} />
                          </button>
                          <button className="btn btn-outline btn-icon" style={{color: 'var(--danger)'}} onClick={() => handleDelete(item.id)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{opacity: 0}} 
            animate={{opacity: 1}} 
            exit={{opacity: 0}}
            className="modal-overlay"
          >
            <motion.div 
              initial={{scale: 0.9, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.9, opacity: 0}}
              className="modal-content"
            >
              <h2>{currentRecord ? 'Edit Record' : 'Add New Record'}</h2>
              <form onSubmit={handleSubmit} style={{marginTop: '1.5rem'}}>
                <div className="form-group">
                  <label>Title</label>
                  <input 
                    name="title" 
                    value={formData.title} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="e.g. Maintenance Request"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea 
                    name="description" 
                    value={formData.description} 
                    onChange={handleInputChange} 
                    rows="3"
                    placeholder="Provide details..."
                  />
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <div className="form-group">
                    <label>Requester Name</label>
                    <input 
                      name="requesterName" 
                      value={formData.requesterName} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="form-group">
                    <label>Contact Info</label>
                    <input 
                      name="contact" 
                      value={formData.contact} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. 071-xxxxxxx"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email"
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="e.g. user@campus.edu"
                  />
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <div className="form-group">
                    <label>Location / Building</label>
                    <input 
                      name="location" 
                      value={formData.location} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. Main Library"
                    />
                  </div>
                  <div className="form-group">
                    <label>Room / Resource</label>
                    <input 
                      name="resourceRoom" 
                      value={formData.resourceRoom} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. Room 204"
                    />
                  </div>
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange}>
                      <option>General</option>
                      <option>Maintenance</option>
                      <option>Academic</option>
                      <option>Staff</option>
                      <option>IT Support</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Priority</label>
                    <select name="priority" value={formData.priority} onChange={handleInputChange}>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Urgent</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="PENDING">Pending</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>
                <div style={{display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem'}}>
                  <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Record</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
