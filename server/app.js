const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
app.set("trust proxy", 1);

app.use(helmet({ crossOriginResourcePolicy: false }));

const normalize = (u) => (u || "").trim().replace(/\/+$/, "");
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  normalize(process.env.CLIENT_URL),
].filter(Boolean);

app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    const sameOrigin = origin && req.headers.host && origin.replace(/^https?:\/\//, "") === req.headers.host;
    const ok = !origin || sameOrigin || allowedOrigins.includes(normalize(origin));

    if (!ok) console.warn("CORS ditolak untuk origin:", origin);
    callback(null, { origin: ok, credentials: true });
  })
);

app.use(express.json({ limit: "1mb" }));

app.use("/api", rateLimit({ windowMs: 60000, limit: 300 }));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/movies", require("./routes/movies"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "OK", message: "NADFLIX API berhasil terhubung" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: "Terjadi kesalahan server" });
});

module.exports = app;
