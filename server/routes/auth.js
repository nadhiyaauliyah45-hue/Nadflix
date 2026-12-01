const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");

const signToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        message: "Nama, email, dan password (min. 6 karakter) wajib diisi",
      });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "Email sudah terdaftar" });
    }

    const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase();
    const role = email.toLowerCase() === adminEmail ? "admin" : "user";

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role,
    });

    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  })
);

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const email = (req.body.email || "").toLowerCase();
    const user = await User.findOne({ email });
    const valid =
      user && (await bcrypt.compare(req.body.password || "", user.password));

    if (!valid) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    res.json({ token: signToken(user), user: publicUser(user) });
  })
);

router.get("/me", protect, (req, res) => res.json(publicUser(req.user)));

module.exports = router;
