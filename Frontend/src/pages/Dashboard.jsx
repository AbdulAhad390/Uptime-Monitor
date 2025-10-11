import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { io } from "socket.io-client";

export default function Dashboard() {
  const [monitors, setMonitors] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedMonitor, setSelectedMonitor] = useState(null);

  const fetchMonitors = async () => {
    const res = await fetch("http://localhost:5000/api/monitors");
    const data = await res.json();
    setMonitors(data);
  };

  const fetchRecentActivity = async () => {
    const res = await fetch("http://localhost:5000/api/monitors/activity");
    const data = await res.json();
    setRecentActivity(data);
  };

  useEffect(() => {
    fetchMonitors();
    fetchRecentActivity();

    const socket = io("http://localhost:5000");

    socket.on("monitorAdded", (newMonitor) => {
      setMonitors((prev) => [newMonitor, ...prev]);
      fetchRecentActivity();
    });

    socket.on("monitorUpdated", (updated) => {
      setMonitors((prev) =>
        prev.map((m) => (m._id === updated._id ? updated : m))
      );
      fetchRecentActivity();
    });

    socket.on("monitorDeleted", (id) => {
      setMonitors((prev) => prev.filter((m) => m._id !== id));
      fetchRecentActivity();
    });

    return () => socket.disconnect();
  }, []);

  // 🟠 Pause/Resume
  const togglePause = async (id) => {
    await fetch(`http://localhost:5000/api/monitors/${id}/pause`, {
      method: "PATCH",
    });
  };

  // 🗑 Delete
  const deleteMonitor = async (id) => {
    if (!window.confirm("Are you sure you want to delete this monitor?")) return;
    await fetch(`http://localhost:5000/api/monitors/${id}`, {
      method: "DELETE",
    });
  };

  // 🕓 View History
  const viewHistory = async (id) => {
    const res = await fetch(`http://localhost:5000/api/monitors/${id}/history`);
    const data = await res.json();
    setSelectedMonitor(id);
    setHistory(data);
    setShowHistory(true);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar onMonitorAdded={fetchMonitors} />

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monitors Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">🌐 Monitors</h2>

          {monitors.length === 0 ? (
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
                    {m.paused ? "PAUSED" : m.status.toUpperCase()}
                  </span>
                  <button
                    onClick={() => togglePause(m._id)}
                    className="bg-yellow-600 px-2 py-1 rounded hover:bg-yellow-700"
                  >
                    {m.paused ? "▶ Resume" : "⏸ Pause"}
                  </button>
                  <button
                    onClick={() => viewHistory(m._id)}
                    className="bg-blue-600 px-2 py-1 rounded hover:bg-blue-700"
                  >
                    📜 History
                  </button>
                  <button
                    onClick={() => deleteMonitor(m._id)}
                    className="bg-red-600 px-2 py-1 rounded hover:bg-red-700"
                  >
                    ❌ Delete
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

      {/* History Modal */}
      {showHistory && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center"
          onClick={() => setShowHistory(false)}
        >
          <div
            className="bg-gray-800 rounded-lg p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-3">📜 History Logs</h3>
            {history.length === 0 ? (
              <p className="text-gray-400 text-sm">No history available</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {history.map((h, i) => (
                  <li key={i} className="border-b border-gray-700 pb-1">
                    <p>
                      <span
                        className={`font-semibold ${
                          h.status === "up"
                            ? "text-green-400"
                            : h.status === "down"
                            ? "text-red-400"
                            : "text-yellow-400"
                        }`}
                      >
                        {h.status.toUpperCase()}
                      </span>{" "}
                      - {new Date(h.timestamp).toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-xs">
                      Response Time: {h.responseTime} ms
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <button
              onClick={() => setShowHistory(false)}
              className="mt-4 w-full bg-red-600 py-2 rounded hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
