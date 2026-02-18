const { findAdjacencies } = require("../services/adjacencyEngine");

exports.exploreConcept = async (req, res) => {
  try {
    const { concept } = req.body;

    if (!concept) {
      return res.status(400).json({ message: "Concept is required" });
    }

    const results = await findAdjacencies(concept);

    res.status(200).json(results);
  } catch (error) {
    console.error("Controller Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
