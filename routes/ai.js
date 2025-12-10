// all the enpoints in the project such as AI model and alert api
import express from "express";
import Alert from "../models/Alert.js";

const router = express.Router();

// POST /ai/alerts
router.post("/alerts", async (req, res) => {
  try {
    const alert = await Alert.create(req.body);
    res.status(201).json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
