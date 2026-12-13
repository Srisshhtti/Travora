import React from 'react';
const Spinner = ({ label = 'Loading...' }) => <div className="spinner-wrap" role="status" aria-live="polite"><span className="spinner-dot" /><span>{label}</span></div>;
export default Spinner;
