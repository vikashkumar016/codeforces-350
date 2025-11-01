import React, { useEffect, useMemo, useState } from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

export default function App() {
  // store solved as a map of string id -> true
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) {
        // ensure keys are strings
        const parsed = JSON.parse(raw)
        const normalized = {}
        Object.keys(parsed || {}).forEach(k => { if (parsed[k]) normalized[String(k)] = true })
        setSolved(normalized)
      }
    } catch (e) {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('cfProgress', JSON.stringify(solved)) } catch (e) {}
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    const key = String(id)
    setSolved(prev => {
      const copy = { ...prev }
      if (copy[key]) delete copy[key]
      else copy[key] = true
      return copy
    })
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    try { localStorage.removeItem('cfProgress') } catch (e) {}
  }

  const filtered = useMemo(() => {
    const s = searchTerm.trim().toLowerCase()
    return questions.filter(q => {
      if (ratingFilter !== 'all') {
        if (ratingFilter === '800-1200' && (q.rating < 800 || q.rating > 1200)) return false
        if (ratingFilter === '1300-1600' && (q.rating < 1300 || q.rating > 1600)) return false
        if (ratingFilter === '1700-2000' && (q.rating < 1700 || q.rating > 2000)) return false
        if (ratingFilter === '2100+' && q.rating < 2100) return false
      }

      if (statusFilter === 'solved' && !solved[q.id]) return false
      if (statusFilter === 'unsolved' && solved[q.id]) return false

      if (s) {
        if (!q.name.toLowerCase().includes(s) && !q.tags.some(t => t.toLowerCase().includes(s))) return false
      }

      return true
    })
  }, [ratingFilter, statusFilter, searchTerm, solved])

  function getRatingClass(r) {
    if (r <= 800) return 'r-800'
    if (r <= 1000) return 'r-1000'
    if (r <= 1300) return 'r-1300'
    if (r <= 1600) return 'r-1600'
    if (r <= 2000) return 'r-2000'
    return 'r-2100'
  }

  return (
    <div className="container">
      <header>
        <h1><span className="logo">🔥</span> Codeforces Top 350</h1>
        <div className="subtitle">Track your solved problems — progress is saved locally in your browser</div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percentage}%` }}>{percentage}%</div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{totalSolved}</div>
            <div className="stat-label">Solved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalQuestions}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{percentage}%</div>
            <div className="stat-label">Completion</div>
          </div>
        </div>

      </header>

      <div className="filters">
        <div className="filter-group">
          <label>Filter by Rating:</label>
          <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
            <option value="all">All Ratings</option>
            <option value="800-1200">800-1200</option>
            <option value="1300-1600">1300-1600</option>
            <option value="1700-2000">1700-2000</option>
            <option value="2100+">2100+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="solved">Solved</option>
            <option value="unsolved">Unsolved</option>
          </select>
        </div>

        <div className="filter-group" style={{ flex: 1 }}>
          <label>Search:</label>
          <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={resetAllProgress} style={{ background: '#e74c3c', color: '#fff', padding: '10px 14px', border: 'none', borderRadius: 10, cursor: 'pointer' }}>Reset All</button>
        </div>
      </div>

      <div className="questions-container">
        {filtered.length === 0 ? (
          <div className="empty-state">No problems found. Try changing filters.</div>
        ) : (
          filtered.map(q => (
            <QuestionItem key={q.id} q={q} solved={!!solved[String(q.id)]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
          ))
        )}
      </div>
    </div>
  )
}
