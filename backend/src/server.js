import dotenv from 'dotenv';
import app from './app.js';
import connectDB, { isDbConnected } from './config/db.js';
import { validateEnv } from './config/env.js';

dotenv.config();

try {
  validateEnv();
} catch (error) {
  console.error(error.message);
  console.error('Copy .env.example to .env and configure your values.');
  process.exit(1);
}

const PORT = process.env.PORT || 5000;
let server;

const startServer = async () => {
  await connectDB();

  server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
  });
};

const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down gracefully...`);
  server?.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
  shutdown('unhandledRejection');
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  shutdown('uncaughtException');
});

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});

export { isDbConnected };
