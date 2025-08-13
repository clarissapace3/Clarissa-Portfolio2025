'use client'

import React from 'react'
import Header from '../components/Header'
import Intro from '../components/Intro'
import WorkCard from '../components/WorkCard'
import MoreFunSection from '../components/MoreFunSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Intro />
      
      {/* Professional Projects Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <WorkCard 
            title="EyeLevel.ai" 
            tags={["Design", "Marketing"]} 
            status="Present" 
          />
          <WorkCard 
            title="EyeLevel.ai" 
            tags={["Design", "Marketing"]} 
            status="Present" 
          />
          <WorkCard 
            title="EyeLevel.ai" 
            tags={["Design", "Marketing"]} 
            status="Present" 
          />
        </div>
      </section>
      
      <MoreFunSection />
      <Footer />
    </main>
  )
}

