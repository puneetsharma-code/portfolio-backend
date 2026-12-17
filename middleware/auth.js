const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  const authorization = req.headers.authorization || '';
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice(7).trim()
    : '';

  if (!token) {
    return res.status(401).json({ message: 'Not authorised' });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Not authorised' });
  }

  if (!payload || typeof payload !== 'object' || !payload.id) {
    return res.status(401).json({ message: 'Not authorised' });
  }

  try {
    req.user = await User.findById(payload.id).select('-password');
  } catch (error) {
    return next(error);
  }

  if (!req.user) {
    return res.status(401).json({ message: 'Not authorised' });
  }

  return next();
};

exports.adminOnly = (req, res, next) => {
  return req.user && req.user.role === 'admin'
    ? next()
    : res.status(403).json({ message: 'Admins only' });
};
