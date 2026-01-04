import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { FaStar } from 'react-icons/fa'
import ParallaxSection from '@/components/effects/ParallaxSection'

interface Testimonial {
  _id: string
  name: string
  company: string
  review: string
  rating: number
  image?: string
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await axios.get(`${API_URL}/api/testimonials`)
        setTestimonials(response.data)
      } catch (error) {
        console.log('Error fetching testimonials')
      }
    }

    fetchTestimonials()
  }, [])

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={i < rating ? 'text-primary' : 'text-gray-600'}
      />
    ))
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-darkBg select-none">
      <ParallaxSection offset={50}>
        <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto"></div>
        </motion.div>

        {testimonials.length > 0 ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial._id}>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="glass-card p-5 sm:p-8 rounded-xl h-full"
                >
                  <div className="flex gap-1 mb-4">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.review}"</p>
                  <div className="border-t border-gray-700 pt-4 flex items-center gap-4">
                    {testimonial.image && (
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <p className="text-primary text-sm">{testimonial.company}</p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="text-center text-gray-400">
            <p>Client testimonials will appear here soon!</p>
          </div>
        )}
      </div>
      </ParallaxSection>
    </section>
  )
}
