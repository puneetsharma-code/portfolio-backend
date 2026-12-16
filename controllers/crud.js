module.exports = (M) => ({
  list: async (req, res) => res.json(await M.find().sort({ order: 1, createdAt: -1 })),
  get: async (req, res) => { const d = await M.findById(req.params.id); d ? res.json(d) : res.status(404).json({ message: 'Not found' }); },
  create: async (req, res) => res.status(201).json(await M.create(req.body)),
  update: async (req, res) => res.json(await M.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })),
  remove: async (req, res) => { await M.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
});
