import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './MenuBar.css';

function MenuBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Eventify
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/booking-list" className="nav-links">
              Events
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/create-booking" className="nav-links">
              Add Event
            </Link>
          </li>
          {token ? (
            <>
              <li className="nav-item">
                <Link to="/profile" className="nav-links">
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-links-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-links-btn">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-links-btn">
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default MenuBar;
