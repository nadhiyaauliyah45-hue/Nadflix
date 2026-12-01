
const app = require("../server/app");
const connectDB = require("../server/config/db");
const mongoose = require("mongoose");

let dbPromise;

module.exports = async (req, res) => {
  try {
    // Koneksi database dengan cache antar-request
    if (mongoose.connection.readyState !== 1) {
      if (!dbPromise) {
        dbPromise = connectDB().catch((error) => {
          dbPromise = null;
          throw error;
        });
      }

      await dbPromise;
    }

    return app(req, res);

  } catch (error) {
    console.error("NADFLIX API Error:", error);

    return res.status(500).json({
      message: "Server atau database gagal terhubung"
    });
  }
};
