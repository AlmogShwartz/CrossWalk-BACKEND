import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// mongoose
console.log("ENV:", process.env);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("Server is working with ES Modules!");
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});

import aiRoutes from "./routes/ai.js";
import alertRoutes from "./routes/alerts.js";

app.use("/ai", aiRoutes);
app.use("/alerts", alertRoutes);
