import { getMessages } from '@/lib/storage'

export async function GET() {
  const messages = getMessages()
  
  const cleanedMessages = messages.map(msg => ({
    id: msg.id,
    message: msg.message,
    sender_name: msg.sender_name,
    timestamp: msg.timestamp
  }))
  
  return Response.json(cleanedMessages)
}