const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME;

  if (!mongoURI) {
    throw new Error("MONGO_URI is missing in environment variables.");
  }

  await mongoose.connect(mongoURI, { dbName });
  console.log(`MongoDB connected successfully. Database: ${dbName}`);
};

module.exports = connectDB;
