import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import AdminNav from '@/components/admin/AdminNav'
import ServicesManager from '@/components/admin/ServicesManager'
import ProjectsManager from '@/components/admin/ProjectsManager'
import ClientsManager from '@/components/admin/ClientsManager'
import TestimonialsManager from '@/components/admin/TestimonialsManager'
import ContactMessages from '@/components/admin/ContactMessages'
import type { GetServerSideProps } from 'next'

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} }
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('services')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      router.push('/admin')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    router.push('/admin')
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - Rudra Innovation</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-darkBg text-white">
        <AdminNav activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'clients' && <ClientsManager />}
          {activeTab === 'testimonials' && <TestimonialsManager />}
          {activeTab === 'messages' && <ContactMessages />}
        </main>
      </div>
    </>
  )
}
