// Optional auth - in demo mode we use a default userId
export const optionalAuth = (req, res, next) => {
  req.userId = req.headers['x-user-id'] || 'demo-user';
  next();
};
