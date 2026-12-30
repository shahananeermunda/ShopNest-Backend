
const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  err.statusCode=404;
  next(error);
};

module.exports = notFound;
