const mongoose = require("mongoose");

module.exports = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI belum diisi di server/.env");
  }

  await mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME || "nadflix",
  });

  console.log("MongoDB connected");
};
