const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const User = require("../models/User");

/* ---------- GET USERS (OPTIONAL ROLE FILTER) ---------- */
router.get("/", protect, adminOnly, async (req, res) => {
  const { role } = req.query;

  const filter = role ? { role } : {};
  const users = await User.find(filter).select("-password");

  res.json(users);
});

/* ---------- CREATE USER (ADMIN ONLY) ---------- */
router.post("/", protect, adminOnly, async (req, res) => {
  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists)
    return res.status(400).json({ message: "Email already exists" });

  const user = await User.create({
    name,
    email,
    password,
    role
  });

  res.json(user);
});

/* ---------- UPDATE USER ---------- */
router.put("/:id", protect, adminOnly, async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json(user);
});

/* ---------- DELETE USER ---------- */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;