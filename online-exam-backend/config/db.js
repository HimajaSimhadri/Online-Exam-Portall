const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
    });
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.error("MongoDB Error ❌");
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;