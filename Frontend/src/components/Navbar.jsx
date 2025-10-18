import React from 'react'

export default function Navbar({ onAddMonitor, onCheckUptime }){
  return (
    <header className="bg-[#0b1220] border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 rounded-md p-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 10a7 7 0 1114 0 7 7 0 01-14 0zM9 8a1 1 0 102 0 1 1 0 00-2 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold">Uptime Monitor</div>
            <div className="text-sm text-gray-400">Real-time website monitoring</div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-3 py-2 bg-gray-800 text-gray-200 rounded-md hover:bg-gray-700">⚙️</button>
          <button 
            onClick={onCheckUptime}
            className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors"
          >
            🔍 Check Now
          </button>
          <button 
            onClick={onAddMonitor}
            className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
          >
            + Add Monitor
          </button>
        </div>
      </div>
    </header>
  )
}
