'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Chat() {
  const [topic, setTopic] = useState('')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const t = params.get('topic') || 'General'
    setTopic(t)
    setMessages([{
      role: 'assistant',
      content: `Hi! 👋 I'm your study buddy for **${t}**. I'll ask you questions and help you learn. Ready to start? Let's go! 🌸`
    }])
  }, [])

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
      setMessages([...newMessages, { role: 'assistant', content: data.reply }])
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: 'Oops! Something went wrong. Try again! 🌸' }])
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen flex flex-col" style={{backgroundColor: '#faf7f2'}}>

      {/* Navbar */}
      <nav className="px-8 py-4 flex justify-between items-center border-b" style={{borderColor: '#e8e0d5'}}>
        <Link href="/" className="text-xl font-bold" style={{color: '#2d2d2d', fontFamily: 'Georgia, serif'}}>
          ← study buddy 📚
        </Link>
        <div className="px-4 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#f5e6a3', color: '#8a7a3a'}}>
          📖 {topic}
        </div>
      </nav>

      {/* Messages */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-8 flex flex-col gap-4 overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-lg px-5 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'text-white'
                : 'border'
            }`} style={msg.role === 'user'
              ? {backgroundColor: '#9b8ec4', borderRadius: '18px 18px 4px 18px'}
              : {backgroundColor: 'white', borderColor: '#e8e0d5', borderRadius: '18px 18px 18px 4px', color: '#2d2d2d'}
            }>
              {msg.content}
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
            style={{backgroundColor: '#9b8ec4', color: 'white'}}
          >
            Send →
          </button>
        </div>
      </div>

    </main>
  )
}