'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/Button'
import Select from '@/components/Select'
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
  user?: {
    name: string
    email: string
    phone?: string
  }
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && (!user || !user.isAdmin)) {
      router.push('/admin/login')
    } else if (user?.isAdmin) {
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

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    setUpdatingId(id)
    try {
      const response = await fetch(`/api/reservations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        await fetchReservations()
      }
    } catch (error) {
      console.error('Error updating reservation:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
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

  const filterReservations = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    switch (filter) {
      case 'today':
        return reservations.filter((r) => {
          const resDate = new Date(r.date)
          resDate.setHours(0, 0, 0, 0)
          return resDate.getTime() === today.getTime() && r.status !== 'CANCELLED'
        })
      case 'tomorrow':
        return reservations.filter((r) => {
          const resDate = new Date(r.date)
          resDate.setHours(0, 0, 0, 0)
          return resDate.getTime() === tomorrow.getTime() && r.status !== 'CANCELLED'
        })
      case 'upcoming':
        return reservations.filter((r) => {
          const resDate = new Date(r.date)
          return resDate >= today && r.status !== 'CANCELLED'
        })
      case 'pending':
        return reservations.filter((r) => r.status === 'PENDING')
      case 'confirmed':
        return reservations.filter((r) => r.status === 'CONFIRMED')
      default:
        return reservations
    }
  }

  const filteredReservations = filterReservations()

  if (authLoading || loading) {
    return (
      <div className="bg-background text-text-main min-h-screen flex items-center justify-center">
        <p className="text-text-subtle">Loading...</p>
      </div>
    )
  }

  if (!user?.isAdmin) return null

  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-text-subtle">Manage restaurant reservations</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface p-6 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">
              {reservations.filter((r) => r.status === 'PENDING').length}
            </p>
            <p className="text-text-subtle">Pending</p>
          </div>
          <div className="bg-surface p-6 rounded-lg text-center">
            <p className="text-3xl font-bold text-success">
              {reservations.filter((r) => r.status === 'CONFIRMED').length}
            </p>
            <p className="text-text-subtle">Confirmed</p>
          </div>
          <div className="bg-surface p-6 rounded-lg text-center">
            <p className="text-3xl font-bold text-text-main">
              {
                reservations.filter((r) => {
                  const today = new Date()
                  today.setHours(0, 0, 0, 0)
                  const resDate = new Date(r.date)
                  resDate.setHours(0, 0, 0, 0)
                  return resDate.getTime() === today.getTime() && r.status !== 'CANCELLED'
                }).length
              }
            </p>
            <p className="text-text-subtle">Today</p>
          </div>
          <div className="bg-surface p-6 rounded-lg text-center">
            <p className="text-3xl font-bold text-text-main">
              {reservations.length}
            </p>
            <p className="text-text-subtle">Total</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <Select
            label="Filter Reservations"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Reservations' },
              { value: 'today', label: 'Today' },
              { value: 'tomorrow', label: 'Tomorrow' },
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'pending', label: 'Pending Only' },
              { value: 'confirmed', label: 'Confirmed Only' },
            ]}
          />
        </div>

        {/* Reservations Table */}
        <div className="bg-surface rounded-lg overflow-hidden">
          {filteredReservations.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-text-subtle">No reservations found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background">
                  <tr>
                    <th className="p-4 text-left text-text-main font-semibold">Date</th>
                    <th className="p-4 text-left text-text-main font-semibold">Time</th>
                    <th className="p-4 text-left text-text-main font-semibold">Guest</th>
                    <th className="p-4 text-left text-text-main font-semibold">Party</th>
                    <th className="p-4 text-left text-text-main font-semibold">Status</th>
                    <th className="p-4 text-left text-text-main font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReservations.map((reservation, index) => (
                    <tr
                      key={reservation.id}
                      className={`border-t border-background ${
                        index % 2 === 0 ? 'bg-surface' : 'bg-background bg-opacity-50'
                      }`}
                    >
                      <td className="p-4 text-text-main">
                        {formatDate(reservation.date)}
                      </td>
                      <td className="p-4 text-text-main">{reservation.time}</td>
                      <td className="p-4">
                        <div>
                          <p className="text-text-main font-semibold">
                            {reservation.user?.name || reservation.guestName}
                          </p>
                          <p className="text-text-subtle text-sm">
                            {reservation.user?.email || reservation.guestEmail}
                          </p>
                        </div>
                      </td>
                      <td className="p-4 text-text-main">{reservation.partySize}</td>
                      <td className="p-4">
                        <span
                          className={`font-semibold ${getStatusColor(
                            reservation.status
                          )}`}
                        >
                          {reservation.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          {reservation.status === 'PENDING' && (
                            <Button
                              variant="primary"
                              onClick={() =>
                                handleStatusUpdate(reservation.id, 'CONFIRMED')
                              }
                              disabled={updatingId === reservation.id}
                              className="text-sm py-1 px-3"
                            >
                              Confirm
                            </Button>
                          )}
                          {(reservation.status === 'PENDING' ||
                            reservation.status === 'CONFIRMED') && (
                            <Button
                              variant="secondary"
                              onClick={() =>
                                handleStatusUpdate(reservation.id, 'CANCELLED')
                              }
                              disabled={updatingId === reservation.id}
                              className="text-sm py-1 px-3"
                            >
                              Cancel
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            onClick={() => {
                              setSelectedReservation(reservation)
                              setShowDetailsModal(true)
                            }}
                            className="text-sm py-1 px-3"
                          >
                            Details
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Reservation Details"
      >
        {selectedReservation && (
          <div className="space-y-4">
            <div>
              <p className="text-text-subtle text-sm">Date & Time</p>
              <p className="text-text-main font-semibold">
                {formatDate(selectedReservation.date)} at {selectedReservation.time}
              </p>
            </div>
            <div>
              <p className="text-text-subtle text-sm">Guest Name</p>
              <p className="text-text-main">
                {selectedReservation.user?.name || selectedReservation.guestName}
              </p>
            </div>
            <div>
              <p className="text-text-subtle text-sm">Email</p>
              <p className="text-text-main">
                {selectedReservation.user?.email || selectedReservation.guestEmail}
              </p>
            </div>
            <div>
              <p className="text-text-subtle text-sm">Phone</p>
              <p className="text-text-main">
                {selectedReservation.user?.phone || selectedReservation.guestPhone}
              </p>
            </div>
            <div>
              <p className="text-text-subtle text-sm">Party Size</p>
              <p className="text-text-main">{selectedReservation.partySize} people</p>
            </div>
            <div>
              <p className="text-text-subtle text-sm">Status</p>
              <p className={`font-semibold ${getStatusColor(selectedReservation.status)}`}>
                {selectedReservation.status}
              </p>
            </div>
            {selectedReservation.notes && (
              <div>
                <p className="text-text-subtle text-sm">Special Requests</p>
                <p className="text-text-main">{selectedReservation.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
