import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Scene3D from '@/components/3d/Scene3D'
import TechNode from '@/components/3d/TechNode'
import WireframePolyhedron from '@/components/3d/WireframePolyhedron'
import ParallaxSection from '@/components/effects/ParallaxSection'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        '.about-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
          },
        }
      )
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-darkBg to-secondary/20 overflow-hidden select-none"
    >
      {/* 3D Background Elements */}
      <div className="absolute inset-0 opacity-30 pointer-events-none hidden md:block select-none">
        <div className="absolute top-20 left-10 w-80 h-80">
          <Scene3D>
            <TechNode position={[0, 0, 0]} color="#86e751" scale={1.4} />
          </Scene3D>
        </div>
        <div className="absolute bottom-20 right-10 w-72 h-72">
          <Scene3D>
            <WireframePolyhedron position={[0, 0, 0]} color="#7bc644" scale={1.6} />
          </Scene3D>
        </div>
      </div>

      <ParallaxSection offset={100}>
        <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 about-content">
            About <span className="text-primary">Rudra Innovation</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto mb-6 sm:mb-8 about-content"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="about-content">
            <div className="glass-card p-8 rounded-xl">
              <p className="text-lg leading-relaxed mb-6">
                Rudra Innovation & Media Tech Ventures Pvt. Ltd. is a full-service IT
                solutions company dedicated to helping businesses grow in the digital era.
                We specialize in delivering integrated technology and marketing solutions
                tailored to meet modern business needs.
              </p>
              <p className="text-lg leading-relaxed">
                We combine creativity, technology, and strategy to build scalable,
                result-driven digital solutions that help brands stand out in today's
                competitive landscape.
              </p>
            </div>
          </div>

          <div className="about-content">
            <div className="grid grid-cols-2 gap-4">
              <div className="gradient-border">
                <div className="gradient-border-inner text-center">
                  <h3 className="text-3xl font-bold text-primary mb-2">100+</h3>
                  <p className="text-sm">Projects Delivered</p>
                </div>
              </div>
              <div className="gradient-border">
                <div className="gradient-border-inner text-center">
                  <h3 className="text-3xl font-bold text-primary mb-2">50+</h3>
                  <p className="text-sm">Happy Clients</p>
                </div>
              </div>
              <div className="gradient-border">
                <div className="gradient-border-inner text-center">
                  <h3 className="text-3xl font-bold text-primary mb-2">5+</h3>
                  <p className="text-sm">Years Experience</p>
                </div>
              </div>
              <div className="gradient-border">
                <div className="gradient-border-inner text-center">
                  <h3 className="text-3xl font-bold text-primary mb-2">24/7</h3>
                  <p className="text-sm">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </ParallaxSection>
    </section>
  )
}
