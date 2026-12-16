const P = require('../models/Portfolio');
exports.get = async (req, res) => res.json((await P.findOne()) || (await P.create({})));
exports.update = async (req, res) => {
  const d = (await P.findOne()) || new P();
  d.set(req.body); await d.save(); res.json(d);
};
