import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';

const ItineraryDetail = () => {
  const { id } = useParams(); const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [saving, setSaving] = useState(false); const [title, setTitle] = useState('');
  useEffect(() => { let active = true; const fetchItinerary = async () => { setLoading(true); setError(''); try { const res = await api.get(`/itineraries/${id}`); if (active) { setItinerary(res.data.itinerary); setTitle(res.data.itinerary.title); } } catch (err) { if (active) setError(err.response?.data?.message || 'Failed to load itinerary'); } finally { if (active) setLoading(false); } }; fetchItinerary(); return () => { active = false; }; }, [id]);
  const handleSave = async () => { setSaving(true); setError(''); try { const res = await api.put(`/itineraries/${id}`, { title }); setItinerary(res.data.itinerary); } catch (err) { setError(err.response?.data?.message || 'Failed to save itinerary'); } finally { setSaving(false); } };
  const handleDelete = async () => { if (!window.confirm('Delete this itinerary? This action cannot be undone.')) return; try { await api.delete(`/itineraries/${id}`); navigate('/dashboard'); } catch (err) { setError(err.response?.data?.message || 'Failed to delete itinerary'); } };
  if (loading) return <main className="app-page"><Spinner label="Loading your itinerary..." /></main>;
  if (!itinerary) return <main className="app-page"><div className="app-container narrow-container"><ErrorAlert message={error || 'Itinerary not found'} /><Link to="/dashboard" className="text-link">← Back to my trips</Link></div></main>;
  const content = itinerary.content || {};
  return <main className="app-page"><div className="itinerary-page">
    <Link to="/dashboard" className="back-link">← Back to my trips</Link><ErrorAlert message={error} />
    <section className="itinerary-cover"><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=90" alt="Scenic mountain landscape" /><div className="itinerary-cover-overlay" /><div className="itinerary-cover-content"><span className="eyebrow">YOUR PERSONAL TRAVEL GUIDE</span><span className="itinerary-location">{itinerary.destination}</span><input aria-label="Trip title" value={title} onChange={(e) => setTitle(e.target.value)} className="itinerary-title-input" /><p>{itinerary.start_date?.slice(0, 10)} <span>—</span> {itinerary.end_date?.slice(0, 10)}</p></div></section>
    <div className="itinerary-actions"><div className="itinerary-meta"><span><small>TRAVEL STYLE</small><strong>{itinerary.travel_style || 'Personal'}</strong></span><span><small>TRIP BUDGET</small><strong>{itinerary.budget ? `$${Number(itinerary.budget).toLocaleString()}` : 'Not set'}</strong></span><span><small>INTERESTS</small><strong>{(itinerary.interests || []).join(', ') || 'Open discovery'}</strong></span></div><div className="action-buttons"><button onClick={handleSave} disabled={saving} className="button button-primary">{saving ? 'Saving...' : 'Save changes'}</button><button onClick={handleDelete} className="button button-danger">Delete</button></div></div>
    {content.summary && <section className="itinerary-summary"><span className="eyebrow">THE BIG PICTURE</span><h2>A journey worth <em>looking forward to.</em></h2><p>{content.summary}</p>{content.totalEstimatedCost != null && <div className="estimated-cost"><small>AI ESTIMATED TOTAL</small><strong>${Number(content.totalEstimatedCost).toLocaleString()}</strong><span>Indicative estimate · verify before booking</span></div>}</section>}
    <section className="day-plan-section"><div className="section-heading"><div><span className="eyebrow">YOUR JOURNEY, DAY BY DAY</span><h2>The itinerary</h2></div><span className="section-aside">A flexible guide, not a fixed schedule</span></div>
      {(content.days || []).map((day) => <article className="day-card" key={day.day}><div className="day-number"><span>DAY</span><strong>{String(day.day).padStart(2, '0')}</strong></div><div className="day-content"><div className="day-heading"><div><span className="day-date">{day.date || ''}</span><h3>{day.theme || `Day ${day.day}`}</h3></div><span className="activity-count">{(day.activities || []).length} stops</span></div><div className="activity-list">{(day.activities || []).map((activity, index) => <div className="activity-item" key={`${activity.title}-${index}`}><span className="activity-time">{activity.time || 'Explore'}</span><div className="activity-detail"><h4>{activity.title}</h4><p>{activity.description}</p><span>{activity.location || 'Location to confirm'}{activity.estimatedCost != null ? ` · Est. $${activity.estimatedCost}` : ''}</span></div></div>)}</div></div></article>)}
    </section>
    {content.tips?.length > 0 && <section className="travel-tips"><span className="eyebrow">A FEW THINGS TO KNOW</span><h2>Notes for the <em>road.</em></h2><ul>{content.tips.map((tip, index) => <li key={index}><span>✳</span>{tip}</li>)}</ul></section>}
    <p className="disclaimer-note">Travora itineraries are AI-generated planning suggestions. Costs, opening hours, routes and availability may change; independently verify details before making travel decisions.</p>
  </div></main>;
};
export default ItineraryDetail;
