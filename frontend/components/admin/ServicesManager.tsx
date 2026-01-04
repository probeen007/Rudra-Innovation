import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

interface Service {
  _id?: string
  title: string
  description: string
  icon: string
}

export default function ServicesManager() {
  const [services, setServices] = useState<Service[]>([])
  const [formData, setFormData] = useState<Service>({
    title: '',
    description: '',
    icon: 'code',
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(`${API_URL}/api/services`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setServices(response.data)
    } catch (error) {
      toast.error('Failed to fetch services')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/services/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Service updated successfully')
      } else {
        await axios.post(`${API_URL}/api/services`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Service created successfully')
      }
      setFormData({ title: '', description: '', icon: 'code' })
      setEditingId(null)
      fetchServices()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return

    const token = localStorage.getItem('adminToken')
    try {
      await axios.delete(`${API_URL}/api/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Service deleted successfully')
      fetchServices()
    } catch (error) {
      toast.error('Failed to delete service')
    }
  }

  const handleEdit = (service: Service) => {
    setFormData(service)
    setEditingId(service._id!)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Manage Services</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Service' : 'Add New Service'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Icon</label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="code">Code</option>
                <option value="paint">Paint</option>
                <option value="bullhorn">Bullhorn</option>
                <option value="share">Share</option>
              </select>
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
                    setFormData({ title: '', description: '', icon: 'code' })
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
          <h3 className="text-xl font-semibold">Existing Services</h3>
          {services.map((service) => (
            <div key={service._id} className="glass-card p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">{service.title}</h4>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(service)}
                  className="px-4 py-1 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(service._id!)}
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
