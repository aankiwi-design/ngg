'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [status, setStatus] = useState({ show: false, text: '', type: '' })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!message.trim()) {
      setStatus({ show: true, text: 'please write a message', type: 'error' })
      setTimeout(() => setStatus({ show: false, text: '', type: '' }), 3000)
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.trim(),
          sender_name: senderName.trim() || null
        })
      })

      const data = await response.json()

      if (data.success) {
        setStatus({ show: true, text: 'message sent · thank you for being honest', type: 'success' })
        setMessage('')
        setSenderName('')
      } else {
        setStatus({ show: true, text: data.error || 'something went wrong', type: 'error' })
      }
    } catch (error) {
      setStatus({ show: true, text: 'network error · please try again', type: 'error' })
    } finally {
      setIsLoading(false)
      setTimeout(() => setStatus({ show: false, text: '', type: '' }), 3000)
    }
  }

  return (
    <>
      <header className="border-b border-white/5 sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#22c55e] opacity-90"></div>
            <span className="text-white font-semibold text-lg tracking-tight">whisper</span>
          </div>
          <Link href="/dashboard" className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium">
            dashboard →
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12 md:py-20">
        <div className="w-full max-w-2xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">speak freely.</h1>
            <p className="text-white/40 text-base md:text-lg max-w-md mx-auto">anonymous messages. no pressure. just truth.</p>
          </div>

          <div className="bg-[#1c1c1c] rounded-2xl p-6 md:p-8 border border-white/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-white/30">your message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  required
                  placeholder="write something honest..."
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#22c55e]/50 transition-all duration-200 resize-none text-base"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-white/30">sender name <span className="text-white/20">(optional)</span></label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  maxLength={50}
                  placeholder="anonymous"
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#22c55e]/50 transition-all duration-200 text-base"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-black font-semibold py-3.5 rounded-xl hover:bg-white/90 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'sending...' : 'send anonymously →'}
              </button>
            </form>

            {status.show && (
              <div className={`mt-4 text-center text-sm ${status.type === 'success' ? 'text-[#22c55e]' : 'text-red-400'}`}>
                {status.text}
              </div>
            )}
          </div>

          <p className="text-center text-white/20 text-xs mt-8">your identity stays protected. always.</p>
        </div>
      </main>
    </>
  )
}