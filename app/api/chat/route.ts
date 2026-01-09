import { NextRequest, NextResponse } from 'next/server'

const responses = [
  "That's an interesting question! Let me help you with that.",
  "I understand what you're asking. Here's my perspective:",
  "Great question! Based on what you've shared:",
  "I'd be happy to assist you with that.",
  "That's a thoughtful inquiry. Here's what I think:",
  "Let me provide some insight on that topic.",
  "I appreciate you asking. Here's my take:",
  "That's worth exploring. Consider this:",
]

const followUps = [
  "What else would you like to know?",
  "Is there anything else I can help you with?",
  "Feel free to ask if you have more questions!",
  "Let me know if you need clarification on anything.",
  "I'm here if you need more information!",
]

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000))

    const intro = responses[Math.floor(Math.random() * responses.length)]
    const followUp = followUps[Math.floor(Math.random() * followUps.length)]

    let response = `${intro} `

    // Generate contextual responses based on keywords
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response += "Hello! It's great to chat with you. I'm here to help with any questions or tasks you might have."
    } else if (lowerMessage.includes('how are you')) {
      response += "I'm functioning well, thank you for asking! I'm ready to assist you with whatever you need."
    } else if (lowerMessage.includes('help')) {
      response += "I'm here to help! You can ask me questions, request information, or just have a conversation. What would you like to know?"
    } else if (lowerMessage.includes('thank')) {
      response += "You're very welcome! I'm happy to help anytime."
    } else if (lowerMessage.includes('weather')) {
      response += "I don't have access to real-time weather data, but I'd recommend checking a weather website or app for the most current information."
    } else if (lowerMessage.includes('time')) {
      response += `The current time is ${new Date().toLocaleTimeString()}. Keep in mind this is based on your local timezone.`
    } else if (lowerMessage.includes('joke')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? Because he was outstanding in his field!",
        "What do you call a bear with no teeth? A gummy bear!",
      ]
      response += jokes[Math.floor(Math.random() * jokes.length)]
    } else {
      response += `I've noted your message about "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}". While I'm a demonstration AI with limited capabilities, I'm designed to provide helpful and engaging responses.`
    }

    response += ` ${followUp}`

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error processing message:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}
