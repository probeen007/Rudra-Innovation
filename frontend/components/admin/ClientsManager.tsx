import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

interface Client {
  _id?: string
  name: string
  logo: string
  industry: string
}

export default function ClientsManager() {
  const [clients, setClients] = useState<Client[]>([])
  const [formData, setFormData] = useState<Client>({
    name: '',
    logo: '',
    industry: '',
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(`${API_URL}/api/clients`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setClients(response.data)
    } catch (error) {
      toast.error('Failed to fetch clients')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/clients/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Client updated successfully')
      } else {
        await axios.post(`${API_URL}/api/clients`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Client created successfully')
      }
      setFormData({ name: '', logo: '', industry: '' })
      setEditingId(null)
      fetchClients()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client?')) return

    const token = localStorage.getItem('adminToken')
    try {
      await axios.delete(`${API_URL}/api/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Client deleted successfully')
      fetchClients()
    } catch (error) {
      toast.error('Failed to delete client')
    }
  }

  const handleEdit = (client: Client) => {
    setFormData(client)
    setEditingId(client._id!)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Manage Clients</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Client' : 'Add New Client'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Logo URL</label>
              <input
                type="url"
                value={formData.logo}
                onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Industry</label>
              <input
                type="text"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 py-2 bg-primary text-darkBg font-semibold rounded-lg hover:bg-accent transition-colors"
              >
                {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ name: '', logo: '', industry: '' })
                    setEditingId(null)
                  }}
                  className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Existing Clients</h3>
          {clients.map((client) => (
            <div key={client._id} className="glass-card p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">{client.name}</h4>
              <p className="text-primary text-sm mb-4">{client.industry}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(client)}
                  className="px-4 py-1 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(client._id!)}
                  className="px-4 py-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
