import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Stats from './components/Stats.jsx'
import MonitorList from './components/MonitorList.jsx'
import ActivityPanel from './components/ActivityPanel.jsx'
import AddMonitorModal from './components/AddMonitorModal.jsx'
import { ToastContainer } from './components/Toast.jsx'

const BACKEND_URL = 'http://localhost:5000/api/monitor'

export default function App(){
  const [monitors, setMonitors] = useState([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [toasts, setToasts] = useState([])

  // Toast helper functions
  const showToast = (type, title, message, duration = 3000) => {
    const id = Date.now() + Math.random()
    const newToast = { id, type, title, message, show: true, duration }
    setToasts(prev => [...prev, newToast])
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  // Fetch all monitors from backend
  const fetchMonitors = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${BACKEND_URL}/all`)
      if (!response.ok) throw new Error('Failed to fetch monitors')
      const data = await response.json()
      setMonitors(data)
      setError('')
    } catch (err) {
      setError('Failed to load monitors: ' + err.message)
      console.error('Error fetching monitors:', err)
    } finally {
      setLoading(false)
    }
  }

  // Add new monitor
  const addMonitor = async (monitorData) => {
    try {
      setLoading(true)
      const response = await fetch(`${BACKEND_URL}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(monitorData),
      })
      
      if (!response.ok) throw new Error('Failed to add monitor')
      
      setModalOpen(false)
      fetchMonitors() // Refresh the list
      setError('')
      showToast('success', 'Monitor Added', 'Your monitor has been added successfully!')
    } catch (err) {
      const errorMsg = 'Failed to add monitor: ' + err.message
      setError(errorMsg)
      showToast('error', 'Error', errorMsg)
      console.error('Error adding monitor:', err)
    } finally {
      setLoading(false)
    }
  }

  // Delete monitor
  const deleteMonitor = async (id) => {
    try {
      setLoading(true)
      const response = await fetch(`${BACKEND_URL}/delete/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) throw new Error('Failed to delete monitor')
      
      fetchMonitors() // Refresh the list
      setError('')
      showToast('success', 'Monitor Deleted', 'The monitor has been deleted successfully!')
    } catch (err) {
      const errorMsg = 'Failed to delete monitor: ' + err.message
      setError(errorMsg)
      showToast('error', 'Error', errorMsg)
      console.error('Error deleting monitor:', err)
    } finally {
      setLoading(false)
    }
  }

  // Toggle pause/unpause for monitor
  const togglePause = async (id) => {
    try {
      setLoading(true)
      const response = await fetch(`${BACKEND_URL}/toggle-pause/${id}`, {
        method: 'PATCH',
      })
      
      if (!response.ok) throw new Error('Failed to toggle pause status')
      
      const data = await response.json()
      fetchMonitors() // Refresh the list
      setError('')
      
      const action = data.paused ? 'paused' : 'resumed'
      showToast('info', 'Monitor ' + action.charAt(0).toUpperCase() + action.slice(1), `Monitor has been ${action} successfully!`)
    } catch (err) {
      const errorMsg = 'Failed to toggle pause status: ' + err.message
      setError(errorMsg)
      showToast('error', 'Error', errorMsg)
      console.error('Error toggling pause:', err)
    } finally {
      setLoading(false)
    }
  }

  // Calculate stats from monitors data
  const calculateStats = () => {
    const total = monitors.length
    const active = monitors.filter(m => m.status === 'up' && !m.paused).length
    const paused = monitors.filter(m => m.paused).length
    const uptime = total > 0 ? Math.round((active / total) * 100) : 0
    const incidents = monitors.filter(m => m.status === 'down' && !m.paused).length
    
    return [
      { title: 'Total Monitors', value: total, subtitle: `${active} active, ${paused} paused` },
      { title: 'Uptime', value: `${uptime}%`, subtitle: 'Last 24 hours' },
      { title: 'Avg Response', value: '148ms', subtitle: 'Across all monitors' },
      { title: 'Incidents', value: incidents, subtitle: 'Sites currently down' }
    ]
  }

  useEffect(() => {
    fetchMonitors()
  }, [])

  return (
    <div className="min-h-screen text-gray-200">
      <Navbar onAddMonitor={() => setModalOpen(true)} />
      <main className="max-w-6xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        <Stats items={calculateStats()} />
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <MonitorList 
              items={monitors} 
              onDelete={deleteMonitor}
              onTogglePause={togglePause}
              loading={loading}
            />
          </div>
          <div className="lg:col-span-1">
            <ActivityPanel />
          </div>
        </div>
      </main>
      
      <AddMonitorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={addMonitor}
        loading={loading}
      />
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
// import { useEffect, useState } from "react";

// export default function App() {
//   const [url, setUrl] = useState("");
//   const [email, setEmail] = useState("");
//   const [websites, setWebsites] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const backendURL = "http://localhost:5000/api/monitor";

//   // Fetch all websites
//   const fetchWebsites = async () => {
//     const res = await fetch(`${backendURL}/all`);
//     const data = await res.json();
//     setWebsites(data);
//   };

//   useEffect(() => {
//     fetchWebsites();
//   }, []);

//   // Add new website
//   const addWebsite = async (e) => {
//     e.preventDefault();
//     if (!url || !email) return alert("Please enter URL and email");
//     setLoading(true);
//     const res = await fetch(`${backendURL}/add`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ url, userEmail: email }),
//     });
//     await res.json();
//     setUrl("");
//     setEmail("");
//     setLoading(false);
//     fetchWebsites();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
//       <h1 className="text-3xl font-bold mb-6 text-blue-700">
//         🌐 Uptime Monitor Tool
//       </h1>

//       <form
//         onSubmit={addWebsite}
//         className="bg-white shadow-md rounded-lg p-4 w-full max-w-md mb-6"
//       >
//         <input
//           type="text"
//           placeholder="Website URL (https://example.com)"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           className="border p-2 w-full mb-3 rounded-md"
//         />
//         <input
//           type="email"
//           placeholder="Your Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="border p-2 w-full mb-3 rounded-md"
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 text-white p-2 w-full rounded-md hover:bg-blue-700"
//           disabled={loading}
//         >
//           {loading ? "Adding..." : "Add Website"}
//         </button>
//       </form>

//       <div className="w-full max-w-2xl">
//         <h2 className="text-xl font-semibold mb-3 text-gray-800">
//           Monitored Websites
//         </h2>
//         <div className="bg-white shadow rounded-lg p-4">
//           {websites.length === 0 ? (
//             <p className="text-gray-500">No websites added yet.</p>
//           ) : (
//             <ul>
//               {websites.map((site) => (
//                 <li
//                   key={site._id}
//                   className="flex justify-between border-b py-2 text-gray-700"
//                 >
//                   <span>{site.url}</span>
//                   <span
//                     className={`font-semibold ${
//                       site.status === "up" ? "text-green-600" : "text-red-600"
//                     }`}
//                   >
//                     {site.status.toUpperCase()}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
