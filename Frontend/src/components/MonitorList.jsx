import React, { useEffect, useState } from "react";
import axios from "axios";

function StatusBadge({ status }) {
  const map = {
    UP: "bg-green-600 text-white",
    DOWN: "bg-red-600 text-white",
    CHECKING: "bg-amber-600 text-black",
  };
  return (
    <span
      className={`px-2 py-0.5 text-xs rounded ${
        map[status] || "bg-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function MonitorCard({ m }) {
  return (
    <div className="bg-[#0f1720] p-4 rounded-lg border border-gray-800 flex items-start justify-between">
      <div>
        <div className="flex items-center space-x-2">
          <div
            className="h-3 w-3 rounded-full"
            style={{
              background:
                m.status === "UP"
                  ? "#10B981"
                  : m.status === "DOWN"
                  ? "#ef4444"
                  : "#f59e0b",
            }}
          ></div>
          <div className="font-semibold">{m.name}</div>
          <div className="text-xs text-gray-400 ml-3">{m.url}</div>
        </div>
        <div className="text-sm text-gray-400 mt-2 flex items-center space-x-4">
          <div>⏱ {m.last || "—"}</div>
          <div>⚡ {m.rt ? `${m.rt}ms` : "—"}</div>
        </div>
        <div className="mt-3 flex items-center space-x-2">
          <button className="px-3 py-1 bg-gray-800 rounded-md text-sm">
            Pause
          </button>
          <button className="px-3 py-1 bg-gray-800 rounded-md text-sm">
            History
          </button>
          <button className="px-3 py-1 bg-gray-800 rounded-md text-sm">
            Delete
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <StatusBadge status={m.status} />
      </div>
    </div>
  );
}

export default function MonitorList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch monitors from backend
  const fetchMonitors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/monitors");
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching monitors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMonitors();
  }, []);

  if (loading) return <p className="text-gray-400">Loading monitors...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Monitors</h2>
      {items.length > 0 ? (
        items.map((m) => <MonitorCard key={m._id} m={m} />)
      ) : (
        <p className="text-gray-400">No monitors found.</p>
      )}
    </div>
  );
}
