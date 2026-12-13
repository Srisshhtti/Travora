const logger = require('../utils/logger');

function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = Number(err.statusCode) || (err.type === 'entity.parse.failed' ? 400 : 500);
  logger.error('Request failed', { message: err.message, status, path: req.originalUrl, stack: process.env.NODE_ENV === 'production' ? undefined : err.stack });
  const message = status >= 500 && process.env.NODE_ENV === 'production'
    ? 'Something went wrong. Please try again later.'
    : (err.message || 'Internal Server Error');
  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
