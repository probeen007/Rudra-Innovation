import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FaStar } from 'react-icons/fa'

interface Testimonial {
  _id?: string
  name: string
  company: string
  review: string
  rating: number
  image: string
}

export default function TestimonialsManager() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [formData, setFormData] = useState<Testimonial>({
    name: '',
    company: '',
    review: '',
    rating: 5,
    image: '',
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(`${API_URL}/api/testimonials`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setTestimonials(response.data)
    } catch (error) {
      toast.error('Failed to fetch testimonials')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/testimonials/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Testimonial updated successfully')
      } else {
        await axios.post(`${API_URL}/api/testimonials`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Testimonial created successfully')
      }
      setFormData({ name: '', company: '', review: '', rating: 5, image: '' })
      setEditingId(null)
      fetchTestimonials()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return

    const token = localStorage.getItem('adminToken')
    try {
      await axios.delete(`${API_URL}/api/testimonials/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Testimonial deleted successfully')
      fetchTestimonials()
    } catch (error) {
      toast.error('Failed to delete testimonial')
    }
  }

  const handleEdit = (testimonial: Testimonial) => {
    setFormData(testimonial)
    setEditingId(testimonial._id!)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Manage Testimonials</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Testimonial' : 'Add New Testimonial'}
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
              <label className="block text-sm font-medium mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Review</label>
              <textarea
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`text-2xl cursor-pointer ${
                      star <= formData.rating ? 'text-primary' : 'text-gray-600'
                    }`}
                    onClick={() => setFormData({ ...formData, rating: star })}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://example.com/person.jpg"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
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
                    setFormData({ name: '', company: '', review: '', rating: 5, image: '' })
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
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          <h3 className="text-xl font-semibold">Existing Testimonials</h3>
          {testimonials.map((testimonial) => (
            <div key={testimonial._id} className="glass-card p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-1">{testimonial.name}</h4>
              <p className="text-primary text-sm mb-2">{testimonial.company}</p>
              <p className="text-gray-400 text-sm mb-3 italic">"{testimonial.review}"</p>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < testimonial.rating ? 'text-primary' : 'text-gray-600'}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(testimonial)}
                  className="px-4 py-1 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(testimonial._id!)}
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
