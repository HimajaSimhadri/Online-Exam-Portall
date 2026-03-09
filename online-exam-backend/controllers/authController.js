const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");


exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      return res.status(400).json("All fields required");

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json("User already exists");

    

    await User.create({
      name,
      email,
      password, // plain here
      role: role || "student",
    });

    res.json({ message: "Registered Successfully" });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json("Server Error");
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json("Missing fields");

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json("Wrong password");

    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json("Server Error");
  }
};