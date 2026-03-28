import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IdeaCard from './components/IdeaCard'
import SavedIdeas from './components/SavedIdeas'
import Toast from './components/Toast'
import { generateStartupIdea } from './utils/generator'
import './App.css'

export default function App() {
  const [currentIdea, setCurrentIdea] = useState(null)
  const [savedIdeas, setSavedIdeas] = useState([])
  const [toast, setToast] = useState('')
  const [spinning, setSpinning] = useState(false)

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2000)
  }

  function handleGenerate() {
    setSpinning(true)
    setTimeout(() => setSpinning(false), 500)
    setCurrentIdea(generateStartupIdea())
  }

  function handleSave() {
    if (!currentIdea) return
    setSavedIdeas(prev => [{ ...currentIdea, savedAt: Date.now() }, ...prev])
    showToast('Idea saved!')
  }

  function handleDelete(index) {
    setSavedIdeas(prev => prev.filter((_, i) => i !== index))
  }

  function handleClearAll() {
    setSavedIdeas([])
    showToast('Cleared!')
  }

  function handleCopy() {
    if (!currentIdea) return
    navigator.clipboard.writeText(currentIdea.title)
    showToast('Copied to clipboard!')
  }

  return (
    <div className="app">
      <div className="container">
        <Navbar />
        <Hero onGenerate={handleGenerate} spinning={spinning} />
        {currentIdea ? (
          <IdeaCard
            idea={currentIdea}
            onSave={handleSave}
            onRegenerate={handleGenerate}
            onCopy={handleCopy}
          />
        ) : (
          <div className="empty-state">
            <div className="empty-icon">💡</div>
            <p>Your startup idea will appear here.<br />Hit "Generate Idea" to get started.</p>
          </div>
        )}
        {savedIdeas.length > 0 && (
          <SavedIdeas
            ideas={savedIdeas}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
        )}
      </div>
      <Toast message={toast} />
    </div>
  )
}
