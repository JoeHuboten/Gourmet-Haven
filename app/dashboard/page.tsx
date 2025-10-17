'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/Button'
import Modal from '@/components/Modal'

interface Reservation {
  id: string
  date: string
  time: string
  partySize: number
  status: string
  notes?: string
  guestName: string
  guestEmail: string
  guestPhone: string
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    } else if (user) {
      fetchReservations()
    }
  }, [user, authLoading, router])

  const fetchReservations = async () => {
    try {
      const response = await fetch('/api/reservations')
      if (response.ok) {
        const data = await response.json()
        setReservations(data.reservations)
      }
    } catch (error) {
      console.error('Error fetching reservations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelClick = (reservation: Reservation) => {
    setSelectedReservation(reservation)
    setShowCancelModal(true)
  }

  const handleCancelConfirm = async () => {
    if (!selectedReservation) return

    setCancellingId(selectedReservation.id)
    try {
      const response = await fetch(`/api/reservations/${selectedReservation.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        // Refresh reservations
        await fetchReservations()
      }
    } catch (error) {
      console.error('Error cancelling reservation:', error)
    } finally {
      setCancellingId(null)
      setShowCancelModal(false)
      setSelectedReservation(null)
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'text-success'
      case 'PENDING':
        return 'text-primary'
      case 'CANCELLED':
        return 'text-error'
      case 'COMPLETED':
        return 'text-text-subtle'
      default:
        return 'text-text-main'
    }
  }

  const isPastReservation = (dateStr: string, time: string) => {
    const reservationDate = new Date(dateStr)
    const [hours, minutes] = time.split(':').map(Number)
    reservationDate.setHours(hours, minutes)
    return reservationDate < new Date()
  }

  const upcomingReservations = reservations.filter(
    (r) => !isPastReservation(r.date, r.time) && r.status !== 'CANCELLED'
  )

  const pastReservations = reservations.filter(
    (r) => isPastReservation(r.date, r.time) || r.status === 'CANCELLED'
  )

  if (authLoading || loading) {
    return (
      <div className="bg-background text-text-main min-h-screen flex items-center justify-center">
        <p className="text-text-subtle">Loading...</p>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
          <p className="text-text-subtle">Manage your reservations</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Button onClick={() => router.push('/reserve')}>
            Make New Reservation
          </Button>
        </div>

        {/* Upcoming Reservations */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-primary">
            Upcoming Reservations
          </h2>

          {upcomingReservations.length === 0 ? (
            <div className="bg-surface p-8 rounded-lg text-center">
              <p className="text-text-subtle mb-4">
                You don't have any upcoming reservations
              </p>
              <Button onClick={() => router.push('/reserve')}>
                Book a Table
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {upcomingReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="bg-surface p-6 rounded-lg hover:bg-opacity-80 transition-all duration-200"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-text-main">
                          {formatDate(reservation.date)}
                        </h3>
                        <span
                          className={`text-sm font-semibold ${getStatusColor(
                            reservation.status
                          )}`}
                        >
                          {reservation.status}
                        </span>
                      </div>
                      <p className="text-text-subtle mb-1">
                        Time: <span className="text-text-main">{reservation.time}</span>
                      </p>
                      <p className="text-text-subtle mb-1">
                        Party Size:{' '}
                        <span className="text-text-main">
                          {reservation.partySize}{' '}
                          {reservation.partySize === 1 ? 'Person' : 'People'}
                        </span>
                      </p>
                      {reservation.notes && (
                        <p className="text-text-subtle mt-2">
                          Notes: <span className="text-text-main">{reservation.notes}</span>
                        </p>
                      )}
                    </div>

                    <Button
                      variant="secondary"
                      onClick={() => handleCancelClick(reservation)}
                      disabled={cancellingId === reservation.id}
                      className="ml-4"
                    >
                      {cancellingId === reservation.id ? 'Cancelling...' : 'Cancel'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Past Reservations */}
        {pastReservations.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 text-text-subtle">
              Past Reservations
            </h2>

            <div className="grid gap-4">
              {pastReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="bg-surface p-6 rounded-lg opacity-75"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-text-main">
                          {formatDate(reservation.date)}
                        </h3>
                        <span
                          className={`text-sm font-semibold ${getStatusColor(
                            reservation.status
                          )}`}
                        >
                          {reservation.status}
                        </span>
                      </div>
                      <p className="text-text-subtle">
                        {reservation.time} • {reservation.partySize}{' '}
                        {reservation.partySize === 1 ? 'Person' : 'People'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Reservation"
      >
        <div className="space-y-4">
          <p>Are you sure you want to cancel this reservation?</p>
          {selectedReservation && (
            <div className="bg-background p-4 rounded">
              <p className="font-semibold">
                {formatDate(selectedReservation.date)}
              </p>
              <p className="text-text-subtle">
                {selectedReservation.time} • {selectedReservation.partySize} People
              </p>
            </div>
          )}
          <div className="flex gap-4 mt-6">
            <Button
              variant="secondary"
              onClick={() => setShowCancelModal(false)}
              className="flex-1"
            >
              Keep Reservation
            </Button>
            <Button
              onClick={handleCancelConfirm}
              className="flex-1 bg-error hover:bg-error"
              disabled={!!cancellingId}
            >
              {cancellingId ? 'Cancelling...' : 'Yes, Cancel'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
