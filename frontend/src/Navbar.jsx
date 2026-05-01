import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building, Calendar, MessageSquarePlus, UserCircle, Info, Compass } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar glass">
      <Link to="/" className="nav-logo-link">
        <div className="logo">
          <Building size={32} strokeWidth={2.5} />
          <span>SmartCampus Hub</span>
        </div>
      </Link>

      <nav className="nav-links">
        <Link 
          to="/" 
          className={`nav-item ${isActive('/') ? 'active' : ''}`}
        >
<<<<<<< HEAD
          <Building size={20} />
          <span>FACILITY HUB</span>
        </Link>

        <Link 
          to="/bookings" 
          className={`nav-item ${isActive('/bookings') ? 'active' : ''}`}
        >
          <Calendar size={20} />
          <span>BOOKINGS</span>
        </Link>


=======
          <Calendar size={20} />
          <span>BOOKING A RESOURCE</span>
        </Link>

>>>>>>> 25453e0cb34d25f53d11174dcfb1e07f2fd693c0
        <Link 
          to="/navigation" 
          className={`nav-item ${isActive('/navigation') ? 'active' : ''}`}
        >
          <Compass size={20} />
          <span>NAVIGATION</span>
        </Link>

        <Link 
          to="/about" 
          className={`nav-item ${isActive('/about') ? 'active' : ''}`}
        >
          <Info size={20} />
          <span>ABOUT US</span>
        </Link>

        <Link 
          to="/raise-ticket" 
          className={`nav-item ${isActive('/raise-ticket') ? 'active' : ''}`}
        >
          <MessageSquarePlus size={20} />
          <span>RAISE A TICKET</span>
        </Link>

        <Link 
          to="/profile" 
          className="profile-button"
          aria-label="Profile"
        >
          <div className="profile-avatar">
            <UserCircle size={28} strokeWidth={1.5} />
            <div className="status-indicator"></div>
          </div>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
