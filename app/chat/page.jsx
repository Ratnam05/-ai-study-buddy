'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { supabase } from '../lib/supabase'

export default function Chat() {
  const [topic, setTopic] = useState('')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [sessionId, setSessionId] = useState(null)
  const [sessionEnded, setSessionEnded] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const t = params.get('topic') || 'General'
    setTopic(t)
    setMessages([{
      role: 'assistant',
      content: `Hi! 👋 I'm your study buddy for **${t}**. I'll ask you questions and help you learn. Ready to start? Let's go! 🌸`
    }])
    createSession(t)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const createSession = async (t) => {
    const { data, error } = await supabase
      .from('sessions')
      .insert({ topic: t, score_correct: 0, score_total: 0 })
      .select()
      .single()
    if (data) setSessionId(data.id)
  }

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMessage = { role: 'user', content: input }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, topic })
      })
      const data = await res.json()
      const aiReply = data.reply
      const lowerReply = aiReply.toLowerCase()

      const isCorrect = (
        lowerReply.includes('correct!') ||
        lowerReply.includes("that's correct") ||
        lowerReply.includes('you got it') ||
        lowerReply.includes('well done') ||
        lowerReply.includes('excellent') ||
        lowerReply.includes('great job') ||
        lowerReply.includes('right!')
      ) && !lowerReply.includes('not correct') && !lowerReply.includes('incorrect')

      const isWrong = (
        lowerReply.includes('incorrect') ||
        lowerReply.includes('not quite') ||
        lowerReply.includes("that's not") ||
        lowerReply.includes('wrong')
      )

      let newScore = score
      if (isCorrect) {
        newScore = { correct: score.correct + 1, total: score.total + 1 }
        setScore(newScore)
      } else if (isWrong) {
        newScore = { correct: score.correct, total: score.total + 1 }
        setScore(newScore)
      }

      const updatedMessages = [...newMessages, { role: 'assistant', content: aiReply }]
      setMessages(updatedMessages)

      if (sessionId) {
        await supabase.from('sessions').update({
          score_correct: newScore.correct,
          score_total: newScore.total
        }).eq('id', sessionId)

        await supabase.from('messages').insert([
          { session_id: sessionId, role: 'user', content: input },
          { session_id: sessionId, role: 'assistant', content: aiReply }
        ])
      }

    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: 'Oops! Something went wrong. Try again! 🌸' }])
    }
    setLoading(false)
  }

  const endSession = () => {
    setSessionEnded(true)
  }

  if (sessionEnded) {
    const percentage = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0
    return (
      <main className="min-h-screen flex items-center justify-center" style={{backgroundColor: '#faf7f2'}}>
        <div className="max-w-md w-full mx-auto px-6 text-center">
          <div className="bg-white rounded-3xl p-8 border" style={{borderColor: '#e8e0d5'}}>
            <div className="text-6xl mb-4">
              {percentage >= 70 ? '🎉' : percentage >= 40 ? '💪' : '📚'}
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{fontFamily: 'Georgia, serif', color: '#2d2d2d'}}>
              Session Complete!
            </h1>
            <p className="text-lg mb-6" style={{color: '#6b6b6b'}}>
              Topic: <strong>{topic}</strong>
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl p-4" style={{backgroundColor: '#d4edda'}}>
                <div className="text-2xl font-bold" style={{color: '#2d6a4f'}}>{score.correct}</div>
                <div className="text-xs" style={{color: '#2d6a4f'}}>Correct</div>
              </div>
              <div className="rounded-2xl p-4" style={{backgroundColor: '#f8d7da'}}>
                <div className="text-2xl font-bold" style={{color: '#721c24'}}>{score.total - score.correct}</div>
                <div className="text-xs" style={{color: '#721c24'}}>Wrong</div>
              </div>
              <div className="rounded-2xl p-4" style={{backgroundColor: '#f5e6a3'}}>
                <div className="text-2xl font-bold" style={{color: '#8a7a3a'}}>{percentage}%</div>
                <div className="text-xs" style={{color: '#8a7a3a'}}>Score</div>
              </div>
            </div>

            <p className="text-sm mb-8" style={{color: '#6b6b6b'}}>
              {percentage >= 70 ? 'Amazing work! You really know your stuff! 🌟' :
               percentage >= 40 ? 'Good effort! Keep practicing and you\'ll ace it! 💪' :
               'Keep studying! Every expert was once a beginner! 📚'}
            </p>

            <div className="flex gap-3 justify-center">
              <Link href="/" className="px-6 py-3 rounded-full text-sm font-medium" style={{backgroundColor: '#9b8ec4', color: 'white'}}>
                Study Another Topic
              </Link>
              <Link href="/history" className="px-6 py-3 rounded-full text-sm font-medium border" style={{borderColor: '#9b8ec4', color: '#9b8ec4'}}>
                View History
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col" style={{backgroundColor: '#faf7f2'}}>

      {/* Navbar */}
      <nav className="px-8 py-4 flex justify-between items-center border-b" style={{borderColor: '#e8e0d5', backgroundColor: 'white'}}>
        <Link href="/" className="text-xl font-bold" style={{color: '#2d2d2d', fontFamily: 'Georgia, serif'}}>
          ← study buddy 📚
        </Link>
        <div className="flex gap-3 items-center">
          <div className="px-4 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#f5e6a3', color: '#8a7a3a'}}>
            📖 {topic}
          </div>
          <div className="px-4 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#d4edda', color: '#2d6a4f'}}>
            ✅ {score.correct}/{score.total}
          </div>
          <button
            onClick={endSession}
            className="px-4 py-1 rounded-full text-sm font-medium transition"
            style={{backgroundColor: '#e8a5a5', color: 'white'}}
          >
            End Session
          </button>
        </div>
      </nav>

      {/* Messages */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-8 flex flex-col gap-4 overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className="max-w-lg px-5 py-3 text-sm leading-relaxed"
              style={msg.role === 'user'
                ? {backgroundColor: '#9b8ec4', color: 'white', borderRadius: '18px 18px 4px 18px'}
                : {backgroundColor: 'white', border: '1px solid #e8e0d5', borderRadius: '18px 18px 18px 4px', color: '#2d2d2d'}
              }>
              <ReactMarkdown
                components={{
                  p: ({children}) => <p className="mb-2">{children}</p>,
                }}
              >
                {msg.content.replace(/([A-D]\))/g, '\n\n$1')}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="px-5 py-3 rounded-2xl text-sm border" style={{backgroundColor: 'white', borderColor: '#e8e0d5', color: '#9b8ec4'}}>
              thinking... 💭
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t px-6 py-4" style={{borderColor: '#e8e0d5', backgroundColor: 'white'}}>
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your answer here... 🌸"
            className="flex-1 px-5 py-3 rounded-full text-sm outline-none border"
            style={{borderColor: '#e8e0d5', backgroundColor: '#faf7f2', color: '#2d2d2d'}}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-6 py-3 rounded-full text-sm font-medium transition"
            style={{backgroundColor: loading ? '#c4b8e8' : '#9b8ec4', color: 'white'}}
          >
            Send →
          </button>
        </div>
      </div>

    </main>
  )
}