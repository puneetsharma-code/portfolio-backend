const m = require('mongoose');
module.exports = m.model('Education', new m.Schema({ title: { type: String, required: true }, institution: String, year: String, type: { type: String, enum: ['Education', 'Certification'], default: 'Education' }, description: String, order: { type: Number, default: 0 } }, { timestamps: true }));
