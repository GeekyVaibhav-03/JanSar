// server.js
// Main Express server entry point for the Government Assistant API

// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────

// Enable CORS for all origins (restrict in production)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));

// Request logger middleware (simple console logging)
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────

// Mount all API routes (no prefix — routes are at root level)
app.use('/', routes);

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`,
    availableRoutes: [
      'POST /verify-aadhaar',
      'POST /check-eligibility',
      'POST /submit-application',
      'POST /chat',
      'DELETE /chat/:sessionId',
      'GET /health'
    ]
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error.',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║   Government Assistant API - Running        ║');
  console.log('╚════════════════════════════════════════════╝');
  console.log(`\n  Server: http://localhost:${PORT}`);
  console.log(`  Health: http://localhost:${PORT}/health`);
  console.log(`  Mode:   ${process.env.NODE_ENV || 'development'}`);
  console.log('\n  Available Endpoints:');
  console.log('  POST /verify-aadhaar');
  console.log('  POST /check-eligibility');
  console.log('  POST /submit-application');
  console.log('  POST /chat');
  console.log('\n  Test Aadhaar Numbers:');
  console.log('  123456789012 - Rajesh Kumar (income: 1.8L, age: 39)');
  console.log('  987654321098 - Sunita Devi  (income: 3.2L, age: 64)');
  console.log('  456789012345 - Arif Khan    (income: 2.2L, age: 29)');
  console.log('\n════════════════════════════════════════════\n');
});

module.exports = app;
