const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors"); // <-- for frontend requests
const menuRoutes = require('./routes/menu');
const authRoutes = require('./routes/auth'); // <-- your login/register routes

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // allow requests from frontend

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use('/api/menu', menuRoutes);
app.use('/api/auth', authRoutes); // <-- mount auth routes

// Test route
app.get("/", (req, res) => {
  res.send("Backend connected to MongoDB Atlas!");
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
