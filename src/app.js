require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const uploadRoute = require("./routes/upload");

const app = express();
app.use(cors());

connectDB(); // <<< CONNECT TO MONGO

app.use("/upload", uploadRoute);

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
