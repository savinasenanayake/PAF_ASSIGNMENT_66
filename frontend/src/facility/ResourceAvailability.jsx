import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import * as api from '../services/ResourceAPI';

const ResourceAvailability = () => {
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
        console.error("Error loading availability");
      } finally {
        setLoading(false);
      }
    };
    fetchResource();
  }, [id]);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading availability...</div>;
  if (!resource) return <div style={{ padding: '4rem', textAlign: 'center' }}>Resource not found.</div>;

  const mockWindows = [
    { time: "08:00 AM - 10:00 AM", status: "Available" },
    { time: "10:00 AM - 12:00 PM", status: "Booked" },
    { time: "12:00 PM - 02:00 PM", status: "Available" },
    { time: "02:00 PM - 04:00 PM", status: "Available" },
    { time: "04:00 PM - 06:00 PM", status: "Booked" },
  ];

  const windows = resource.availabilityWindows && resource.availabilityWindows.length > 0 
    ? resource.availabilityWindows.map(w => ({ time: w, status: "Available" }))
    : mockWindows;

  return (
    <div className="main-content">
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back to Details
      </button>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Availability Schedule</h1>
          <p style={{ color: 'var(--text-muted)' }}>Real-time schedule for <strong>{resource.name}</strong></p>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass"
          style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.05)', borderRadius: 'var(--radius-md)' }}>
            <Calendar size={24} style={{ color: 'var(--primary)' }} />
            <div>
              <div style={{ fontWeight: 700 }}>Today, April 26, 2026</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Standard Operating Hours</div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {windows.map((window, index) => (
              <div 
                key={index}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
                  background: window.status === 'Available' ? 'white' : '#f1f5f9',
                  opacity: window.status === 'Available' ? 1 : 0.7
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Clock size={20} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontWeight: 600 }}>{window.time}</span>
                </div>
                
                {window.status === 'Available' ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', fontWeight: 700 }}>
                    <CheckCircle2 size={18} />
                    <span>Available</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    <AlertCircle size={18} />
                    <span>Occupied</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Want to reserve this space? Please contact the facility management office.
            </p>
            <button className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>
              Request Booking
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourceAvailability;
