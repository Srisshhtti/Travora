require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');

const PORT = Number(process.env.PORT) || 5000;
const server = app.listen(PORT, '0.0.0.0', () => {
  logger.info(`Travora API listening on port ${PORT}`, { environment: process.env.NODE_ENV || 'development' });
});

const shutdown = (signal) => {
  logger.info(`${signal} received; closing HTTP server`);
  server.close(() => {
    const pool = require('./config/db');
    pool.end().finally(() => process.exit(0));
  });
  setTimeout(() => process.exit(1), 10000).unref();
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
