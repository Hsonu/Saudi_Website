/* Global error handler */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.stack || err.message);

  const statusCode = err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production'
    ? 'Something went wrong'
    : err.message;

  if (req.accepts('html')) {
    return res.status(statusCode).render('index', {
      title: 'Error — Al Ajzl Group',
      page: 'home'
    });
  }

  res.status(statusCode).json({
    success: false,
    error: message
  });
};

module.exports = errorHandler;
