const jwt = require('jsonwebtoken'), User = require('../models/User');
exports.protect = async (req, res, next) => {
  const t = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    const { id } = jwt.verify(t, process.env.JWT_SECRET);
    req.user = await User.findById(id).select('-password');
    if (!req.user) throw new Error();
    next();
  } catch { res.status(401).json({ message: 'Not authorised' }); }
};
exports.adminOnly = (req, res, next) => req.user?.role === 'admin' ? next() : res.status(403).json({ message: 'Admins only' });
