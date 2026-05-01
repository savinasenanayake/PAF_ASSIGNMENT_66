import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Users, BookOpen, Filter, AlertCircle, Building, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import * as api from '../services/ResourceAPI';

const ResourceCatalogue = () => {
  const navigate = useNavigate();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: '', minCapacity: '', location: '' });

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const data = await api.getResources(filters);
      setResources(data);
    } catch (error) {
      console.error("Failed to load resources");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <section className="hero" style={{ marginBottom: '3rem', textAlign: 'center', padding: '2rem 0' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 'clamp(2rem, 8vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)' }}
        >
          Manage University <span style={{ color: 'var(--primary)' }}>Assets</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}
        >
          Efficiently modernize your campus operations with our centralized facility and asset management platform.
        </motion.p>
      </section>

      {/* Search & Filters */}
      <section className="search-container">
        <div className="input-group">
          <label><Search size={14} style={{ marginRight: '4px' }} /> Search Location</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="e.g. Engineering Building..." 
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
          />
        </div>
        <div className="input-group">
          <label><Filter size={14} style={{ marginRight: '4px' }} /> Resource Type</label>
          <select 
            className="input-field"
            value={filters.type}
            onChange={(e) => setFilters({...filters, type: e.target.value})}
          >
            <option value="">All Types</option>
            <option value="LECTURE_HALL">Lecture Hall</option>
            <option value="LAB">Laboratory</option>
            <option value="MEETING_ROOM">Meeting Room</option>
            <option value="EQUIPMENT">Equipment</option>
          </select>
        </div>
        <div className="input-group">
          <label><Users size={14} style={{ marginRight: '4px' }} /> Min Capacity</label>
          <input 
            type="number" 
            className="input-field" 
            placeholder="Min students..." 
            value={filters.minCapacity}
            onChange={(e) => setFilters({...filters, minCapacity: e.target.value})}
          />
        </div>
      </section>

      {/* Resource Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading assets...</div>
      ) : (
        <div className="resource-grid">
          <AnimatePresence>
            {resources.map((resource) => (
              <motion.div 
                layout
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ 
                  y: -12, 
                  scale: 1.02,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                className="resource-card"
              >
                <img src={resource.imageUrl} alt={resource.name} className="resource-image" />
                <span className={`resource-badge ${resource.status === 'ACTIVE' ? 'badge-active' : 'badge-service'}`}>
                  {resource.status}
                </span>
                
                <div className="resource-content">
                  <h3 className="resource-title">{resource.name}</h3>
                  <div className="resource-meta">
                    <div className="meta-item"><MapPin size={16} /> {resource.location}</div>
                    <div className="meta-item"><Users size={16} /> {resource.capacity} Seats</div>
                    <div className="meta-item"><BookOpen size={16} /> {resource.type}</div>
                  </div>

                  <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate(`/details/${resource.id}`)}>
                      View Details
                    </button>
                    <button className="btn btn-outline" onClick={() => navigate(`/availability/${resource.id}`)}>
                      Check Availability
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {!loading && resources.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <p>No resources found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default ResourceCatalogue;
