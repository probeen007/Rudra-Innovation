import { motion } from 'framer-motion'
import { FaLightbulb, FaPalette, FaRocket, FaLeaf, FaGlobe } from 'react-icons/fa'
import Scene3D from '@/components/3d/Scene3D'
import GeometricFrame from '@/components/3d/GeometricFrame'
import WireframePolyhedron from '@/components/3d/WireframePolyhedron'
import ParallaxSection from '@/components/effects/ParallaxSection'

const visionItems = [
  { icon: FaLightbulb, title: 'Innovation First', color: '#86e751' },
  { icon: FaPalette, title: 'Creative Impact', color: '#7bc644' },
  { icon: FaRocket, title: 'Digital Growth Partner', color: '#86e751' },
  { icon: FaLeaf, title: 'Sustainable Success', color: '#7bc644' },
  { icon: FaGlobe, title: 'Global Reach, Local Touch', color: '#86e751' },
]

const missionItems = [
  'Client Success First',
  'Creative Excellence',
  'Digital Empowerment',
  'Continuous Innovation',
  'Trust & Reliability',
]

export default function VisionMissionSection() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 bg-darkBg overflow-hidden select-none">
      {/* 3D Tech Background */}
      <div className="absolute inset-0 opacity-25 pointer-events-none hidden md:block select-none">
        <div className="absolute top-20 right-10 w-80 h-80">
          <Scene3D>
            <GeometricFrame position={[0, 0, 0]} color="#86e751" scale={1.5} />
          </Scene3D>
        </div>
        <div className="absolute bottom-20 left-10 w-72 h-72">
          <Scene3D>
            <WireframePolyhedron position={[0, 0, 0]} color="#7bc644" scale={1.8} />
          </Scene3D>
        </div>
      </div>

      <ParallaxSection offset={90}>
        <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Vision & Mission</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
          {/* Vision */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-primary">Vision</h3>
            <div className="grid gap-3 sm:gap-4">
              {visionItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card p-4 sm:p-6 rounded-xl flex items-center gap-3 sm:gap-4 cursor-pointer"
                >
                  <div
                    className="p-3 sm:p-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="text-xl sm:text-2xl" style={{ color: item.color }} />
                  </div>
                  <p className="text-base sm:text-lg font-medium">{item.title}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mission */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-accent">Mission</h3>
            <div className="glass-card p-8 rounded-xl">
              <ul className="space-y-4">
                {missionItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-lg"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      </ParallaxSection>
    </section>
  )
}
