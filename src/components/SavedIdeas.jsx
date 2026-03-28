import './SavedIdeas.css'

export default function SavedIdeas({ ideas, onDelete, onClearAll }) {
  return (
    <div className="saved-section">
      <div className="saved-header">
        <span className="saved-title">Saved Ideas ({ideas.length})</span>
        <button className="clear-btn" onClick={onClearAll}>Clear all</button>
      </div>
      <div className="saved-list">
        {ideas.map((idea, i) => (
          <div className="saved-item" key={idea.savedAt}>
            <span className="saved-item-text">{idea.title}</span>
            <button
              className="saved-del"
              onClick={() => onDelete(i)}
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
