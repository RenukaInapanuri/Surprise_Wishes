// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Serve front-end
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB error:", err));

// Wish schema
const wishSchema = new mongoose.Schema({
  name: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});
const Wish = mongoose.model("Wish", wishSchema);

// API Endpoints

// Save a new wish
app.post("/api/wishes", async (req, res) => {
  try {
    const { name, message } = req.body;
    if (!message) return res.status(400).json({ success: false, error: "Message required" });

    const newWish = new Wish({ name: name || "Friend", message });
    await newWish.save();
    res.status(201).json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to save wish" });
  }
});

// Get all wishes (newest first)
app.get("/api/wishes", async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ createdAt: -1 });
    res.json(wishes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch wishes" });
  }
});

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
