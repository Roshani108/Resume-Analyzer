require("dotenv").config();
const express = require("express");
const cors = require("cors");
const analyzeRouter = require("./routes/analyze");
const jobsRouter = require("./routes/jobs");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "AI Resume Analyzer API is running!" });
});

app.use("/api/analyze", analyzeRouter);
app.use("/api/jobs", jobsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
