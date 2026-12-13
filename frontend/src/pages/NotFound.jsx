import React from 'react';
import { Link } from 'react-router-dom';
const NotFound = () => <main className="app-page"><div className="not-found"><span className="eyebrow">A WRONG TURN, PERHAPS</span><h1>404</h1><p className="muted-copy">This page isn't on our map.</p><Link to="/" className="button button-primary">Back to Travora <span>↗</span></Link></div></main>;
export default NotFound;
