'use client'

import React from 'react'

interface FunProjectProps {
  title: string
  dateRange: string
}

export default function MoreFunSection() {
  const projects: FunProjectProps[] = [
    { title: "Kismet", dateRange: "January 2025 - May 2025" },
    { title: "CanvasCollective", dateRange: "November 2024 - Jan 2025" },
    { title: "U.S. Department of Commerce Advocacy Center", dateRange: "June 2024 - November 2024" }
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-blue-600 mb-8 font-['Jost']">More Fun</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="w-full h-48 bg-gray-100 border border-gray-200 rounded mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 font-['Jost']">{project.title}</h3>
            <p className="text-sm text-gray-600 font-['Jost']">{project.dateRange}</p>
          </div>
        ))}
      </div>
    </section>
  )
}