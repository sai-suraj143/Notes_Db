import mongoose from 'mongoose';

declare global {
  var mongoose: any;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(process.env.MONGODB_URI!, opts).catch((error: any) => {
      console.error('MongoDB connection error:', error.message);
      throw error;
    });
  }
  try {
    cached.conn = await cached.promise;
    console.log('✅ MongoDB connected');
  } catch (error) {
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}

export default connectDB;
