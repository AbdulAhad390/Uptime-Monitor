import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    status: String,
    responseTime: Number,
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const monitorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
    status: { type: String, default: "unknown" },
    responseTime: { type: Number, default: 0 },
    lastChecked: { type: Date, default: Date.now },
    history: { type: [historySchema], default: [] },
    paused: { type: Boolean, default: false },
  },
  { timestamps: true } // 👈 Important for recent activity to sort by updatedAt
);

export default mongoose.model("Monitor", monitorSchema);
