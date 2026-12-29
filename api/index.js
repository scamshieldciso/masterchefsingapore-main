const express = require("express");
const cors = require("cors");
const path = require("path");

const voteRequestRoutes = require("../backend/routes/voteRequestRoutes");
const contestantRoutes = require("../backend/routes/contestants");
const adminRoutes = require("../backend/routes/adminRoutes");

const app = express();

app.set("trust proxy", true);
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/contestants", contestantRoutes);
app.use("/api/votes", voteRequestRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MasterChef SG API Running",
  });
});

module.exports = app;
