import { useEffect, useState } from 'react'
import type { MoodEntry, MoodStats } from './types'
import { MoodEntryForm } from './components/MoodEntry'
import { MoodHistory } from './components/MoodHistory'
import { MoodStatsView } from './components/MoodStats'
import { saveEntries, loadEntries, calculateStats } from './utils'
import './App.css'

function App() {
  const [entries, setEntries] = useState<MoodEntry[]>([])
  const [stats, setStats] = useState<MoodStats>({
    totalEntries: 0,
    averageMood: 0,
    averageMoodBefore: 0,
    averageMoodAfter: 0,
    averageImprovement: 0,
    copingSuccessRate: 0,
    topTriggers: [],
    topCopingStrategies: [],
    commonBodyFeelings: {},
    moodCounts: {},
    thisWeekAverage: 0,
    trendingMood: 'none'
  })
  const [activeTab, setActiveTab] = useState<'entry' | 'history' | 'stats'>('entry')

  // Load entries from localStorage on mount
  useEffect(() => {
    const saved = loadEntries()
    setEntries(saved)
    setStats(calculateStats(saved))
  }, [])

  // Save entries to localStorage whenever they change
  useEffect(() => {
    saveEntries(entries)
    setStats(calculateStats(entries))
  }, [entries])

  const handleAddEntry = (newEntry: MoodEntry) => {
    setEntries([newEntry, ...entries])
  }

  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter(entry => entry.id !== id)
    setEntries(updated)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎭 Mood Journal</h1>
          <p>Track your emotions and understand your mood patterns</p>
        </div>
      </header>

      <nav className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'entry' ? 'active' : ''}`}
          onClick={() => setActiveTab('entry')}
        >
          📝 New Entry
        </button>
        <button
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📚 History ({entries.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          📊 Insights
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'entry' && (
          <div className="tab-content">
            <MoodEntryForm onAdd={handleAddEntry} />
          </div>
        )}
        {activeTab === 'history' && (
          <div className="tab-content">
            <MoodHistory entries={entries} onDelete={handleDeleteEntry} />
          </div>
        )}
        {activeTab === 'stats' && (
          <div className="tab-content">
            <MoodStatsView stats={stats} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>💙 Remember: Your feelings matter. Be kind to yourself.</p>
      </footer>
    </div>
  )
}

export default App
