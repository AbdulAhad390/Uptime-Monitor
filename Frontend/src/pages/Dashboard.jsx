import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [monitors, setMonitors] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all monitors
  const fetchMonitors = async () => {
    try {
      const res = await fetch("/api/monitors");
      const data = await res.json();
      setMonitors(data);
    } catch (err) {
      console.error("Error fetching monitors:", err);
    }
  };

  // Fetch recent activity (last 5)
  const fetchRecentActivity = async () => {
    try {
      const res = await fetch("/api/monitors/activity");
      const data = await res.json();
      setRecentActivity(data);
    } catch (err) {
      console.error("Error fetching activity:", err);
    }
  };

  // Real-time auto-refresh every 10 seconds
  useEffect(() => {
    fetchMonitors();
    fetchRecentActivity();

    const interval = setInterval(() => {
      fetchMonitors();
      fetchRecentActivity();
    }, 10000); // 

    return () => clearInterval(interval);
  }, []);

  // Called from Modal when new monitor added
  const handleMonitorAdded = async () => {
    await fetchMonitors();
    await fetchRecentActivity();
  };

  const pauseMonitor = async (id) => {
    await fetch(`/api/monitors/${id}/pause`, { method: "PATCH" });
    await fetchMonitors();
    await fetchRecentActivity();
  };

  const deleteMonitor = async (id) => {
    await fetch(`/api/monitors/${id}`, { method: "DELETE" });
    await fetchMonitors();
    await fetchRecentActivity();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar onMonitorAdded={handleMonitorAdded} />

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monitors Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">🌐 Monitors</h2>

          {loading ? (
            <p className="text-gray-400">Refreshing...</p>
          ) : monitors.length === 0 ? (
            <p className="text-gray-400">No monitors yet</p>
          ) : (
            monitors.map((m) => (
              <div
                key={m._id}
                className="bg-gray-900 p-4 rounded-xl mb-3 flex justify-between items-center"
              >
                <div>
                  <p className="text-lg font-semibold">{m.name}</p>
                  <p className="text-gray-400 text-sm">{m.url}</p>
                </div>
                <div className="flex gap-2 items-center">
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      m.status === "up"
                        ? "bg-green-700"
                        : m.status === "down"
                        ? "bg-red-700"
                        : "bg-yellow-700"
                    }`}
                  >
                    {m.status}
                  </span>
                  <button
                    onClick={() => pauseMonitor(m._id)}
                    className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded-lg text-sm"
                  >
                    {m.paused ? "▶ Resume" : "⏸ Pause"}
                  </button>
                  <button
                    onClick={() => deleteMonitor(m._id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Recent Activity Section */}
        <div className="bg-gray-900 p-5 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-4">🕓 Recent Activity</h2>

          {recentActivity.length === 0 ? (
            <p className="text-gray-400 text-sm">No recent activity yet</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {recentActivity.map((log) => (
                <li
                  key={log._id}
                  className="border-b border-gray-800 pb-1 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">{log.name}</p>
                    <p className="text-gray-400 text-xs">
                      {new Date(log.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      log.status === "up"
                        ? "bg-green-700"
                        : log.status === "down"
                        ? "bg-red-700"
                        : "bg-yellow-700"
                    }`}
                  >
                    {log.status.toUpperCase()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
