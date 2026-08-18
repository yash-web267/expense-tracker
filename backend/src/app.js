import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import authRoutes from './routes/authRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { isDbConnected } from './config/db.js';
import { isProduction } from './config/env.js';

const app = express();

if (isProduction) {
  app.set('trust proxy', 1);
}

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later',
  },
});

const corsOrigin = isProduction
  ? process.env.CLIENT_URL
  : process.env.CLIENT_URL || 'http://localhost:5173';

app.use(helmet());
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(limiter);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(mongoSanitize());

app.get('/api/health', (_req, res) => {
  const dbConnected = isDbConnected();

  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    message: dbConnected ? 'Expense Tracker API is running' : 'Database unavailable',
    data: {
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
    },
  });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/transactions', transactionRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
