export function notFoundHandler(req, res, next) {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
  next();
}

export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  console.error('[todo-api]', err);
  res.status(status).json({ message });
}


