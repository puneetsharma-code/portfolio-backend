
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Project = require('../models/Project');
const Education = require('../models/Education');

const seedData = async () => {
  try {
    await connectDB();

    // 1. Create Admin
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error('ADMIN_EMAIL or ADMIN_PASSWORD is missing in .env');
    }

    const existingAdmin = await User.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (!existingAdmin) {
      await User.create({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD
      });
      console.log('Admin created');
    } else {
      console.log('Admin already exists');
    }

    // 2. Portfolio Information
   
const portfolio = await Portfolio.findOne() || new Portfolio();

portfolio.name = portfolio.name || 'Your Name';
portfolio.designation = portfolio.designation || 'MERN Stack Developer';

portfolio.tagline = portfolio.tagline ||
  'Building modern web applications';

portfolio.intro = portfolio.intro ||
  'I am a passionate developer interested in building modern and user-friendly web applications using React, Node.js and MongoDB.';

portfolio.journey = portfolio.journey ||
  'My development journey started with learning programming and building practical web applications.';

portfolio.goals = portfolio.goals ||
  'My goal is to become a skilled full-stack developer and build useful software solutions.';

portfolio.interests = portfolio.interests?.length
  ? portfolio.interests
  : ['Web Development', 'Programming', 'Technology'];

portfolio.yearsExperience = portfolio.yearsExperience || 1;

portfolio.email = portfolio.email || process.env.ADMIN_EMAIL;

await portfolio.save();

console.log('Portfolio About Me data updated');


    // 3. Skills
    if (await Skill.countDocuments() === 0) {
      await Skill.insertMany([
        { name: 'HTML', category: 'Frontend', level: 90, order: 1 },
        { name: 'CSS', category: 'Frontend', level: 85, order: 2 },
        { name: 'JavaScript', category: 'Frontend', level: 85, order: 3 },
        { name: 'React.js', category: 'Frontend', level: 80, order: 4 },
        { name: 'Node.js', category: 'Backend', level: 75, order: 5 },
        { name: 'Express.js', category: 'Backend', level: 75, order: 6 },
        { name: 'MongoDB', category: 'Database', level: 75, order: 7 },
        { name: 'Git', category: 'Tools', level: 70, order: 8 }
      ]);

      console.log('Skills inserted');
    }

    // 4. Experience
    if (await Experience.countDocuments() === 0) {
      await Experience.insertMany([
        {
          company: 'Your Company',
          title: 'Full Stack Developer',
          duration: '2025 - Present',
          technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
          responsibilities: [
            'Developing responsive web applications',
            'Building REST APIs',
            'Working with MongoDB databases'
          ],
          achievements: [
            'Developed full-stack web applications'
          ],
          order: 1
        }
      ]);

      console.log('Experience inserted');
    }

    // 5. Projects
    if (await Project.countDocuments() === 0) {
      await Project.insertMany([
        {
          title: '3D Portfolio Website',
          description: 'A modern portfolio website built using React and Node.js.',
          category: 'MERN Stack',
          technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
          liveUrl: '',
          githubUrl: '',
          order: 1
        },
        {
          title: 'Student Management System',
          description: 'A student management application with CRUD functionality.',
          category: 'Full Stack',
          technologies: ['React.js', 'Node.js', 'MongoDB'],
          liveUrl: '',
          githubUrl: '',
          order: 2
        }
      ]);

      console.log('Projects inserted');
    }

    // 6. Education
    if (await Education.countDocuments() === 0) {
      await Education.insertMany([
        {
          title: 'Your Qualification',
          institution: 'Your College',
          year: '2024',
          type: 'Education',
          description: 'Add your actual education details here.',
          order: 1
        }
      ]);

      console.log('Education inserted');
    }

    console.log('\nPortfolio seed completed successfully!');
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedData();
