import React from 'react';
const ErrorAlert = ({ message }) => message ? <div className="alert" role="alert">{message}</div> : null;
export default ErrorAlert;
