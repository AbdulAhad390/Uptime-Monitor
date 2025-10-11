import React, { useState } from "react";
import Modal from "./Modal";

export default function Navbar({ onMonitorAdded }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-2xl font-bold">🌐 Uptime Monitor</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add Monitor
        </button>
      </div>

      {/* ✅ Modal Component */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onMonitorAdded={onMonitorAdded} // ✅ Pass callback to Modal
        />
      )}
    </nav>
  );
}
