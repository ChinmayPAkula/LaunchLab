import { useState } from 'react'
import './Hero.css'

export default function Hero({ onGenerate, spinning }) {
  return (
    <div className="hero">
      <h1>Generate your next<br />big idea instantly.</h1>
      <p>Combine industries, problems, audiences, and revenue models to spark your next startup concept.</p>
      <button
        className={`generate-btn${spinning ? ' spinning' : ''}`}
        onClick={onGenerate}
      >
        <span className="btn-icon">{spinning ? '↻' : '▶'}</span>
        Generate Idea
      </button>
    </div>
  )
}
