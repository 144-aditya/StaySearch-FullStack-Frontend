import React from 'react';
import { Link } from 'react-router-dom';

function BookNow({ propertyId }) {
  return (
    <div className="book-now">
      <Link to={`/booking?propertyId=${propertyId}`}>
        <button>Book Now</button>
      </Link>
    </div>
  );
}

export default BookNow;