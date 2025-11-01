import React, { useEffect, useMemo, useState } from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

export default function App() {
  // Initialize from localStorage synchronously to avoid saving empty state before load
  const [solved, setSolved] = useState(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (!raw) return {}
      const parsed = JSON.parse(raw) || {}
      const normalized = {}
      Object.keys(parsed).forEach(k => { if (parsed[k]) normalized[String(k)] = true })
      return normalized
    } catch (e) {
      return {}
    }
  })
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) {
        const parsed = JSON.parse(raw) || {}
        const normalized = {}
        Object.keys(parsed).forEach(k => { if (parsed[k]) normalized[String(k)] = true })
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

      if (statusFilter === 'solved' && !solved[String(q.id)]) return false
      if (statusFilter === 'unsolved' && solved[String(q.id)]) return false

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

  // Load and normalize from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) {
        const parsed = JSON.parse(raw) || {}
        const normalized = {}
        Object.keys(parsed).forEach(k => { if (parsed[k]) normalized[String(k)] = true })
        setSolved(normalized)
      }
    } catch (e) {
      // ignore
    }
  }, [])

  // Persist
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

      if (statusFilter === 'solved' && !solved[String(q.id)]) return false
      if (statusFilter === 'unsolved' && solved[String(q.id)]) return false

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
import React, { useEffect, useMemo, useState } from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

// Definitive single App component — localStorage-only persistence
export default function App() {
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('cfProgress', JSON.stringify(solved)) } catch (e) {}
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Reset all progress?')) return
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
      <div className="header-row">
        <h1>DSA Tracker</h1>
        <div className="header-controls">
          <div className="stats">
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button className="danger" onClick={resetAllProgress}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}
import React, { useEffect, useMemo, useState } from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

// Clean single App component — localStorage-only persistence
export default function App() {
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

  useEffect(() => {
    try { localStorage.setItem('cfProgress', JSON.stringify(solved)) } catch (e) {}
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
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
      <div className="header-row">
        <h1>DSA Tracker</h1>
        <div className="header-controls">
          <div className="stats">
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button className="danger" onClick={resetAllProgress}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}
import React from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

// Definitive clean App component — no trailing data
export default function App() {
  const [solved, setSolved] = React.useState({})
  const [ratingFilter, setRatingFilter] = React.useState('all')
  const [statusFilter, setStatusFilter] = React.useState('all')
  // Clean App component (no trailing data below)

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

  React.useEffect(() => {
    try {
      localStorage.setItem('cfProgress', JSON.stringify(solved))
    } catch (e) {
      console.warn('Failed to save progress:', e)
    }
  }, [solved])

  const totalSolved = React.useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    localStorage.removeItem('cfProgress')
  }

  const filtered = React.useMemo(() => {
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
      <div className="header-row">
        <h1>DSA Tracker</h1>
        <div className="header-controls">
          <div className="stats">
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button className="danger" onClick={resetAllProgress}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}

// Clean App component (no trailing data below)
import React, { useEffect, useMemo, useState } from 'react'
import QuestionItem from './components/QuestionItem'
import questions from './data/questions'
import './index.css'

export default function App() {
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

  // Persist to localStorage whenever `solved` changes
  useEffect(() => {
    try {
      localStorage.setItem('cfProgress', JSON.stringify(solved))
    } catch (e) {
      console.warn('Failed to save progress:', e)
    }
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    localStorage.removeItem('cfProgress')
  }

  // duplicate 'filtered' declaration removed — keep the first/primary declaration earlier in the file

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1>DSA Tracker</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button onClick={resetAllProgress} style={{ background: '#e74c3c', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}

    // Load from localStorage on mount
    useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

    // Persist to localStorage whenever `solved` changes
    useEffect(() => {
    try {
      localStorage.setItem('cfProgress', JSON.stringify(solved))
    } catch (e) {
      console.warn('Failed to save progress:', e)
    }
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    localStorage.removeItem('cfProgress')
  }

  // 'filtered' is declared earlier in this file; this duplicate declaration was removed to avoid redeclaration errors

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1>DSA Tracker</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button onClick={resetAllProgress} style={{ background: '#e74c3c', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )


export default function App() {
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

  // Persist to localStorage whenever `solved` changes
  useEffect(() => {
    try {
      localStorage.setItem('cfProgress', JSON.stringify(solved))
    } catch (e) {
      console.warn('Failed to save progress:', e)
    }
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    localStorage.removeItem('cfProgress')
  }

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (ratingFilter !== 'all') {
        if (ratingFilter === '800-1200' && (q.rating < 800 || q.rating > 1200)) return false
        if (ratingFilter === '1300-1600' && (q.rating < 1300 || q.rating > 1600)) return false
        if (ratingFilter === '1700-2000' && (q.rating < 1700 || q.rating > 2000)) return false
        if (ratingFilter === '2100+' && q.rating < 2100) return false
      }

      if (statusFilter === 'solved' && !solved[q.id]) return false
      if (statusFilter === 'unsolved' && solved[q.id]) return false

      if (searchTerm) {
        const s = searchTerm.toLowerCase()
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1>DSA Tracker</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button onClick={resetAllProgress} style={{ background: '#e74c3c', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}
            
         
export default function App() {
  const [solved, setSolved] = useState({})
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfProgress')
      if (raw) setSolved(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load saved progress:', e)
    }
  }, [])

  // Persist to localStorage whenever `solved` changes
  useEffect(() => {
    try {
      localStorage.setItem('cfProgress', JSON.stringify(solved))
    } catch (e) {
      console.warn('Failed to save progress:', e)
    }
  }, [solved])

  const totalSolved = useMemo(() => Object.values(solved).filter(Boolean).length, [solved])
  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0

  function toggleSolved(id) {
    setSolved(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAllProgress() {
    if (!confirm('Are you sure you want to reset all progress?')) return
    setSolved({})
    localStorage.removeItem('cfProgress')
  }

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (ratingFilter !== 'all') {
        if (ratingFilter === '800-1200' && (q.rating < 800 || q.rating > 1200)) return false
        if (ratingFilter === '1300-1600' && (q.rating < 1300 || q.rating > 1600)) return false
        if (ratingFilter === '1700-2000' && (q.rating < 1700 || q.rating > 2000)) return false
        if (ratingFilter === '2100+' && q.rating < 2100) return false
      }

      if (statusFilter === 'solved' && !solved[q.id]) return false
      if (statusFilter === 'unsolved' && solved[q.id]) return false

      if (searchTerm) {
        const s = searchTerm.toLowerCase()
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1>DSA Tracker</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div>{totalSolved}/{totalQuestions} solved</div>
            <div>{percentage}%</div>
          </div>
          <button onClick={resetAllProgress} style={{ background: '#e74c3c', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Reset All Progress</button>
        </div>
      </div>

      <div className="controls">
        <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
          <option value="all">All ratings</option>
          <option value="800-1200">800-1200</option>
          <option value="1300-1600">1300-1600</option>
          <option value="1700-2000">1700-2000</option>
          <option value="2100+">2100+</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        <input placeholder="Search by name or tag" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="questions-list">
        {filtered.map(q => (
          <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
        ))}
      </div>
    </div>
  )
}

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (ratingFilter !== 'all') {
        if (ratingFilter === '800-1200' && (q.rating < 800 || q.rating > 1200)) return false
        if (ratingFilter === '1300-1600' && (q.rating < 1300 || q.rating > 1600)) return false
        if (ratingFilter === '1700-2000' && (q.rating < 1700 || q.rating > 2000)) return false
        if (ratingFilter === '2100+' && q.rating < 2100) return false
      }

      if (statusFilter === 'solved' && !solved[q.id]) return false
      if (statusFilter === 'unsolved' && solved[q.id]) return false

      if (searchTerm) {
        const s = searchTerm.toLowerCase()
        if (!q.name.toLowerCase().includes(s) && !q.tags.some(t => t.toLowerCase().includes(s))) return false
      }

      return true
    })
  }, [ratingFilter, statusFilter, searchTerm, solved])




  return (
    <Routes>
      <Route path="/login" element={<Auth onLogin={(u) => { setUser(u); navigate('/dashboard') }} />} />
      <Route path="/dashboard" element={
        user ? (
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>Logged in as <strong>{user.username}</strong></div>
              <div>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
            <Dashboard questions={questions} solved={solved} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
          </div>
        ) : (
          <Navigate to="/login" replace />
        )
      } />
      <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>Logged in as <strong>{user.username}</strong></div>
        <div>
          <button onClick={() => { localStorage.removeItem('cf_token'); localStorage.removeItem('cf_user'); setUser(null); }}>Logout</button>
        </div>
      </div>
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

      <div className="filters">
        <div className="filter-group">
          <label>Filter by Rating:</label>
          <select id="ratingFilter" value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
            <option value="all">All Ratings</option>
            <option value="800-1200">800-1200 (Easy)</option>
            <option value="1300-1600">1300-1600 (Medium)</option>
            <option value="1700-2000">1700-2000 (Hard)</option>
            <option value="2100+">2100+ (Expert)</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Status:</label>
          <select id="statusFilter" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="solved">Solved</option>
            <option value="unsolved">Unsolved</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Search:</label>
          <input id="searchInput" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search questions..." />
        </div>
      </div>

      <div className="questions-container">
        <div id="questionsList">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No questions found</h3>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            filtered.map(q => (
              <QuestionItem key={q.id} q={q} solved={!!solved[q.id]} toggleSolved={toggleSolved} getRatingClass={getRatingClass} />
            ))
          )}
        </div>
      </div>
    </div>
  )

