'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Input from '@/components/Input'
import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'

export default function AdminLoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(formData.email, formData.password)
      // After successful login, check if user is admin
      const response = await fetch('/api/auth/me')
      const data = await response.json()
      
      if (data.user?.isAdmin) {
        router.push('/admin/dashboard')
      } else {
        setError('Invalid admin credentials')
      }
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-sm mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-text-main">Admin Access</h1>
          <p className="text-text-subtle">Enter your administrator credentials</p>
        </div>

        <div className="bg-surface p-8 rounded-lg border-2 border-primary">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Admin Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@restaurant.com"
              required
            />

            <Input
              label="Admin Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />

            {error && (
              <div className="bg-error bg-opacity-20 border border-error text-error p-3 rounded">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Authenticating...' : 'Access Admin Panel'}
            </Button>
          </form>

          <div className="text-center text-text-subtle text-sm mt-4">
            <a href="/" className="hover:text-text-main">
              ← Back to main site
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
