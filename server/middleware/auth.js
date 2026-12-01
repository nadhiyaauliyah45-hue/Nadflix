const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Memverifikasi token JWT dan memuat pengguna ke req.user
exports.protect = async (req, res, next) => {
  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const { id } = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(id).select("-password");
    if (!req.user) throw new Error("User tidak ditemukan");

    next();
  } catch {
    res.status(401).json({ message: "Silakan login terlebih dahulu" });
  }
};

// Membatasi rute untuk peran admin atau superadmin
exports.admin = (req, res, next) => {
  const isAdmin = ["admin", "superadmin"].includes(req.user?.role);

  if (!isAdmin) {
    return res.status(403).json({ message: "Khusus admin" });
  }

  next();
};
