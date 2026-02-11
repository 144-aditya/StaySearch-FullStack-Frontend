import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Common layout components
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';

// Application pages
import Dashboard from '../pages/Dashboard.jsx';
import ViewDetails from '../pages/ViewDetails.jsx';
import Booking from '../pages/Booking.jsx';
import Profile from '../pages/Profile.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';

function AppRoutes() {
  return (
    // Router wraps the entire application to enable client-side routing
    <Router>
      {/* App container ensures footer stays at the bottom */}
      <div
        className="app-container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Global navigation bar */}
        <Navbar />

        {/* Main content area where routes are rendered */}
        <main style={{ flex: 1 }}>
          <Routes>
            {/* Home / Dashboard page */}
            <Route path="/" element={<Dashboard />} />

            {/* Property details page with dynamic params */}
            <Route path="/details/:category/:id" element={<ViewDetails />} />

            {/* Booking flow page */}
            <Route path="/booking" element={<Booking />} />

            {/* User profile page */}
            <Route path="/profile" element={<Profile />} />

            {/* Static informational pages */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default AppRoutes;
