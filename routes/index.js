const r = require('express').Router(), path = require('path'), multer = require('multer');
const { protect, adminOnly } = require('../middleware/auth'), crud = require('../controllers/crud');
const auth = require('../controllers/authController'), contact = require('../controllers/contactController'), pf = require('../controllers/portfolioController');
const admin = [protect, adminOnly];
r.post('/auth/login', auth.login);
r.get('/auth/profile', protect, auth.profile);
const resources = { projects: 'Project', skills: 'Skill', experience: 'Experience', education: 'Education' };
for (const [route, model] of Object.entries(resources)) {
  const c = crud(require(`../models/${model}`));
  r.get(`/${route}`, c.list);
  r.get(`/${route}/:id`, c.get);
  r.post(`/${route}`, admin, c.create);
  r.put(`/${route}/:id`, admin, c.update);
  r.delete(`/${route}/:id`, admin, c.remove);
}
r.post('/contact', contact.create);
r.get('/contact', admin, contact.list);
r.delete('/contact/:id', admin, contact.remove);
r.get('/portfolio', pf.get);
r.put('/portfolio', admin, pf.update);
const up = multer({
  storage: multer.diskStorage({ destination: path.join(__dirname, '../uploads'), filename: (q, f, cb) => cb(null, Date.now() + path.extname(f.originalname).toLowerCase()) }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (q, f, cb) => cb(/image\/(png|jpe?g|webp|gif)|application\/pdf/.test(f.mimetype) ? null : new Error('Only images or PDF allowed'), true)
});
r.post('/upload', admin, up.single('file'), (req, res) => res.status(201).json({ url: `/uploads/${req.file.filename}` }));
module.exports = r;
