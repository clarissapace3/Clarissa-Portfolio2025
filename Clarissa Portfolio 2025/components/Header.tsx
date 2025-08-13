'use client'

import React from 'react'

export default function Header() {
  return (
    <header className="flex justify-between items-center p-6 border-b border-gray-200">
      <div className="text-xl font-semibold text-gray-800 font-['Jost']">Clarissa Logo</div>
      <nav className="flex space-x-6">
        <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors font-['Jost']">About me</a>
        <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors font-['Jost']">Contact</a>
      </nav>
    </header>
  )
}
