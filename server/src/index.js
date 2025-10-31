
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- DB connect ---
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
  .then(()=>console.log("MongoDB connected"))
  .catch(err=>console.error("MongoDB error:", err));

// --- Root route ---
app.get("/", (_req, res) => {
  res.send("✅ API is running. Try /health");
});



// --- Health route ---
app.get("/health", (req,res)=> res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log("API running on", PORT));

