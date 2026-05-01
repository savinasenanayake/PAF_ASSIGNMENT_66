import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ResourceCatalogue from './facility/ResourceCatalogue';
import ResourceDetails from './facility/ResourceDetails';
import ResourceAvailability from './facility/ResourceAvailability';
import BookingPage from './booking/BookingPage';
import Navbar from './Navbar';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <Routes>
          <Route path="/" element={<ResourceCatalogue />} />
          <Route path="/details/:id" element={<ResourceDetails />} />
          <Route path="/availability/:id" element={<ResourceAvailability />} />
          <Route path="/bookings" element={<BookingPage />} />
          <Route path="/navigation" element={<div>Navigation Page (Coming Soon)</div>} />
          <Route path="/about" element={<div>About Us Page (Coming Soon)</div>} />
          <Route path="/raise-ticket" element={<div>Raise a Ticket Page (Coming Soon)</div>} />
          <Route path="/profile" element={<div>Profile Page (Coming Soon)</div>} />
        </Routes>


        <footer style={{ padding: '4rem 2rem', borderTop: '1px solid var(--border)', textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>&copy; 2026 SmartCampus Operations Hub. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
