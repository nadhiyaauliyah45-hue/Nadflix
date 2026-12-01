const app = require("../server/app");
const connectDB = require("../server/config/db");

module.exports = async (req, res) => {
  const isHealth = (req.url || "").split("?")[0].replace(/\/$/, "") === "/api/health";

  if (!isHealth) {
    const missing = ["MONGO_URI", "JWT_SECRET"].filter(
      (k) => !(process.env[k] || (k === "MONGO_URI" && process.env.MONGODB_URI))
    );

    if (missing.length) {
      console.error("NADFLIX env belum diisi:", missing.join(", "));
      return res.status(500).json({
        message: `Konfigurasi server belum lengkap (environment variable: ${missing.join(", ")})`,
      });
    }

    try {
      await connectDB();
    } catch (error) {
      console.error("NADFLIX DB error:", error);
      return res.status(503).json({
        message: "Database tidak dapat dihubungi. Periksa MONGO_URI dan Network Access MongoDB Atlas.",
      });
    }
  }

  return app(req, res);
};
