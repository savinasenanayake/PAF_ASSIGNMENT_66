import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Users, BookOpen, Clock, ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';
import * as api from '../services/ResourceAPI';

const ResourceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const data = await api.getResourceById(id);
        setResource(data);
      } catch (error) {
        console.error("Error loading resource");
      } finally {
        setLoading(false);
      }
    };
    fetchResource();
  }, [id]);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading resource details...</div>;
  if (!resource) return <div style={{ padding: '4rem', textAlign: 'center' }}>Resource not found.</div>;

  return (
    <div className="main-content">
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back to Catalogue
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass"
        style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '0' }}
      >
        <img 
          src={resource.imageUrl || 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef'} 
          alt={resource.name} 
          style={{ width: '100%', height: '100%', minHeight: '400px', objectFit: 'cover' }} 
        />
        
        <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span className={`resource-badge ${resource.status === 'ACTIVE' ? 'badge-active' : 'badge-service'}`} style={{ position: 'static' }}>
              {resource.status}
            </span>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '1rem' }}>{resource.name}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{resource.type} • {resource.location}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="glass" style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <Users size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
              <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>{resource.capacity}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Seating Capacity</div>
            </div>
            <div className="glass" style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <ShieldCheck size={24} style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }} />
              <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>Verified</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Asset Status</div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Description</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
              {resource.description || "This facility provides a modern environment for academic excellence. Equipped with standard university infrastructure to support day-to-day operations and student success."}
            </p>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
            <button 
              className="btn btn-primary" 
              style={{ flex: 1, padding: '1rem' }}
              onClick={() => navigate(`/availability/${resource.id}`)}
            >
              <Clock size={20} /> Check Availability
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResourceDetails;
