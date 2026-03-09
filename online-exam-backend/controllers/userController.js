import User from "../models/User.js";

export const getStudents = async (_, res) =>
  res.json(await User.find({ role: "student" }));

export const updateStudent = async (req, res) =>
  res.json(await User.findByIdAndUpdate(req.params.id, req.body, { new: true }));

export const deleteStudent = async (req, res) =>
  res.json(await User.findByIdAndDelete(req.params.id));
