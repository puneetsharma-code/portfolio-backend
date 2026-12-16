const m = require('mongoose');
module.exports = m.model('Project', new m.Schema({
  title: { type: String, required: true }, description: String, image: String,
  category: { type: String, enum: ['MERN Stack', 'React.js', 'ASP.NET Core', 'Full Stack'], default: 'Full Stack' },
  technologies: [String], liveUrl: String, githubUrl: String, order: { type: Number, default: 0 }
}, { timestamps: true }));
