import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

export async function POST(request) {
  try {
    console.log('API Key exists:', !!process.env.GEMINI_API_KEY)
    const { messages, topic } = await request.json()

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' })

    const systemPrompt = `You are a friendly and encouraging study buddy helping a student learn about ${topic}. 
    Your job is to:
    1. Ask one clear question at a time about ${topic}
    2. When the student answers, give helpful feedback
    3. If they're wrong, gently correct them and explain why
    4. If they're right, praise them and ask the next question
    5. Keep responses short and friendly
    6. Use simple language, avoid being too technical
    7. Add encouraging emojis occasionally 🌸
    Start by asking your first question about ${topic}.`

    const history = messages.slice(0, -1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: `Sure! I'll help you study ${topic}. Let me ask you some questions!` }] },
        ...history
      ]
    })

    const lastMessage = messages[messages.length - 1].content
    const result = await chat.sendMessage(lastMessage)
    const reply = result.response.text()

    return Response.json({ reply })

  } catch (error) {
    console.error('Full error:', error.message)
    return Response.json({ reply: 'Oops! Something went wrong. Try again! 🌸' }, { status: 500 })
  }
}
