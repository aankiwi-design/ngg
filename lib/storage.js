import fs from 'fs'
import path from 'path'

const dataFilePath = path.join(process.cwd(), 'data.json')

export function getMessages() {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return []
    }
    const data = fs.readFileSync(dataFilePath, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading messages:', error)
    return []
  }
}

export function saveMessage(message) {
  try {
    const messages = getMessages()
    const newMessage = {
      id: Date.now().toString(),
      ...message,
      timestamp: message.timestamp || new Date().toISOString()
    }
    messages.unshift(newMessage)
    const limitedMessages = messages.slice(0, 500)
    fs.writeFileSync(dataFilePath, JSON.stringify(limitedMessages, null, 2))
    return { success: true }
  } catch (error) {
    console.error('Error saving message:', error)
    return { success: false, error: error.message }
  }
}