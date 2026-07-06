const app = require('./app');
const dotenv = require('dotenv');
const connectDB = require('./database/mongodb');

dotenv.config();

// Connect to Database
connectDB();

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

/* ── Start Server ─────────────────────────────────────────────── */
const server = app.listen(PORT, HOST, () => {
  console.log(`\n╔══════════════════════════════════════════════════════╗`);
  console.log(`║   Al Ajzl Group — Enterprise Technology Solutions    ║`);
  console.log(`╠══════════════════════════════════════════════════════╣`);
  console.log(`║   Server running on http://localhost:${PORT}              ║`);
  console.log(`║   Environment: ${process.env.NODE_ENV || 'development'}                        ║`);
  console.log(`╚══════════════════════════════════════════════════════╝\n`);
});

/* ── Graceful Shutdown ────────────────────────────────────────── */
process.on('SIGTERM', () => {
  console.log('\n🔒 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed.');
    process.exit(0);
  });
});

process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err.message);
  server.close(() => process.exit(1));
});
