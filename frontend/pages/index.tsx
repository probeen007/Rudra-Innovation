import Head from 'next/head'
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import VisionMissionSection from '@/components/sections/VisionMissionSection'
import ServicesSection from '@/components/sections/ServicesSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ClientsSection from '@/components/sections/ClientsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Rudra Innovation | IT & Digital Solutions in Nepal</title>
        <meta name="description" content="Full-service IT, branding, and digital marketing company offering cutting-edge technology solutions, creative branding, and digital marketing services in Nepal." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        
        {/* Prevent pull-to-refresh and overscroll */}
        <meta name="theme-color" content="#0f1f1a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Rudra Innovation | IT & Digital Solutions in Nepal" />
        <meta property="og:description" content="Full-service IT, branding, and digital marketing company." />
        <meta property="og:image" content="https://rudrainnovation.com.np/og-image.jpg" />
        <meta property="og:url" content="https://rudrainnovation.com.np" />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rudra Innovation | IT & Digital Solutions in Nepal" />
        <meta name="twitter:description" content="Full-service IT, branding, and digital marketing company." />
        <meta name="twitter:image" content="https://rudrainnovation.com.np/og-image.jpg" />
        
        {/* Additional SEO */}
        <meta name="keywords" content="IT solutions Nepal, web development, digital marketing, branding, social media management, Kathmandu" />
        <meta name="author" content="Rudra Innovation & Media Tech Ventures Pvt. Ltd." />
        <link rel="canonical" href="https://rudrainnovation.com.np" />
      </Head>

      <Navbar />
      <main className="min-h-screen bg-darkBg text-white select-none">
        <div id="home">
          <HeroSection />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <div id="vision">
          <VisionMissionSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="projects">
          <ProjectsSection />
        </div>
        <div id="clients">
          <ClientsSection />
        </div>
        <div id="testimonials">
          <TestimonialsSection />
        </div>
        <div id="contact">
          <ContactSection />
        </div>
        <Footer />
      </main>
    </>
  )
}
