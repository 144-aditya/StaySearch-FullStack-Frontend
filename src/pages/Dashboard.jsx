import React from 'react';
import CategorySection from '../components/dashboard/CategorySection.jsx';
import pgData from '../data/pgData.js';
import hostelData from '../data/hostelData.js';
import lodgeData from '../data/lodgeData.js';
import '../styles/dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to StaySearch</h1>
      <CategorySection title="PG" properties={pgData} />
      <CategorySection title="Hostel" properties={hostelData} />
      <CategorySection title="Lodge" properties={lodgeData} />
    </div>
  );
}

export default Dashboard;