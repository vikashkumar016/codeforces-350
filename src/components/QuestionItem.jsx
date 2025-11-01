import React from 'react'

export default function QuestionItem({ q, solved, toggleSolved, getRatingClass }) {
  return (
    <div className="question-item">
      <div className="question-number">#{q.id}</div>
      <div className="question-details">
        <h3>{q.name}</h3>
        <a href={q.link} target="_blank" rel="noreferrer">View Problem →</a>
        <div className="tags">
          {q.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
      <div>
        <span className={`rating-badge ${getRatingClass(q.rating)}`}>{q.rating}</span>
      </div>
      <div className="checkbox-wrapper">
        <input type="checkbox" checked={solved} onChange={() => toggleSolved(q.id)} />
      </div>
    </div>
  )
}
