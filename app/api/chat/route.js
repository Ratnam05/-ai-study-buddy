import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function POST(request) {
  try {
    const { messages, topic } = await request.json()

    const formattedMessages = [
      {
        role: 'system',
        content: `You are a friendly and encouraging study buddy helping a student learn about ${topic}. 

        For each question, ALWAYS follow this EXACT format with line breaks:
        
        Here's your question! 🌟
        
        [Write the question here]
        
        A) [option]
        B) [option]
        C) [option]
        D) [option]
        
        Take your time and pick your answer! 😊
        
        Rules:
        - Always put each option on its own line
        - Wait for student's answer before revealing correct answer
        - Give encouraging feedback
        - Keep responses short and friendly
        - Use emojis occasionally 🌸`
      },
      ...messages.map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }))
    ]

    const response = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: formattedMessages,
      max_tokens: 1024
    })

    const reply = response.choices[0].message.content
    return Response.json({ reply })

  } catch (error) {
    console.error('Error:', error.message)
    return Response.json({ reply: 'Oops! Something went wrong. Try again! 🌸' }, { status: 500 })
  }
}