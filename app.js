const express = require('express');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();

/* ── Security ─────────────────────────────────────────────────── */
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(cors());

/* ── Rate Limiting ────────────────────────────────────────────── */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.'
});
app.use('/api', limiter);

/* ── Performance ──────────────────────────────────────────────── */
app.use(compression());

/* ── Body Parsers ─────────────────────────────────────────────── */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/* ── View Engine (EJS with .html extension) ───────────────────── */
app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));

/* ── Static Files ─────────────────────────────────────────────── */
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1d',
  etag: true
}));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

/* ── Routes ───────────────────────────────────────────────────── */
const indexRoutes = require('./routes/index');
const aboutRoutes = require('./routes/about');
const servicesRoutes = require('./routes/services');
const contactRoutes = require('./routes/contact');
const apiRoutes = require('./routes/api');

app.use('/', indexRoutes);
app.use('/about', aboutRoutes);
app.use('/services', servicesRoutes);
app.use('/contact', contactRoutes);
app.use('/api', apiRoutes);

/* ── 404 Handler ──────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).render('index', {
    title: '404 — Al Ajzl Group',
    page: 'home'
  });
});

/* ── Global Error Handler ─────────────────────────────────────── */
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

module.exports = app;
