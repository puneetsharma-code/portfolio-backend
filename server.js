require('dotenv').config();
const express = require('express'), cors = require('cors'), path = require('path');
const connectDB = require('./config/db');
const app = express();
const allowedOrigins = new Set([
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174'
].filter(Boolean));
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', require('./routes'));
app.use((err, req, res, next) => res.status(err.status || 500).json({ message: err.message }));
connectDB().then(() => app.listen(process.env.PORT || 5000, () => console.log('API running')));
