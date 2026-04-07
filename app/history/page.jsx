'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabase'

export default function History() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    const { data } = await supabase
      .from('sessions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20)
    if (data) setSessions(data)
    setLoading(false)
  }

  return (
    <main className="min-h-screen" style={{backgroundColor: '#faf7f2'}}>
      <nav className="px-8 py-5 flex justify-between items-center border-b" style={{borderColor: '#e8e0d5', backgroundColor: 'white'}}>
        <Link href="/" className="text-2xl font-bold" style={{color: '#2d2d2d', fontFamily: 'Georgia, serif'}}>
          ← study buddy 📚
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-bold mb-2" style={{fontFamily: 'Georgia, serif', color: '#2d2d2d'}}>
          Your Study History 📖
        </h1>
        <p className="text-sm mb-8" style={{color: '#6b6b6b'}}>Track your progress over time</p>

        {loading ? (
          <p style={{color: '#6b6b6b'}}>Loading...</p>
        ) : sessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg mb-4" style={{color: '#6b6b6b'}}>No sessions yet!</p>
            <Link href="/" className="px-6 py-3 rounded-full text-sm font-medium" style={{backgroundColor: '#9b8ec4', color: 'white'}}>
              Start Studying
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {sessions.map((session) => {
              const percentage = session.score_total > 0
                ? Math.round((session.score_correct / session.score_total) * 100)
                : 0
              return (
                <div key={session.id} className="bg-white rounded-2xl p-6 border" style={{borderColor: '#e8e0d5'}}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{color: '#2d2d2d'}}>{session.topic}</h3>
                      <p className="text-xs" style={{color: '#9b9b9b'}}>
                        {new Date(session.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold" style={{color: percentage >= 70 ? '#2d6a4f' : percentage >= 40 ? '#8a7a3a' : '#721c24'}}>
                        {percentage}%
                      </div>
                      <div className="text-xs" style={{color: '#6b6b6b'}}>
                        {session.score_correct}/{session.score_total} correct
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-full h-2 overflow-hidden" style={{backgroundColor: '#f0ebe3'}}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: percentage >= 70 ? '#84a378' : percentage >= 40 ? '#f5e6a3' : '#e8a5a5'
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
        {sessions.length > 0 && (
  <div className="mt-12">
    <h2 className="text-2xl font-bold mb-6" style={{fontFamily: 'Georgia, serif', color: '#2d2d2d'}}>
      Topic Performance 🎯
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(
        sessions.reduce((acc, session) => {
          if (!acc[session.topic]) {
            acc[session.topic] = { correct: 0, total: 0 }
          }
          acc[session.topic].correct += session.score_correct
          acc[session.topic].total += session.score_total
          return acc
        }, {})
      ).map(([topic, stats]) => {
        const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
        return (
          <div key={topic} className="bg-white rounded-2xl p-5 border" style={{borderColor: '#e8e0d5'}}>
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium" style={{color: '#2d2d2d'}}>{topic}</span>
              <span className="text-sm font-bold" style={{color: pct >= 70 ? '#2d6a4f' : pct >= 40 ? '#8a7a3a' : '#721c24'}}>
                {pct}%
              </span>
            </div>
            <div className="rounded-full h-2 overflow-hidden" style={{backgroundColor: '#f0ebe3'}}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${pct}%`,
                  backgroundColor: pct >= 70 ? '#84a378' : pct >= 40 ? '#f5e6a3' : '#e8a5a5'
                }}
              />
            </div>
            <p className="text-xs mt-2" style={{color: '#9b9b9b'}}>
              {stats.correct}/{stats.total} correct across {sessions.filter(s => s.topic === topic).length} sessions
            </p>
            {pct < 50 && (
              <p className="text-xs mt-1" style={{color: '#e8a5a5'}}>
                ⚠️ Needs more practice!
              </p>
            )}
          </div>
        )
      })}
    </div>
  </div>
)}
      </div>
    </main>
  )
}