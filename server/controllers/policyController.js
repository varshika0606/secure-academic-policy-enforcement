const createPolicy = async (req, res) => {
  try {
    res.json({ message: "Policy created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createPolicy };
