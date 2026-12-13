import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';

const TRAVEL_STYLES = ['Luxury', 'Budget', 'Adventure', 'Family', 'Solo'];
const INTERESTS = ['Food', 'Nature', 'History', 'Shopping', 'Culture', 'Nightlife'];
const Generate = () => {
  const [form, setForm] = useState({ title: '', destination: '', startDate: '', endDate: '', budget: '', travelStyle: 'Adventure', interests: [] });
  const [loading, setLoading] = useState(false); const [error, setError] = useState(''); const navigate = useNavigate();
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const toggleInterest = (interest) => setForm((prev) => ({ ...prev, interests: prev.interests.includes(interest) ? prev.interests.filter((item) => item !== interest) : [...prev.interests, interest] }));
  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (form.interests.length === 0) return setError('Choose at least one interest so we can shape the trip around you.');
    if (new Date(form.endDate) < new Date(form.startDate)) return setError('Your return date must be after your departure date.');
    setLoading(true);
    try { const res = await api.post('/itineraries/generate', { ...form, budget: Number(form.budget) }); navigate(`/itineraries/${res.data.itinerary.id}`); }
    catch (err) { setError(err.response?.data?.message || 'We could not create your itinerary. Please try again.'); }
    finally { setLoading(false); }
  };
  if (loading) return <main className="app-page"><div className="generation-loading"><div className="loading-orbit">✳</div><span className="eyebrow">PUTTING YOUR JOURNEY TOGETHER</span><h1>A little magic, <em>in the making.</em></h1><p>Travora is shaping your preferences into a day-by-day plan. This can take a moment.</p><Spinner label="Creating your itinerary..." /></div></main>;
  return <main className="app-page"><div className="planner-layout"><aside className="planner-aside"><span className="eyebrow">THE ART OF GETTING AWAY</span><h1>Let's make<br />some <em>memories.</em></h1><p>A few thoughtful details are all we need to start building a trip that feels like yours.</p><div className="planner-aside-image"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" alt="Mountain lake and peaceful cabin" /></div><span className="planner-caption">THE WORLD IS WAITING. TAKE YOUR TIME.</span></aside>
    <section className="planner-form-wrap"><div className="form-heading"><span className="eyebrow">YOUR JOURNEY BEGINS</span><h2>Tell us what you're <em>imagining.</em></h2><p>We'll use these details to create your personalised itinerary.</p></div><ErrorAlert message={error} />
      <form onSubmit={handleSubmit} className="planner-form">
        <div className="form-field"><label htmlFor="trip-title">Give your trip a name <span>OPTIONAL</span></label><input id="trip-title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. A week in the mountains" maxLength={100} /></div>
        <div className="form-field"><label htmlFor="destination">Where would you like to go?</label><input id="destination" name="destination" value={form.destination} onChange={handleChange} placeholder="City, country or region" required maxLength={120} /></div>
        <div className="form-grid-two"><div className="form-field"><label htmlFor="startDate">Leaving on</label><input id="startDate" type="date" name="startDate" value={form.startDate} onChange={handleChange} required /></div><div className="form-field"><label htmlFor="endDate">Coming back</label><input id="endDate" type="date" name="endDate" value={form.endDate} onChange={handleChange} min={form.startDate || undefined} required /></div></div>
        <div className="form-field"><label htmlFor="budget">Your total budget <span>USD</span></label><div className="input-prefix"><span>$</span><input id="budget" type="number" name="budget" min="1" max="10000000" value={form.budget} onChange={handleChange} placeholder="1500" required /></div></div>
        <div className="form-field"><label htmlFor="travelStyle">What kind of traveller are you?</label><select id="travelStyle" name="travelStyle" value={form.travelStyle} onChange={handleChange}>{TRAVEL_STYLES.map((style) => <option key={style}>{style}</option>)}</select></div>
        <fieldset className="form-field"><legend>What do you love exploring?</legend><p className="field-hint">Choose all that make you curious.</p><div className="interest-options">{INTERESTS.map((interest) => <button type="button" key={interest} onClick={() => toggleInterest(interest)} className={`interest-chip${form.interests.includes(interest) ? ' interest-chip-selected' : ''}`} aria-pressed={form.interests.includes(interest)}>{form.interests.includes(interest) ? '✓ ' : '+ '}{interest}</button>)}</div></fieldset>
        <button type="submit" className="button button-primary button-full">Create my itinerary <span>↗</span></button><p className="form-footnote">AI-generated suggestions are a starting point. Verify opening hours, transport and prices before travelling.</p>
      </form>
    </section></div></main>;
};
export default Generate;
