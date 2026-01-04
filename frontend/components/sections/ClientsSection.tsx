import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import Image from 'next/image'
import ParallaxSection from '@/components/effects/ParallaxSection'

interface Client {
  _id: string
  name: string
  logo: string
  industry: string
}

export default function ClientsSection() {
  const [clients, setClients] = useState<Client[]>([])

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await axios.get(`${API_URL}/api/clients`)
        setClients(response.data)
      } catch (error) {
        console.log('Error fetching clients')
      }
    }

    fetchClients()
  }, [])

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-darkBg to-secondary/20 select-none">
      <ParallaxSection offset={60}>
        <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Clients & Partners</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base sm:text-lg text-gray-300 px-4">
            Trusted by leading businesses across industries
          </p>
        </motion.div>

        {clients.length > 0 ? (
          <div className="relative overflow-hidden">
            <div className={`flex gap-6 sm:gap-12 items-center ${clients.length > 4 ? 'animate-scroll' : 'justify-center flex-wrap'}`}>
              {(clients.length > 4 ? [...clients, ...clients] : clients).map((client, index) => (
                <motion.div
                  key={`${client._id}-${index}`}
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0 glass-card p-4 sm:p-6 rounded-xl min-w-[160px] sm:min-w-[200px]"
                >
                  <div className="relative h-16 sm:h-20 mb-3 sm:mb-4">
                    {client.logo && (
                      <Image
                        src={client.logo}
                        alt={client.name}
                        fill
                        className="object-contain"
                      />
                    )}
                  </div>
                  <h3 className="text-center text-sm sm:text-base font-semibold">{client.name}</h3>
                  <p className="text-center text-xs sm:text-sm text-gray-400">{client.industry}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-400">
            <p>Our amazing clients will be displayed here soon!</p>
          </div>
        )}
      </div>
      </ParallaxSection>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
