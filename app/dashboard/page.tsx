'use client'

import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Header from '@/components/home/Header'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import AdminDashboard from '@/components/admin/AdminDashboard'

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/auth')
    }
  }, [user, router])

  if (!user) {
    return null // Will redirect to auth
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={() => {}} />
      <AdminProtectedRoute>
        <AdminDashboard />
      </AdminProtectedRoute>
    </div>
  )
}
