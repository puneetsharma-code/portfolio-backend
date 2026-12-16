const jwt = require('jsonwebtoken'), User = require('../models/User');
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const u = email && password && await User.findOne({ email: email.toLowerCase() });
  if (!u || !(await u.match(password))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }), email: u.email });
};
exports.profile = (req, res) => res.json(req.user);
