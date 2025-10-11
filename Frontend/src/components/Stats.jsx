import React from 'react'

function Card({title, value, subtitle}){
  return (
    <div className="bg-[#0f1720] p-4 rounded-lg border border-gray-800">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{subtitle}</div>
    </div>
  )
}

export default function Stats({items}){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it,idx)=> <Card key={idx} {...it} />)}
    </div>
  )
}
