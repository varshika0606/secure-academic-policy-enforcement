const express = require("express");
const router = express.Router();

const Violation = require("../models/Violation");
const User = require("../models/User");
const Policy = require("../models/Policy");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

/* =========================================
   1️⃣ GET ALL STUDENTS (Faculty/Admin)
========================================= */
router.get(
  "/students",
  protect,
  authorizeRoles("faculty", "admin"),
  async (req, res) => {
    try {
      const students = await User.find({ role: "student" })
        .select("name email department studentId");

      res.json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================================
   2️⃣ REPORT VIOLATION (Faculty/Admin)
   ✅ FIXED VERSION
========================================= */
router.post(
  "/",
  protect,
  authorizeRoles("faculty", "admin"),
  async (req, res) => {
    try {
      const { studentId, policyCode, description, evidence } = req.body;

      // 🔎 Find student by studentId field
      const student = await User.findOne({ studentId });

      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      // 🔎 Find policy by code field
      const policy = await Policy.findOne({ code: policyCode });

      if (!policy) {
        return res.status(404).json({ message: "Invalid Policy Code" });
      }

      const violation = await Violation.create({
        student: student._id,
        policy: policy._id,
        reportedBy: req.user.id,
        description,
        evidence,
      });

      res.status(201).json(violation);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================================
   3️⃣ GET FACULTY REPORTED VIOLATIONS
========================================= */
router.get(
  "/faculty",
  protect,
  authorizeRoles("faculty"),
  async (req, res) => {
    try {
      const violations = await Violation.find({
        reportedBy: req.user.id,
      })
        .populate("student", "name email department studentId")
        .populate("policy");

      res.json(violations);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================================
   4️⃣ GET STUDENT OWN VIOLATIONS
========================================= */
router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  async (req, res) => {
    try {
      const violations = await Violation.find({
        student: req.user.id,
      })
        .populate("policy")
        .populate("reportedBy", "name email");

      res.json(violations);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================================
   5️⃣ GET ALL VIOLATIONS (Admin)
========================================= */
router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const violations = await Violation.find()
        .populate("student", "name email department studentId")
        .populate("reportedBy", "name email")
        .populate("policy");

      res.json(violations);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================================
   6️⃣ UPDATE STATUS (Admin)
========================================= */
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const violation = await Violation.findById(req.params.id);

      if (!violation) {
        return res.status(404).json({ message: "Violation not found" });
      }

      violation.status = req.body.status;
      await violation.save();

      res.json(violation);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
