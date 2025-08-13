'use client'

import React from 'react'

interface WorkCardProps {
  title: string
  tags: string[]
  status: string
}

export default function WorkCard({ title, tags, status }: WorkCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="w-full h-48 bg-gray-100 border border-gray-200 rounded mb-4"></div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 font-['Jost']">{title}</h3>
        <span className="text-sm text-gray-500 font-['Jost']">{status}</span>
      </div>
      <div className="flex space-x-2 mt-2">
        {tags.map((tag, index) => (
          <span 
            key={index}
            className="px-3 py-1 bg-pink-100 text-pink-800 text-xs rounded-full font-['Jost']"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
