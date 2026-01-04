import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

interface Message {
  _id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}

export default function ContactMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(`${API_URL}/api/contact`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMessages(response.data)
    } catch (error) {
      toast.error('Failed to fetch messages')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    const token = localStorage.getItem('adminToken')
    try {
      await axios.delete(`${API_URL}/api/contact/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Message deleted successfully')
      fetchMessages()
      setSelectedMessage(null)
    } catch (error) {
      toast.error('Failed to delete message')
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Contact Messages</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="md:col-span-1 space-y-3 max-h-[600px] overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg._id}
              onClick={() => setSelectedMessage(msg)}
              className={`glass-card p-4 rounded-lg cursor-pointer transition-all ${
                selectedMessage?._id === msg._id ? 'border-2 border-primary' : ''
              }`}
            >
              <h4 className="font-bold mb-1">{msg.name}</h4>
              <p className="text-sm text-primary mb-2">{msg.subject}</p>
              <p className="text-xs text-gray-400">
                {new Date(msg.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-gray-400 text-center py-8">No messages yet</p>
          )}
        </div>

        {/* Message Details */}
        <div className="md:col-span-2">
          {selectedMessage ? (
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">{selectedMessage.subject}</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-700">
                <div>
                  <p className="text-sm text-gray-400">From</p>
                  <p className="font-semibold">{selectedMessage.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="font-semibold text-primary">{selectedMessage.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Date</p>
                  <p className="font-semibold">
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-2">Message</p>
                <p className="text-lg leading-relaxed">{selectedMessage.message}</p>
              </div>

              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                  className="px-6 py-2 bg-primary text-darkBg font-semibold rounded-lg hover:bg-accent transition-colors"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => handleDelete(selectedMessage._id)}
                  className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 rounded-xl h-full flex items-center justify-center">
              <p className="text-gray-400">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
