import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FaPaintBrush, FaCode, FaBullhorn, FaShare } from 'react-icons/fa'
import Scene3D from '@/components/3d/Scene3D'
import HexagonalGrid from '@/components/3d/HexagonalGrid'
import TechNode from '@/components/3d/TechNode'
import ParallaxSection from '@/components/effects/ParallaxSection'

interface Service {
  _id: string
  title: string
  description: string
  icon?: string
}

const defaultServices = [
  {
    title: 'Graphics & Branding',
    description: 'Professional logos, brand identity kits, and marketing materials that connect emotionally and culturally with audiences.',
    icon: 'paint',
  },
  {
    title: 'Social Media Handling',
    description: 'Strategic social media management, content creation, and community engagement to build your brand presence.',
    icon: 'share',
  },
  {
    title: 'Tech Services',
    description: 'Custom web development, mobile apps, and enterprise software solutions built with cutting-edge technologies.',
    icon: 'code',
  },
  {
    title: 'Digital Marketing Solutions',
    description: 'SEO, PPC, email marketing, and comprehensive digital strategies to drive growth and ROI.',
    icon: 'bullhorn',
  },
]

const iconMap: any = {
  paint: FaPaintBrush,
  share: FaShare,
  code: FaCode,
  bullhorn: FaBullhorn,
}

export default function ServicesSection() {
  const [services, setServices] = useState<any[]>(defaultServices)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await axios.get(`${API_URL}/api/services`)
        if (response.data.length > 0) {
          setServices(response.data)
        }
      } catch (error) {
        console.log('Using default services')
      }
    }

    fetchServices()
  }, [])

  return (
    <section id="services" className="relative py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-secondary/20 to-darkBg overflow-hidden select-none">
      {/* 3D Interactive Elements */}
      <div className="absolute inset-0 opacity-30 pointer-events-none hidden lg:block select-none">
        <div className="absolute top-1/4 right-20 w-96 h-96">
          <Scene3D>
            <HexagonalGrid position={[0, 0, 0]} color="#86e751" scale={2.8} />
          </Scene3D>
        </div>
        <div className="absolute bottom-1/4 left-20 w-80 h-80">
          <Scene3D>
            <TechNode position={[0, 0, 0]} color="#7bc644" scale={1.5} />
          </Scene3D>
        </div>
      </div>

      <ParallaxSection offset={80}>
        <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || FaCode
            return (
              <motion.div
                key={service._id || index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="gradient-border cursor-pointer"
              >
                <div className="gradient-border-inner h-full">
                  <div className="mb-4 inline-block p-3 sm:p-4 bg-primary/10 rounded-lg">
                    <IconComponent className="text-3xl sm:text-4xl text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{service.title}</h3>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      </ParallaxSection>
    </section>
  )
}
