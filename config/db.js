const mongoose = require('mongoose');
module.exports = async () => {
  const uri = process.env.MONGO_URL || process.env.MONGO_URI;
  if (!uri) throw new Error('Set MONGO_URL (or MONGO_URI) in the server environment');
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};
