import express from "express";
import Monitor from "../models/Monitor.js";

const router = express.Router();

// ✅ GET all monitors
router.get("/", async (req, res) => {
  const monitors = await Monitor.find().sort({ createdAt: -1 });
  res.json(monitors);
});

// ✅ POST add monitor
router.post("/", async (req, res) => {
  const io = req.app.get("io");
  const { name, url } = req.body;
  if (!name || !url) return res.status(400).json({ error: "name and url required" });

  const monitor = await Monitor.create({ name, url, status: "checking" });
  io.emit("monitorAdded", monitor);
  res.status(201).json(monitor);
});

// ✅ PATCH Pause/Resume
router.patch("/:id/pause", async (req, res) => {
  const io = req.app.get("io");
  const id = req.params.id;
  const mon = await Monitor.findById(id);
  if (!mon) return res.status(404).json({ error: "Monitor not found" });

  mon.paused = !mon.paused;
  await mon.save();

  io.emit("monitorUpdated", mon);
  res.json({ success: true, paused: mon.paused });
});

// ✅ DELETE monitor
router.delete("/:id", async (req, res) => {
  const io = req.app.get("io");
  const id = req.params.id;
  await Monitor.findByIdAndDelete(id);

  io.emit("monitorDeleted", id);
  res.json({ success: true });
});

// ✅ GET history for a specific monitor
router.get("/:id/history", async (req, res) => {
  try {
    const mon = await Monitor.findById(req.params.id);
    if (!mon) return res.status(404).json({ error: "Monitor not found" });

    res.json(mon.history.slice(-10).reverse()); // last 10 entries
  } catch (err) {
    console.error("Error fetching history:", err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

// ✅ GET recent activity
router.get("/activity", async (req, res) => {
  const logs = await Monitor.find()
    .sort({ updatedAt: -1 })
    .limit(5)
    .select("name status updatedAt");

  res.json(logs);
});

export default router;
