const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is not defined in environment variables.");
    return false;
  }

  try {
    await mongoose.connect(uri, {
      // Mongoose 7+ enables useNewUrlParser and unifiedTopology by default.
      // Add other options here if needed.
    });

    console.log("MongoDB connected successfully.");
    return true;
  } catch (err) {
    console.error(
      `MongoDB connection failed. Check your Atlas username, password, MONGO_URI format, and IP whitelist. ${err.message}`
    );
    return false;
  }
};

module.exports = connectDB;