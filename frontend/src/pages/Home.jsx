import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const destinations = [
  { name: 'Amalfi Coast', country: 'Italy', tag: 'Coastal escapes', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85' },
  { name: 'Kyoto', country: 'Japan', tag: 'Culture & calm', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85' },
  { name: 'Marrakech', country: 'Morocco', tag: 'Colourful weekends', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85' },
];

const Home = () => {
  const { user } = useAuth();
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>Go where you<br /><em>feel most alive.</em></h1>
          <p className="hero-description">Thoughtful trips, made around you. Tell us what moves you and let AI shape a journey worth remembering.</p>
          <div className="hero-actions">
            <Link to={user ? '/generate' : '/register'} className="button button-primary">Plan your trip <span aria-hidden="true">↗</span></Link>
            <a href="#how-it-works" className="text-link">Discover how it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note"><div className="avatar-stack"><span>✦</span><span>✺</span><span>⌁</span></div><span>Made for curious minds and open roads.</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-image" src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1500&q=90" alt="Sunlit alpine lake surrounded by mountains" />
          <div className="hero-image-shade" />
          <div className="image-caption"><span>01 / FIND YOUR SOMEWHERE</span><strong>The world is still wonderfully wide.</strong></div>
          <div className="floating-note"><span className="floating-note-icon">✳</span><div><strong>Your trip, your rhythm.</strong><small>Personalised from the first step.</small></div></div>
        </div>
      </section>

      <section className="intro-strip" id="how-it-works">
        <div><span className="eyebrow">A MORE PERSONAL WAY TO GO</span><h2>Less scrolling.<br /><em>More discovering.</em></h2></div>
        <p>Travora brings your ideas, interests and budget together into one considered travel plan. No one-size-fits-all itineraries — just a better starting point for your next adventure.</p>
      </section>

      <section className="feature-row">
        <article className="feature-item"><span className="feature-number">01</span><span className="feature-icon">⌖</span><h3>Made around you</h3><p>Choose your pace, travel style and the things you love. Your plan starts with what matters to you.</p></article>
        <article className="feature-item"><span className="feature-number">02</span><span className="feature-icon">✳</span><h3>Ideas into itineraries</h3><p>Turn a destination and a few preferences into a day-by-day itinerary with Gemini AI.</p></article>
        <article className="feature-item"><span className="feature-number">03</span><span className="feature-icon">↗</span><h3>Yours to keep</h3><p>Save your plans, revisit the details and make changes as your journey takes shape.</p></article>
      </section>

      <section className="destination-section">
        <div className="section-heading"><div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Somewhere is <em>calling.</em></h2></div><span className="section-aside">A few places to get you dreaming</span></div>
        <div className="destination-grid">
          {destinations.map((place, index) => <article className={`destination-card destination-card-${index + 1}`} key={place.name}>
            <img src={place.image} alt={`${place.name}, ${place.country}`} loading="lazy" />
            <div className="destination-overlay"><span>{place.tag}</span><h3>{place.name}</h3><p>{place.country}</p></div>
          </article>)}
        </div>
        <div className="destination-cta"><p>Have a place in mind already?</p><Link to={user ? '/generate' : '/register'} className="button button-outline">Build your itinerary <span>↗</span></Link></div>
      </section>

      <section className="closing-cta"><span className="eyebrow">THE GOOD PART STARTS NOW</span><h2>Your next favourite<br /><em>memory is out there.</em></h2><Link to={user ? '/generate' : '/register'} className="button button-light">Let's plan it <span>↗</span></Link></section>
    </main>
  );
};

export default Home;
