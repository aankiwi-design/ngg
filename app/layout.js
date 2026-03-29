import './globals.css'

export const metadata = {
  title: 'whisper · anonymous messaging',
  description: 'speak freely. anonymous messages. no pressure.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}