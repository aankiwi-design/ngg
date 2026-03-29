'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  const loadMessages = async () => {
    try {
      const response = await fetch('/api/messages')
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error('Failed to load messages:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMessages()
    const interval = setInterval(loadMessages, 10000)
    return () => clearInterval(interval)
  }, [])

  const formatDate = (isoString) => {
    if (!isoString) return 'just now'
    const date = new Date(isoString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)
    
    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins} min ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }

  const escapeHtml = (str) => {
    if (!str) return ''
    return str.replace(/[&<>]/g, function(m) {
      if (m === '&') return '&amp;'
      if (m === '<') return '&lt;'
      if (m === '>') return '&gt;'
      return m
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white/30 text-sm">loading messages...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-64 bg-[#000000] border-r border-white/5 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-6 h-6 rounded-full bg-[#22c55e] opacity-90"></div>
            <span className="text-white font-semibold text-lg tracking-tight">whisper</span>
          </div>
          
          <nav className="space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-lg text-white font-medium">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8L12 3L21 8L12 13L3 8Z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 16L12 21L21 16" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12L12 17L21 12" />
              </svg>
              <span className="text-sm">messages</span>
            </div>
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-white/5">
          <Link href="/" className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            back to public
          </Link>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/5 px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">inbox</h1>
              <p className="text-white/30 text-sm mt-1">all anonymous messages</p>
            </div>
            <button onClick={loadMessages} className="bg-[#1c1c1c] hover:bg-[#282828] text-white/70 hover:text-white px-4 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              refresh
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="space-y-3 max-w-4xl">
            {messages.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-white/20 text-sm">no messages yet</div>
                <div className="text-white/10 text-xs mt-2">messages will appear here</div>
              </div>
            ) : (
              [...messages].reverse().map((msg) => (
                <div key={msg.id} className="bg-[#1c1c1c] rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-200 group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {msg.sender_name ? (
                          <span className="text-xs font-medium text-[#22c55e] bg-[#22c55e]/10 px-2 py-0.5 rounded-full">
                            {escapeHtml(msg.sender_name)}
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
                            anonymous
                          </span>
                        )}
                        <span className="text-xs text-white/20">{formatDate(msg.timestamp)}</span>
                      </div>
                      <p className="text-white/80 text-base leading-relaxed">{escapeHtml(msg.message)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}