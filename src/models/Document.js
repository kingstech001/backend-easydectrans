const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema(
  {
    fileName: String,
    mimeType: String,
    language: String,

    text: {
      type: String,
      default: "",
    },

    metadata: {
      type: Object,
      default: {},
    },

    originalPath: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", DocumentSchema);
