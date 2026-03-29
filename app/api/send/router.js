import { saveMessage } from '@/lib/storage'
import { headers } from 'next/headers'

export async function POST(request) {
  try {
    const body = await request.json()
    const { message, sender_name } = body

    if (!message || message.trim().length < 2) {
      return Response.json(
        { success: false, error: 'Message too short' },
        { status: 400 }
      )
    }

    if (message.trim().length > 1000) {
      return Response.json(
        { success: false, error: 'Message too long' },
        { status: 400 }
      )
    }

    const headersList = headers()
    const ip = headersList.get('x-forwarded-for') || 'unknown'
    const ipHash = require('crypto').createHash('md5').update(ip).digest('hex')

    const result = saveMessage({
      message: message.trim(),
      sender_name: sender_name?.trim()?.substring(0, 50) || null,
      ip_hash: ipHash
    })

    if (result.success) {
      return Response.json({ success: true, message: 'Message sent successfully' })
    } else {
      return Response.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }
  } catch (error) {
    return Response.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}