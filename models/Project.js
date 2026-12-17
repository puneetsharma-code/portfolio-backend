const m = require('mongoose');

const projectCategories = [
  'AI / Machine Learning',
  'AI Integration Application',
  'ASP.NET Core MVC',
  'Backend Development',
  'Frontend Development',
  'Full Stack .NET',
  'Full Stack Web Development',
  'MEAN Stack',
  'MERN Stack',
  'Mobile App Development',
  'Next.js Full Stack',
  'React Frontend',
  'React.js + ASP.NET Core Web API',
  'React.js',
  'ASP.NET Core',
  'Full Stack'
];

module.exports = m.model('Project', new m.Schema({
  title: { type: String, required: true }, description: String, image: String,
  category: { type: String, enum: projectCategories, default: 'Full Stack' },
  technologies: [String], liveUrl: String, githubUrl: String, order: { type: Number, default: 0 }
}, { timestamps: true }));
