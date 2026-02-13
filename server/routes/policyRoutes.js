const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const Policy = require("../models/Policy");

/* ===============================
   CREATE POLICY
=============================== */
router.post("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { code, title, description, category } = req.body;

    const existing = await Policy.findOne({ code });
    if (existing) {
      return res.status(400).json({ message: "Policy code already exists" });
    }

    const policy = await Policy.create({
      code,
      title,
      description,
      category,
      createdBy: req.user.id,
    });

    res.status(201).json(policy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ===============================
   GET ALL POLICIES
=============================== */
router.get("/all", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const policies = await Policy.find().sort({ createdAt: -1 });
    res.json(policies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ===============================
   UPDATE POLICY
=============================== */
router.put("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { code, title, description, category } = req.body;

    const existing = await Policy.findOne({
      code,
      _id: { $ne: req.params.id },
    });

    if (existing) {
      return res.status(400).json({ message: "Policy code already exists" });
    }

    const updatedPolicy = await Policy.findByIdAndUpdate(
      req.params.id,
      {
        code,
        title,
        description,
        category,
      },
      { new: true, runValidators: true }
    );

    if (!updatedPolicy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.json(updatedPolicy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ===============================
   DELETE POLICY
=============================== */
router.delete("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    await policy.deleteOne();

    res.json({ message: "Policy deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
