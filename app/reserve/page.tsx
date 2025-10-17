'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Input from '@/components/Input'
import Select from '@/components/Select'
import TextArea from '@/components/TextArea'
import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'

export default function ReservePage() {
  const router = useRouter()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    partySize: '2',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    notes: '',
  })
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  // Pre-fill user info if logged in
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        guestName: user.name,
        guestEmail: user.email,
      }))
    }
  }, [user])

  // Fetch available time slots when date changes
  useEffect(() => {
    if (formData.date) {
      fetchAvailableSlots(formData.date)
    }
  }, [formData.date])

  const fetchAvailableSlots = async (date: string) => {
    try {
      const response = await fetch(
        `/api/reservations/available-slots?date=${date}`
      )
      const data = await response.json()
      setAvailableSlots(data.slots || [])
    } catch (error) {
      console.error('Error fetching slots:', error)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validate
    if (!formData.date || !formData.time || !formData.partySize) {
      setError('Please fill in all required fields')
      return
    }

    if (!user && (!formData.guestName || !formData.guestEmail || !formData.guestPhone)) {
      setError('Please provide your contact information')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Reservation failed')
      }

      setSuccess(true)
      
      // Redirect to dashboard if logged in, otherwise show success message
      setTimeout(() => {
        if (user) {
          router.push('/dashboard')
        } else {
          // Reset form
          setFormData({
            date: '',
            time: '',
            partySize: '2',
            guestName: '',
            guestEmail: '',
            guestPhone: '',
            notes: '',
          })
          setSuccess(false)
        }
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'Reservation failed')
    } finally {
      setLoading(false)
    }
  }

  // Get min date (today) and max date (30 days from now)
  const today = new Date().toISOString().split('T')[0]
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 text-text-main">
            Reserve a Table
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-text-subtle">
            Book your dining experience at Gourmet Haven
          </p>
        </div>

        <div className="bg-surface p-8 rounded-lg">
          {success && (
            <div className="bg-success bg-opacity-20 border border-success text-success p-4 rounded mb-6">
              <p className="font-semibold">Reservation Successful!</p>
              <p className="text-sm mt-1">
                {user
                  ? 'Redirecting to your dashboard...'
                  : 'Thank you for your reservation. We look forward to serving you!'}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Date and Time */}
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Date *"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={today}
                max={maxDate}
                required
              />

              <Select
                label="Time *"
                name="time"
                value={formData.time}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select a time' },
                  ...availableSlots.map((slot) => ({
                    value: slot,
                    label: slot,
                  })),
                ]}
                required
              />
            </div>

            {/* Party Size */}
            <Select
              label="Party Size *"
              name="partySize"
              value={formData.partySize}
              onChange={handleChange}
              options={Array.from({ length: 10 }, (_, i) => ({
                value: String(i + 1),
                label: `${i + 1} ${i === 0 ? 'Person' : 'People'}`,
              }))}
              required
            />

            {/* Guest Information */}
            {!user && (
              <>
                <div className="border-t border-text-disabled pt-6">
                  <h3 className="text-lg font-semibold text-text-main mb-4">
                    Contact Information
                  </h3>
                </div>

                <Input
                  label="Full Name *"
                  type="text"
                  name="guestName"
                  value={formData.guestName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Email *"
                    type="email"
                    name="guestEmail"
                    value={formData.guestEmail}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />

                  <Input
                    label="Phone *"
                    type="tel"
                    name="guestPhone"
                    value={formData.guestPhone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>
              </>
            )}

            {/* Special Requests */}
            <TextArea
              label="Special Requests (Optional)"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Dietary restrictions, allergies, special occasions, etc."
            />

            {error && (
              <div className="bg-error bg-opacity-20 border border-error text-error p-3 rounded">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={loading || !formData.date || !formData.time}
              className="w-full text-lg py-3"
            >
              {loading ? 'Processing...' : 'Confirm Reservation'}
            </Button>

            {!user && (
              <p className="text-text-subtle text-sm text-center">
                Have an account?{' '}
                <a href="/login" className="text-primary hover:text-primary-hover">
                  Log in
                </a>{' '}
                to manage your reservations easily
              </p>
            )}
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-surface p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-text-main mb-3">
            Reservation Policy
          </h3>
          <ul className="space-y-2 text-text-subtle text-sm">
            <li>• Reservations can be made up to 30 days in advance</li>
            <li>• Please arrive within 15 minutes of your reservation time</li>
            <li>• For parties larger than 10, please call us directly</li>
            <li>• Cancellations must be made at least 2 hours in advance</li>
            <li>• We reserve tables for 2 hours for parties up to 4 people</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
