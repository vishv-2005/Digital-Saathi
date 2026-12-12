export function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    path: req.originalUrl,
  });
}

export function errorHandler(err, req, res, _next) {
  const status = err.statusCode || 500;
  const message =
    status >= 500 ? 'Internal server error' : err.message || 'Request failed';
  res.status(status).json({ error: message });
}
