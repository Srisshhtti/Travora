import React from 'react';
import { Link } from 'react-router-dom';

const coverImages = [
  'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
];
const ItineraryCard = ({ itinerary, onDelete, index = 0 }) => (
  <article className="trip-card">
    <div className="trip-card-image"><img src={coverImages[index % coverImages.length]} alt="Travel destination" loading="lazy" /><span className="trip-style">{itinerary.travel_style || 'Personal trip'}</span></div>
    <div className="trip-card-body"><span className="trip-destination">{itinerary.destination}</span><h3>{itinerary.title}</h3><p className="trip-dates">{itinerary.start_date?.slice(0, 10)} <span>—</span> {itinerary.end_date?.slice(0, 10)}</p>
      <div className="trip-card-footer"><span className="trip-budget">{itinerary.budget ? `Budget · $${Number(itinerary.budget).toLocaleString()}` : 'Budget not set'}</span><Link to={`/itineraries/${itinerary.id}`} className="round-arrow" aria-label={`View ${itinerary.title}`}>↗</Link></div>
      <button className="trip-delete" onClick={() => onDelete(itinerary.id)}>Delete trip</button>
    </div>
  </article>
);
export default ItineraryCard;
