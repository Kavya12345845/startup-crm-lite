import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

const getSafeMongoUri = () => {
  const configuredUri = process.env.MONGODB_URI?.trim();
  if (!configuredUri) {
    return 'mongodb://127.0.0.1:27017/startup-crm-lite';
  }

  if (configuredUri.includes('<') || configuredUri.includes('>')) {
    return 'mongodb://127.0.0.1:27017/startup-crm-lite';
  }

  return configuredUri;
};

/**
 * Establish connection to MongoDB Atlas database using Mongoose.
 * Falls back to a local MongoDB instance if the configured URI is invalid or unavailable.
 */
const connectDB = async () => {
  const mongoUri = getSafeMongoUri();

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`MongoDB connection unavailable: ${error.message}`);
    return false;
  }
};

export default connectDB;
