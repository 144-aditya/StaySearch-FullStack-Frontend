import React from 'react';
import { useParams } from 'react-router-dom';
import BranchSection from '../components/details/BranchSection.jsx';
import RoomTypeSection from '../components/details/RoomTypeSection.jsx';
import RoomDetails from '../components/details/RoomDetails.jsx';
import Facilities from '../components/details/Facilities.jsx';
import BookNow from '../components/details/BookNow.jsx';
import pgData from '../data/pgData.js';
import hostelData from '../data/hostelData.js';
import lodgeData from '../data/lodgeData.js';
import '../styles/details.css';

function ViewDetails() {
  const { category, id } = useParams();

  // Choose dataset based on category param
  let dataSet;
  if (category === 'pg') dataSet = pgData;
  else if (category === 'hostel') dataSet = hostelData;
  else if (category === 'lodge') dataSet = lodgeData;
  else dataSet = [];

  // Convert id to number and find property
  const property = dataSet.find(p => p.id === parseInt(id));

  if (!property) return <div>Property not found</div>;

  return (
    <div className="view-details">
      <h1>{property.name}</h1>
      <BranchSection branches={property.branches} />
      <RoomTypeSection roomTypes={property.roomTypes} />
      <RoomDetails details={property.details} />
      <Facilities facilities={property.facilities} />
      <BookNow propertyId={property.id} />
    </div>
  );
}

export default ViewDetails;
