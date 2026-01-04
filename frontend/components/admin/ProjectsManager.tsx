import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

interface Project {
  _id?: string
  title: string
  category: string
  thumbnail: string
  description: string
  techStack: string
  projectUrl: string
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([])
  const [formData, setFormData] = useState<Project>({
    title: '',
    category: '',
    thumbnail: '',
    description: '',
    techStack: '',
    projectUrl: '',
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(`${API_URL}/api/projects`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setProjects(response.data)
    } catch (error) {
      toast.error('Failed to fetch projects')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')

    const projectData = {
      ...formData,
      techStack: formData.techStack.split(',').map(t => t.trim()),
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/projects/${editingId}`, projectData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Project updated successfully')
      } else {
        await axios.post(`${API_URL}/api/projects`, projectData, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Project created successfully')
      }
      setFormData({ title: '', category: '', thumbnail: '', description: '', techStack: '', projectUrl: '' })
      setEditingId(null)
      fetchProjects()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    const token = localStorage.getItem('adminToken')
    try {
      await axios.delete(`${API_URL}/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Project deleted successfully')
      fetchProjects()
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const handleEdit = (project: any) => {
    setFormData({
      ...project,
      techStack: project.techStack.join(', '),
    })
    setEditingId(project._id)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Manage Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Project' : 'Add New Project'}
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
              <label className="block text-sm font-medium mb-2">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Thumbnail URL</label>
              <input
                type="url"
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tech Stack (comma-separated)</label>
              <input
                type="text"
                value={formData.techStack}
                onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                placeholder="React, Node.js, MongoDB"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Project URL (optional)</label>
              <input
                type="url"
                value={formData.projectUrl}
                onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
                placeholder="https://example.com"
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
                    setFormData({ title: '', category: '', thumbnail: '', description: '', techStack: '', projectUrl: '' })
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
          <h3 className="text-xl font-semibold">Existing Projects</h3>
          {projects.map((project) => (
            <div key={project._id} className="glass-card p-4 rounded-lg">
              <h4 className="font-bold text-lg mb-2">{project.title}</h4>
              <p className="text-primary text-sm mb-2">{project.category}</p>
              <p className="text-gray-400 text-sm mb-4">{project.description}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="px-4 py-1 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(project._id!)}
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
