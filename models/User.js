const m = require('mongoose'), bcrypt = require('bcryptjs');
const s = new m.Schema({ email: { type: String, unique: true, required: true, lowercase: true }, password: { type: String, required: true }, role: { type: String, default: 'admin' } });
s.pre('save', async function () { if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12); });
s.methods.match = function (p) { return bcrypt.compare(p, this.password); };
module.exports = m.model('User', s);
