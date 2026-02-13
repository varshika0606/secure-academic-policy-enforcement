const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

/* =========================================
   ADMIN – ADD STUDENT / FACULTY
========================================= */
router.post(
  "/add-user",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { name, email, password, role, department, studentId, facultyId } = req.body;

      if (!name || !email || !password || !role || !department) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (role === "admin") {
        return res.status(403).json({ message: "Cannot create admin" });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        department,
        studentId: role === "student" ? studentId : "",
        facultyId: role === "faculty" ? facultyId : "",
      });

      res.status(201).json({
        message: "User added successfully",
        user,
      });
    } catch (error) {
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

/* =========================================
   ADMIN – GET ALL USERS
========================================= */
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const users = await User.find(
        { role: { $in: ["student", "faculty"] } },
        "-password"
      );

      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

/* =========================================
   ADMIN – UPDATE USER   ✅ ADDED
========================================= */
router.put(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { name, email, department, studentId, facultyId } = req.body;

      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.role === "admin") {
        return res.status(403).json({ message: "Cannot update admin" });
      }

      user.name = name || user.name;
      user.email = email || user.email;
      user.department = department || user.department;

      if (user.role === "student") {
        user.studentId = studentId;
      }

      if (user.role === "faculty") {
        user.facultyId = facultyId;
      }

      await user.save();

      res.json({ message: "User updated successfully" });
    } catch (error) {
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

/* =========================================
   ADMIN – DELETE USER
========================================= */
router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.role === "admin") {
        return res.status(403).json({ message: "Cannot delete admin" });
      }

      await user.deleteOne();

      res.json({ message: "User deleted successfully" });
    } catch (error) {
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

module.exports = router;
