import React, { useState } from "react";
import axios from "axios";

export default function Modal({ isOpen, onClose, onMonitorAdded }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("/api/monitors", { name, url });

      if (res.status === 201) {
        setMessage("✅ Monitor added successfully!");

        // ✅ Immediately refresh parent data (Dashboard)
        if (onMonitorAdded) onMonitorAdded();

        // ✅ Reset form and close modal
        setName("");
        setUrl("");
        setTimeout(() => {
          onClose();
          setMessage("");
        }, 700);
      }
    } catch (err) {
      console.error(err);
      setMessage(
        `❌ ${err.response?.data?.error || "Failed to add monitor"}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-700 rounded-lg shadow-lg w-full max-w-md p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Add New Monitor
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full p-2 border rounded-md dark:bg-gray-600"
            required
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Monitor Name"
            className="w-full p-2 border rounded-md dark:bg-gray-600"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            {loading ? "Adding..." : "Add Monitor"}
          </button>
          {message && (
            <p className="text-sm text-center mt-2 dark:text-gray-100">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
