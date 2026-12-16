const m = require('mongoose');
module.exports = m.model('Experience', new m.Schema({ company: { type: String, required: true }, title: { type: String, required: true }, duration: String, technologies: [String], responsibilities: [String], achievements: [String], order: { type: Number, default: 0 } }, { timestamps: true }));
