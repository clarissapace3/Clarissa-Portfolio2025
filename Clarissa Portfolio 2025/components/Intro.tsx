'use client'

import React from 'react'

export default function Intro() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4 font-['Jost']">Clarissa Pace</h1>
          <p className="text-xl text-gray-800 mb-6 font-['Jost']">Product and Brand designer.</p>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-gray-500">🎓</span>
              <span className="text-gray-700 font-['Jost']">Interactive Media Arts @ NYU Tisch</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-gray-500">📍</span>
              <span className="text-gray-700 font-['Jost']">New York, NY</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-lg leading-relaxed font-['Jost']">
            Outside of work, you can find me watercoloring, baking, running, or figure skating.
          </p>
        </div>
        
        <div className="flex-shrink-0">
          <img 
            src="/clarissa.jpeg" 
            alt="Clarissa Pace" 
            className="w-64 h-64 object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  )