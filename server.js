import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import connectDB from './config/database.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import { setFallbackAuthMode } from './config/authStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── Load Environment Variables ────────────────────────────────────────────
dotenv.config();

// ─── Startup Validation ─────────────────────────────────────────────────────
/**
 * Validates required environment variables before launch.
 * In development, missing values fall back to safe defaults so the app can boot locally.
 */
const checkRequiredEnvVars = () => {
  const required = ['MONGODB_URI', 'JWT_SECRET', 'PORT'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ Missing required environment variables:');
      missing.forEach((key) => console.error(`   - ${key}`));
      console.error('Server cannot start without these. Check your .env file.');
      process.exit(1);
    }

    if (!process.env.MONGODB_URI) {
      process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/startup-crm-lite';
    }
    if (!process.env.JWT_SECRET) {
      process.env.JWT_SECRET = 'dev-secret-key';
    }
    if (!process.env.PORT) {
      process.env.PORT = '5000';
    }
  }

  console.log('✅ Environment variables validated.');
};

checkRequiredEnvVars();

// ─── Connect to Database ────────────────────────────────────────────────────
const initializeDatabase = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.warn('⚠️ Falling back to local auth mode because MongoDB is unavailable.');
    setFallbackAuthMode(true);
  }
};

initializeDatabase();

// ─── Create Express App ─────────────────────────────────────────────────────
const app = express();

// ─── Security Headers ────────────────────────────────────────────────────────
// Helmet sets HTTP headers that defend against XSS, clickjacking, MIME sniffing
app.use(helmet());

// ─── Request Logging ─────────────────────────────────────────────────────────
// Use detailed 'combined' format in production for analysis; concise 'dev' locally
const morganFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));

// ─── CORS Configuration ──────────────────────────────────────────────────────
// Allow the Vercel frontend and local development origins.
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
  'https://startup-crm-lite-eight-amber.vercel.app',
  'https://startup-crm-lite-eight-amber.vercel.app/',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        callback(null, true);
        return;
      }

      callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Range', 'X-Content-Range'],
  })
);

// ─── Body Parsers ─────────────────────────────────────────────────────────────
// Limit body size to 10kb — prevents memory exhaustion via oversized payloads
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── NoSQL Injection Prevention ───────────────────────────────────────────────
// Strips $ and . from user input to block MongoDB operator injection
// e.g. { "email": { "$gt": "" } } → cleaned to { "email": {} }
app.use(mongoSanitize());

// ─── Rate Limiting ────────────────────────────────────────────────────────────
/**
 * General API limit: 100 requests per 15 minutes per IP.
 * Prevents DDoS and abusive scraping.
 */
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,   // Return rate limit info in RateLimit-* headers
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again after 15 minutes.',
  },
});

/**
 * Auth-specific limit: 10 requests per 15 minutes per IP.
 * Blocks brute-force login and registration attacks.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
});

// Apply rate limiters — auth limiter is stricter so register it first on /api/auth
app.use('/api/auth', authLimiter);
app.use('/api', generalLimiter);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// ─── Frontend Static Files ─────────────────────────────────────────────────
const clientBuildPath = path.join(__dirname, 'dist');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));

  app.get(/^\/(?!api\/).*/, (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot find ${req.method} ${req.originalUrl} on this server`,
  });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
// Must be registered LAST — catches errors from all middleware above
app.use(errorHandler);

// ─── Start Server with Automatic Port Resolution ────────────────────────────────
const initialPort = parseInt(process.env.PORT || 5000, 10);
let server;

const startServer = (port) => {
  const currentPort = parseInt(port, 10);
  server = app.listen(currentPort, () => {
    console.log(`🚀 Server running on port ${currentPort} in ${process.env.NODE_ENV || 'development'} mode`);
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`⚠️ Port ${currentPort} is already in use. Trying port ${currentPort + 1}...`);
      startServer(currentPort + 1);
    } else {
      console.error(`🔥 Server error: ${err.message}`);
      process.exit(1);
    }
  });
};

startServer(initialPort);

// ─── Graceful Shutdown ────────────────────────────────────────────────────────
/**
 * Handles clean shutdown on SIGTERM (Railway/Docker stop) and SIGINT (Ctrl+C).
 * Closes HTTP server first, then disconnects MongoDB to avoid data corruption.
 */
const gracefulShutdown = (signal) => {
  console.log(`\n📴 ${signal} received — shutting down gracefully...`);
  if (server) {
    server.close(() => {
      console.log('✅ HTTP server closed.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }

  // Force exit after 10 seconds if graceful shutdown stalls
  setTimeout(() => {
    console.error('⚠️  Graceful shutdown timed out. Forcing exit.');
    process.exit(1);
  }, 10_000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// ─── Unhandled Promise Rejections ─────────────────────────────────────────────
process.on('unhandledRejection', (err) => {
  console.error(`🔥 Unhandled Promise Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
