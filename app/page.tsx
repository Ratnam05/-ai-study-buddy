'use client'
import Link from 'next/link'

export default function Home() {
  const topics = [
    { name: "Data Structures", emoji: "🌳", color: "bg-purple-100 border-purple-300" },
    { name: "Algorithms", emoji: "⚡", color: "bg-yellow-100 border-yellow-300" },
    { name: "React", emoji: "⚛️", color: "bg-blue-100 border-blue-300" },
    { name: "System Design", emoji: "🏗️", color: "bg-pink-100 border-pink-300" },
    { name: "JavaScript", emoji: "🟨", color: "bg-yellow-100 border-yellow-300" },
    { name: "Node.js", emoji: "🟢", color: "bg-green-100 border-green-300" },
    { name: "Other", emoji: "✏️", color: "bg-orange-100 border-orange-300" },
  ]

  return (
    <main className="min-h-screen" style={{backgroundColor: '#faf7f2'}}>

      {/* Navbar */}
      <nav className="px-8 py-5 flex justify-between items-center border-b" style={{borderColor: '#e8e0d5'}}>
        <span className="text-2xl font-bold" style={{color: '#2d2d2d', fontFamily: 'Georgia, serif'}}>
          study buddy 📚
        </span>
        <div className="flex gap-3">
  <Link href="/history" className="px-4 py-2 rounded-full text-sm font-medium transition" style={{border: '1px solid #9b8ec4', color: '#9b8ec4'}}>
    History
  </Link>
  <Link href="/chat" className="px-4 py-2 rounded-full text-sm font-medium transition" style={{backgroundColor: '#9b8ec4', color: 'white'}}>
    Start Studying
  </Link>
</div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-8 py-20 text-center">
        <div className="inline-block px-4 py-1 rounded-full text-sm mb-6" style={{backgroundColor: '#f5e6a3', color: '#8a7a3a'}}>
          ✨ your personal AI study companion
        </div>
        <h1 className="text-5xl font-bold mb-6 leading-tight" style={{fontFamily: 'Georgia, serif', color: '#2d2d2d'}}>
          Learn better with a<br />
          <span style={{color: '#9b8ec4'}}>friend who quizzes you</span>
        </h1>
        <p className="text-lg mb-10" style={{color: '#6b6b6b'}}>
          Pick a topic, get quizzed by AI, and track where you need more practice.
          No pressure, just learning. 🌸
        </p>
        <Link href="/chat" className="inline-block px-8 py-4 rounded-full text-lg font-medium transition" style={{backgroundColor: '#9b8ec4', color: 'white'}}>
          Start a session →
        </Link>
      </section>

      {/* Topics */}
      <section className="max-w-4xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-8 text-center" style={{fontFamily: 'Georgia, serif', color: '#2d2d2d'}}>
          What do you want to study today?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {topics.map((topic) => (
            topic.name === "Other" ? (
              <div key="other" className="bg-orange-100 border-2 border-orange-300 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform"
                onClick={() => {
                  const custom = prompt("What topic do you want to study?")
                  if (custom) window.location.href = `/chat?topic=${custom}`
                }}>
                <div className="text-4xl mb-3">✏️</div>
                <div className="font-medium" style={{color: '#2d2d2d'}}>Other</div>
              </div>
            ) : (
              <Link href={`/chat?topic=${topic.name}`} key={topic.name}>
                <div className={`${topic.color} border-2 rounded-2xl p-6 text-center cursor-pointer hover:scale-105 transition-transform`}>
                  <div className="text-4xl mb-3">{topic.emoji}</div>
                  <div className="font-medium" style={{color: '#2d2d2d'}}>{topic.name}</div>
                </div>
              </Link>
            )
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-sm" style={{color: '#9b9b9b'}}>
        made with 💜 for curious minds
      </footer>

    </main>
  )
}