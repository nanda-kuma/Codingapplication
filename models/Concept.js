const mongoose = require("mongoose");

const ConceptSchema = new mongoose.Schema({
  name: String,
  domain: String,
  related: [String]
});

module.exports = mongoose.model("Concept", ConceptSchema);
