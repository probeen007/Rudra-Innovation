import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import Image from 'next/image'
import Scene3D from '@/components/3d/Scene3D'
import GeometricFrame from '@/components/3d/GeometricFrame'
import WireframePolyhedron from '@/components/3d/WireframePolyhedron'
import ParallaxSection from '@/components/effects/ParallaxSection'

interface Project {
  _id: string
  title: string
  category: string
  thumbnail: string
  description: string
  techStack: string[]
  projectUrl?: string
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await axios.get(`${API_URL}/api/projects`)
        setProjects(response.data)
      } catch (error) {
        console.log('Error fetching projects')
      }
    }

    fetchProjects()
  }, [])

  const categories = ['All', ...new Set(projects.map(p => p.category))]
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory)

  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 bg-darkBg overflow-hidden select-none">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none hidden md:block select-none">
        <div className="absolute top-10 left-1/4 w-80 h-80">
          <Scene3D>
            <GeometricFrame position={[0, 0, 0]} color="#86e751" scale={1.6} />
          </Scene3D>
        </div>
        <div className="absolute bottom-10 right-1/4 w-72 h-72">
          <Scene3D>
            <WireframePolyhedron position={[0, 0, 0]} color="#7bc644" scale={1.7} />
          </Scene3D>
        </div>
      </div>

      <ParallaxSection offset={70}>
        <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto mb-6 sm:mb-8"></div>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm sm:text-base font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-darkBg'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="glass-card rounded-xl overflow-hidden cursor-pointer"
            >
              <div className="relative h-48 bg-gray-800">
                {project.thumbnail && (
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-6">
                <span className="text-primary text-sm font-medium">{project.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-xl max-w-2xl w-full p-8"
            >
              <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
              <span className="text-primary font-medium">{selectedProject.category}</span>
              <p className="text-gray-300 mt-4 mb-6">{selectedProject.description}</p>
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack?.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {selectedProject.projectUrl && (
                <div className="mb-6">
                  <a
                    href={selectedProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2 bg-accent text-darkBg rounded-lg font-semibold hover:bg-primary transition-colors"
                  >
                    Visit Project →
                  </a>
                </div>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-primary text-darkBg rounded-lg font-semibold hover:bg-accent transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </div>
      </ParallaxSection>
    </section>
  )
}
