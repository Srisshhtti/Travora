import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';

const TRAVEL_STYLES = ['Luxury', 'Budget', 'Adventure', 'Family', 'Solo'];
const INTERESTS = ['Food', 'Nature', 'History', 'Shopping', 'Culture', 'Nightlife'];

const Profile = () => {
  const { setUser } = useAuth();
  const [form, setForm] = useState({
    name: '',
    travelStyle: 'Adventure',
    interests: [],
    budgetLevel: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/users/profile');
        const u = res.data.user;
        setForm({
          name: u.name || '',
          travelStyle: u.travel_style || 'Adventure',
          interests: u.interests || [],
          budgetLevel: u.budget_level || '',
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const toggleInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const res = await api.put('/users/profile', {
        ...form,
        budgetLevel: form.budgetLevel === '' ? null : Number(form.budgetLevel),
      });
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setSuccess('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner label="Loading profile..." />;

  return (
    <main className="app-page"><section className="profile-page">
      <span className="eyebrow">YOUR TRAVORA ACCOUNT</span><h1>My profile</h1>
      <ErrorAlert message={error} />
      {success && (
        <div className="profile-success">
          {success}
        </div>
      )}
      <form onSubmit={handleSubmit} className="profile-form">
        <div className="profile-field">
          <label>Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="profile-field">
          <label>Preferred Travel Style</label>
          <select
            value={form.travelStyle}
            onChange={(e) => setForm({ ...form, travelStyle: e.target.value })}
            className="w-full border rounded px-3 py-2"
          >
            {TRAVEL_STYLES.map((style) => (
              <option key={style} value={style}>{style}</option>
            ))}
          </select>
        </div>

        <div className="profile-field">
          <label>Interests</label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <button
                type="button"
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`profile-interest${form.interests.includes(interest) ? ' active' : ''}`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <div className="profile-field">
          <label>Default Budget (USD)</label>
          <input
            type="number"
            min="0"
            value={form.budgetLevel}
            onChange={(e) => setForm({ ...form, budgetLevel: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="button button-primary button-full"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </section></main>
  );
};

export default Profile;
