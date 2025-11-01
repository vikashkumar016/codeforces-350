import React, { useMemo } from 'react'
import QuestionItem from './components/QuestionItem'

export default function Dashboard({ questions, solved, toggleSolved, getRatingClass }) {
  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  return (
    <div>
      <header>
        <h1><span className="logo">🚀</span> Codeforces Top 350 Master Tracker</h1>
        <div className="subtitle">⚡ Your Complete Journey from Beginner to Expert</div>
        <div className="progress-bar">
          <div className="progress-fill" id="progressBar" style={{ width: `${percentage}%` }}>{percentage}%</div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-number" id="totalSolved">{totalSolved}</div>
            <div className="stat-label">Solved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" id="totalQuestions">{totalQuestions}</div>
            <div className="stat-label">Total Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" id="percentageSolved">{percentage}%</div>
            <div className="stat-label">Completion</div>
          </div>
        </div>
      </header>

      <div className="questions-container">
        <div id="questionsList">
          {questions.map(q => (
            <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
          ))}
        </div>
      </div>
    </div>
  )
}
