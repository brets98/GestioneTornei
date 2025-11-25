import express from 'express';
import type { Request, Response } from 'express';
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

// Use dotenv to read environment variables (like MONGO_URI)
dotenv.config(); 

const app = express();
// Default to 5000 if PORT is not set (it is set in docker-compose.yml)
const PORT = process.env.PORT || 5000; 
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/billmanager';

// --- Database Connection ---
const connectDB = async () => {
  try {
    // Mongoose connects using the name of the Docker Compose service: mongo-db
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected successfully!');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1); 
  }
};

// --- Basic Route ---
app.get('/', (req: Request, res: Response) => {
  res.send('Bill Manager API is running! 🚀');
});

// --- Start Server ---
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});