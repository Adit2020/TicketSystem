const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

/*This code:

Imports mongoose
Creates an async function to handle the connection
Uses process.env.MONGO_URI to get the connection string from environment variables
Logs success when connected
Catches and logs any errors, then exits the process with an error code */