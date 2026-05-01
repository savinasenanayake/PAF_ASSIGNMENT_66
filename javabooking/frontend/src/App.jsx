import React, { useState, useEffect } from 'react';
import './App.css';
import { mockResources } from './mockData';

const API_BASE = 'http://localhost:9000/api';

function App() {
  const [view, setView] = useState('request'); // request, my-bookings
  const [resources, setResources] = useState(mockResources);
  const [bookings, setBookings] = useState([]);
  const [selectedResourceId, setSelectedResourceId] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // User ID (hardcoded for demo purposes)
  const userId = "user123";
  const userName = "Mihiranga";

  useEffect(() => {
    if (view === 'my-bookings') {
      fetchBookings();
    }
  }, [view]);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_BASE}/bookings/user/${userId}`);
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
    }
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const resource = resources.find(r => r.id === selectedResourceId);
    
    if (!resource) {
      showToast("Please select a resource", "error");
      return;
    }

    const startDate = formData.get('startDate');
    const endDate = formData.get('endDate');
    const startTime = formData.get('startTime');
    const endTime = formData.get('endTime');

    const bookingData = {
      resourceId: resource.id,
      resourceName: resource.name,
      userId: userId,
      userName: userName,
      startTime: `${startDate}T${startTime}:00`,
      endTime: `${endDate}T${endTime}:00`,
      purpose: formData.get('purpose'),
      expectedAttendees: parseInt(formData.get('attendees')) || 0,
    };

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      
      if (res.ok) {
        showToast("Booking request sent successfully!");
        setView('my-bookings');
      } else {
        const error = await res.text();
        showToast(error, 'error');
      }
    } catch (err) {
      showToast("Connection error", 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/bookings/${id}/cancel`, {
        method: 'POST'
      });
      if (res.ok) {
        showToast("Booking cancelled");
        fetchBookings();
      } else {
        const err = await res.text();
        showToast(err, 'error');
      }
    } catch (err) {
      showToast("Failed to cancel", 'error');
    }
  };

  return (
    <div className="app-shell">
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.msg}
        </div>
      )}

      <nav className="navbar glass-panel">
        <div className="nav-brand">
          <span className="logo-icon">🏫</span>
          <h2>Smart Campus Hub</h2>
        </div>
        <div className="nav-links">
          <button className={view === 'request' ? 'active' : ''} onClick={() => setView('request')}>Request Booking</button>
          <button className={view === 'my-bookings' ? 'active' : ''} onClick={() => setView('my-bookings')}>My Bookings</button>
        </div>
      </nav>

      <main className="container">

        {view === 'request' && (
          <div className="request-view glass-panel">
            <div className="view-header">
              <h1>Request a Resource</h1>
              <p>Fill in the details below to submit your booking request.</p>
            </div>
            <form onSubmit={handleBookingSubmit} className="booking-form-dedicated">
              <div className="form-grid">
                <div className="form-group">
                  <label>Select Resource</label>
                  <select 
                    className="input-field" 
                    value={selectedResourceId} 
                    onChange={(e) => setSelectedResourceId(e.target.value)}
                    required
                  >
                    <option value="">-- Choose a Resource --</option>
                    {resources.map(r => (
                      <option key={r.id} value={r.id}>{r.name} ({r.type})</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="date" name="startDate" required className="input-field" />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="date" name="endDate" required className="input-field" />
                </div>
                <div className="form-group">
                  <label>Start Time</label>
                  <input type="time" name="startTime" required className="input-field" />
                </div>
                <div className="form-group">
                  <label>End Time</label>
                  <input type="time" name="endTime" required className="input-field" />
                </div>
                <div className="form-group">
                  <label>Expected Attendees</label>
                  <input type="number" name="attendees" placeholder="0" className="input-field" />
                </div>
              </div>
              <div className="form-group">
                <label>Purpose of Booking</label>
                <textarea name="purpose" placeholder="e.g. Research meeting for project X..." required className="input-field textarea" rows="4"></textarea>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Booking Request'}
                </button>
              </div>
            </form>
          </div>
        )}

        {view === 'my-bookings' && (
          <div className="bookings-view glass-panel">
            <div className="view-header">
              <h1>My Bookings</h1>
            </div>
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Resource</th>
                  <th>Date & Time</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr><td colSpan="5" className="empty-state">No bookings found</td></tr>
                ) : (
                  bookings.map(b => (
                    <tr key={b.id}>
                      <td>
                        <div className="resource-cell">
                          <strong>{b.resourceName}</strong>
                        </div>
                      </td>
                      <td>
                        <div className="time-cell">
                          {new Date(b.startTime).toLocaleDateString()}
                          <span className="time-range">
                            {new Date(b.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - 
                            {new Date(b.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                      </td>
                      <td>{b.purpose}</td>
                      <td>
                        <span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
                        {b.rejectionReason && <p className="reason-text">Reason: {b.rejectionReason}</p>}
                      </td>
                      <td>
                        <div className="action-buttons">
                          {b.status === 'APPROVED' && (
                            <button className="btn-sm btn-cancel" onClick={() => handleCancel(b.id)}>Cancel</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
