const axios = require("axios");

const TIKA_BASE_URL = "http://localhost:9998";

async function extractText(buffer, mime) {
  const res = await axios.put(`${TIKA_BASE_URL}/tika`, buffer, {
    headers: { "Content-Type": mime },
  });
  return res.data;
}

async function detectLanguage(buffer, mime) {
  const res = await axios.put(`${TIKA_BASE_URL}/language/stream`, buffer, {
    headers: { "Content-Type": mime },
  });
  return res.data.trim();
}

async function extractMetadata(buffer, mime) {
  const res = await axios.put(`${TIKA_BASE_URL}/meta`, buffer, {
    headers: { "Content-Type": mime },
  });
  return res.data;
}

module.exports = {
  extractText,
  detectLanguage,
  extractMetadata,
};
