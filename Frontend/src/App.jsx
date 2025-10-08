import React from 'react'
import Navbar from './components/Navbar.jsx'
import Stats from './components/Stats.jsx'
import MonitorList from './components/MonitorList.jsx'
import ActivityPanel from './components/ActivityPanel.jsx'

const mock = {
  stats: [
    { title: 'Total Monitors', value: 4, subtitle: '4 active' },
    { title: 'Uptime', value: '50%', subtitle: 'Last 24 hours' },
    { title: 'Avg Response', value: '148ms', subtitle: 'Across all monitors' },
    { title: 'Incidents', value: 1, subtitle: 'Sites currently down' }
  ],
  monitors: [
    { id:1, name:'Production API', url:'https://api.production.com', status:'UP', rt:145, last:'2m ago' },
    { id:2, name:'Staging Website', url:'https://staging.example.com', status:'UP', rt:89, last:'3m ago' },
    { id:3, name:'Payment Gateway', url:'https://payments.example.com', status:'DOWN', rt:0, last:'1m ago' },
    { id:4, name:'CDN Service', url:'https://cdn.example.com', status:'CHECKING', rt:210, last:'30s ago' }
  ]
}

export default function App(){
  return (
    <div className="min-h-screen text-gray-200">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Stats items={mock.stats} />
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <MonitorList items={mock.monitors} />
          </div>
          <div className="lg:col-span-1">
            <ActivityPanel />
          </div>
        </div>
      </main>
    </div>
  )
}
