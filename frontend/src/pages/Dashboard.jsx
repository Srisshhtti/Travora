import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';
import ItineraryCard from '../components/ItineraryCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Dashboard = () => {
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const fetchItineraries = async () => {
    setLoading(true); setError('');
    try { const res = await api.get('/itineraries'); setItineraries(res.data.itineraries || []); }
    catch (err) { setError(err.response?.data?.message || 'Failed to load your trips. Please try again.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchItineraries(); }, []);
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this trip? This action cannot be undone.')) return;
    try { await api.delete(`/itineraries/${id}`); setItineraries((items) => items.filter((item) => item.id !== id)); }
    catch (err) { setError(err.response?.data?.message || 'Failed to delete this trip.'); }
  };
  return <main className="app-page"><div className="app-container">
    <div className="dashboard-heading"><div><span className="eyebrow">YOUR TRAVEL COLLECTION</span><h1>Welcome back, <em>{user?.name?.split(' ')[0] || 'traveller'}.</em></h1><p>Every great journey starts with a little daydreaming.</p></div><Link to="/generate" className="button button-primary">＋ Plan a trip</Link></div>
    <ErrorAlert message={error} />
    <div className="dashboard-stats"><div><span className="stat-label">SAVED JOURNEYS</span><strong>{itineraries.length.toString().padStart(2, '0')}</strong></div><div><span className="stat-label">YOUR TRAVEL STYLE</span><strong className="stat-word">{user?.travel_style || 'Your own'}</strong></div><div><span className="stat-label">NEXT STEP</span><strong className="stat-word">{itineraries.length ? 'Keep exploring' : 'Dream a little'}</strong></div></div>
    <div className="list-heading"><div><span className="eyebrow">THE PLANS YOU'VE SAVED</span><h2>My trips <span>({itineraries.length})</span></h2></div></div>
    {loading ? <Spinner label="Gathering your journeys..." /> : itineraries.length === 0 ? <div className="empty-state"><span className="empty-icon">✳</span><h3>Your next story is waiting.</h3><p>You haven't saved a trip yet. Start with a destination you've always wanted to see.</p><Link to="/generate" className="button button-primary">Create your first trip <span>↗</span></Link></div> : <div className="trip-grid">{itineraries.map((it, index) => <ItineraryCard key={it.id} itinerary={it} onDelete={handleDelete} index={index} />)}</div>}
  </div></main>;
};
export default Dashboard;
