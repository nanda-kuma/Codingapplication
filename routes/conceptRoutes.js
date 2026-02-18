const express = require("express");
const router = express.Router();
const { exploreConcept } = require("../controllers/conceptController");

// POST /api/concepts/explore
router.post("/explore", exploreConcept);

module.exports = router;   // 🔥 THIS LINE FIXES YOUR ERROR
