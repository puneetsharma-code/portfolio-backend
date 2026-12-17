const Message = require('../models/Message'), sendMail = require('../utils/mailer');
const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
exports.create = async (req, res) => {
  const { name, email, subject, message } = req.body, errors = {};
  if (!name?.trim() || name.length > 80) errors.name = 'Enter your name';
  if (!ok.test(email || '')) errors.email = 'Enter a valid email';
  if (!subject?.trim() || subject.length > 120) errors.subject = 'Enter a subject';
  if (!message?.trim() || message.length < 10 || message.length > 3000) errors.message = 'Message must be 10–3000 characters';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Please fix the highlighted fields', errors });
  const doc = await Message.create({ name: name.trim(), email, subject: subject.trim(), message: message.trim() });
 sendMail(doc)
  .then(() => console.log('Notification email delivered to provider'))
  .catch((error) => {
    console.error('Mail failed:', error.message);
  });

res.status(201).json({ ok: true });
exports.list = async (req, res) => res.json(await Message.find().sort({ createdAt: -1 }));
exports.remove = async (req, res) => { await Message.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
