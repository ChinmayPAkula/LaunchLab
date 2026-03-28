import { useEffect, useRef, useState } from 'react'
import { formatINR } from '../utils/generator'
import './IdeaCard.css'

export default function IdeaCard({ idea, onSave, onRegenerate, onCopy }) {
  const { title, industry, audience, revenue, valuationCr, prob, marketCr, id } = idea
  const fillRef = useRef(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSaved(false)
    const timer = setTimeout(() => {
      if (fillRef.current) fillRef.current.style.width = prob + '%'
    }, 120)
    return () => clearTimeout(timer)
  }, [idea])

  const probColor = prob >= 60 ? '#3b6d11' : prob >= 40 ? '#854f0b' : '#a32d2d'
  const probBg   = prob >= 60 ? '#eaf3de' : prob >= 40 ? '#faeeda' : '#fcebeb'

  function handleSave() {
    if (saved) return
    setSaved(true)
    onSave()
  }

  return (
    <div className="idea-card fade-in">
      <div className="idea-header">
        <div className="idea-title">{title}</div>
        <span className="idea-badge">#{id}</span>
      </div>

      <div className="tags">
        <span className="tag industry">🏭 {industry}</span>
        <span className="tag audience">👥 {audience}</span>
        <span className="tag revenue">💰 {revenue}</span>
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="metric-label">Est. Valuation</div>
          <div className="metric-value">{formatINR(valuationCr)}</div>
        </div>

        <div className="metric">
          <div className="metric-label">Success Probability</div>
          <div className="metric-value" style={{ color: probColor }}>{prob}%</div>
          <div className="prob-bar" style={{ background: probBg }}>
            <div
              ref={fillRef}
              className="prob-fill"
              style={{ width: '0%', background: probColor }}
            />
          </div>
        </div>

        <div className="metric">
          <div className="metric-label">Market Size</div>
          <div className="metric-value">{formatINR(marketCr)}</div>
        </div>
      </div>

      <div className="actions">
        <button
          className={`action-btn${saved ? ' saved' : ''}`}
          onClick={handleSave}
          disabled={saved}
        >
          {saved ? '✓ Saved' : '+ Save Idea'}
        </button>
        <button className="action-btn" onClick={onRegenerate}>↺ Regenerate</button>
        <button className="action-btn" onClick={onCopy}>⎘ Copy</button>
      </div>
    </div>
  )
}
