const express = require("express");
const multer = require("multer");
const fs = require("fs");
const Document = require("../models/Document");

const {
  extractText,
  detectLanguage,
  extractMetadata,
} = require("../services/tikaService");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Middleware to parse JSON
router.use(express.json());

// POST /upload - handle both file and text input
router.post("/", upload.single("file"), async (req, res) => {
  try {
    let fileName = "";
    let mimeType = "";
    let buffer = null;
    let text = "";
    let language = "unknown";
    let metadata = {};

    if (req.file) {
      // --- FILE UPLOAD ---
      fileName = req.file.originalname;
      mimeType = req.file.mimetype;
      buffer = fs.readFileSync(req.file.path);

      text = await extractText(buffer, mimeType);
      language = await detectLanguage(buffer, mimeType);
      metadata = await extractMetadata(buffer, mimeType);
    } else if (req.body.text) {
      // --- RAW TEXT INPUT ---
      text = req.body.text;
      fileName = "raw_text_input.txt";
      mimeType = "text/plain";
      buffer = Buffer.from(text, "utf-8");
      language = await detectLanguage(buffer, mimeType);
      metadata = {};
    } else {
      return res.status(400).json({ error: "No file or text provided" });
    }

    // Save to MongoDB
    const savedDoc = await Document.create({
      fileName,
      mimeType,
      language,
      text,
      metadata,
      originalPath: req.file ? req.file.path : null,
    });

    res.json({
      success: true,
      documentId: savedDoc._id,
      file: fileName,
      language,
      metadata,
      text,
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ error: "Failed to process input" });
  }
});

module.exports = router;
