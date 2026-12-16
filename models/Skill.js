const m = require('mongoose');
module.exports = m.model('Skill', new m.Schema({ name: { type: String, required: true }, category: { type: String, enum: ['Frontend', 'Backend', 'Database', 'Tools'], required: true }, level: { type: Number, min: 0, max: 100, default: 70 }, order: { type: Number, default: 0 } }, { timestamps: true }));
