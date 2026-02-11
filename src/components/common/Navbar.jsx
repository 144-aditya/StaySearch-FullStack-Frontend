import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaHome, FaUser, FaInfoCircle, FaPhone } from 'react-icons/fa';
import "../../styles/global.css";

function Navbar() {
  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem('userData')) || {};
  const { name, isLoggedIn } = userData;

  // Function to get initials from name
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2); // Max 2 initials
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left Side - Logo */}
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <FaSearch className="navbar-icon" />
            <span className="navbar-logo-text">StaySearch</span>
          </Link>
        </div>

        {/* Right Side - Navigation */}
        <div className="navbar-right">
          <ul className="navbar-menu">
            <li className="navbar-item">
              <Link to="/" className="navbar-link">
                <FaHome className="navbar-link-icon" />
                <span>Home</span>
              </Link>
            </li>

            <li className="navbar-item">
              <Link to="/about" className="navbar-link">
                <FaInfoCircle className="navbar-link-icon" />
                <span>About</span>
              </Link>
            </li>

            <li className="navbar-item">
              <Link to="/contact" className="navbar-link">
                <FaPhone className="navbar-link-icon" />
                <span>Contact</span>
              </Link>
            </li>

            <li className="navbar-item profile-item">
              <Link to="/profile" className="navbar-link profile-link">
                  <>
                    <FaUser className="navbar-link-icon" />
                    <span>Profile</span>
                  </>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
