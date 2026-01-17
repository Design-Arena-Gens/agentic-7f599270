'use client'

import { useState } from 'react'

export default function Home() {
  const [emailContent, setEmailContent] = useState('')
  const [sender, setSender] = useState('')
  const [tone, setTone] = useState('professional')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const generateResponse = async () => {
    if (!emailContent.trim()) {
      alert('Please paste the email content')
      return
    }

    setLoading(true)
    setResponse('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          emailContent,
          sender,
          tone,
        }),
      })

      const data = await res.json()

      if (data.error) {
        alert(data.error)
        return
      }

      setResponse(data.response)
    } catch (error) {
      alert('Failed to generate response. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(response)
    alert('Response copied to clipboard!')
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-3">
          📧 Gmail Auto Responder
        </h1>
        <p className="text-white/80 text-center mb-8">
          AI-powered email response generator
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Email to Answer
            </h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sender Name (optional)
              </label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="e.g., John Doe"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Content *
              </label>
              <textarea
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                placeholder="Paste the email you received here..."
                rows={10}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Response Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="brief">Brief</option>
              </select>
            </div>

            <button
              onClick={generateResponse}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '✨ Generating...' : '🚀 Generate Response'}
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              AI Generated Response
            </h2>

            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
            ) : response ? (
              <>
                <div className="bg-gray-50 rounded-lg p-4 mb-4 h-80 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-gray-800 font-sans">
                    {response}
                  </pre>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="w-full bg-green-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-700 transition-all"
                >
                  📋 Copy to Clipboard
                </button>
              </>
            ) : (
              <div className="flex items-center justify-center h-80 text-gray-400">
                <div className="text-center">
                  <p className="text-6xl mb-4">✉️</p>
                  <p className="text-lg">Your AI response will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
          <h3 className="font-semibold mb-2">How to use:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Copy an email from your Gmail inbox</li>
            <li>Paste it into the "Email Content" field</li>
            <li>Optionally add the sender's name and choose a tone</li>
            <li>Click "Generate Response" to get an AI-crafted reply</li>
            <li>Copy the response and paste it into Gmail</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
