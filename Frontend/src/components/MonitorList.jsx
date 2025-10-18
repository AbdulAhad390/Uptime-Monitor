import React from 'react'

function StatusBadge({status}){
  const map = {
    up: 'bg-green-600 text-white',
    down: 'bg-red-600 text-white',
    UP: 'bg-green-600 text-white',
    DOWN: 'bg-red-600 text-white',
    CHECKING: 'bg-amber-600 text-black'
  }
  return <span className={`px-2 py-0.5 text-xs rounded ${map[status]||'bg-gray-600'}`}>{status?.toUpperCase()}</span>
}

function MonitorCard({m, onDelete, onTogglePause}){
  // Generate a simple name from URL if no name is provided
  const getName = (url) => {
    try {
      const urlObj = new URL(url)
      return urlObj.hostname.replace('www.', '')
    } catch {
      return url
    }
  }

  // Format last checked time
  const getLastChecked = (date) => {
    if (!date) return 'Never'
    const now = new Date()
    const lastChecked = new Date(date)
    const diffMs = now - lastChecked
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this monitor?')) {
      onDelete(m._id)
    }
  }

  const handlePause = () => {
    onTogglePause(m._id)
  }

  // const handleHistory = () => {
  //   // TODO: Implement history functionality
  //   alert('History functionality coming soon!')
  // }

  return (
    <div className="bg-[#0f1720] p-4 rounded-lg border border-gray-800 flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <div 
            className="h-3 w-3 rounded-full" 
            style={{
              background: m.paused 
                ? '#6b7280'
                : m.status === 'up' || m.status === 'UP' 
                ? '#10B981' 
                : m.status === 'down' || m.status === 'DOWN'
                ? '#ef4444' 
                : '#f59e0b'
            }}
          ></div>
          <div className="font-semibold">{getName(m.url)}</div>
          {m.paused && <span className="text-xs bg-gray-600 text-gray-300 px-2 py-0.5 rounded">PAUSED</span>}
          <div className="text-xs text-gray-400 ml-3 truncate max-w-xs">{m.url}</div>
        </div>
        <div className="text-sm text-gray-400 mt-2 flex items-center space-x-4">
          <div>⏱ {getLastChecked(m.lastChecked)}</div>
          <div>👤 {m.username}</div>
        </div>
        <div className="mt-3 flex items-center space-x-2">
          <button 
            onClick={handlePause}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              m.paused 
                ? 'bg-green-800 hover:bg-green-700' 
                : 'bg-yellow-800 hover:bg-yellow-700'
            }`}
          >
            {m.paused ? 'Resume' : 'Pause'}
          </button>
          {/* <button 
            onClick={handleHistory}
            className="px-3 py-1 bg-gray-800 rounded-md text-sm hover:bg-gray-700 transition-colors"
          >
            History
          </button> */}
          <button 
            onClick={handleDelete}
            className="px-3 py-1 bg-red-800 rounded-md text-sm hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <StatusBadge status={m.status} />
      </div>
    </div>
  )
}

export default function MonitorList({items, onDelete, onTogglePause, loading}){
  if (loading && items.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold mb-2">Monitors</h2>
        <div className="bg-[#0f1720] p-8 rounded-lg border border-gray-800 text-center">
          <div className="text-gray-400">Loading monitors...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Monitors</h2>
      {items.length === 0 ? (
        <div className="bg-[#0f1720] p-8 rounded-lg border border-gray-800 text-center">
          <div className="text-gray-400 mb-2">No monitors added yet</div>
          <div className="text-sm text-gray-500">Click "Add Monitor" to get started</div>
        </div>
      ) : (
        items.map(m => <MonitorCard key={m._id} m={m} onDelete={onDelete} onTogglePause={onTogglePause} />)
      )}
    </div>
  )
}
