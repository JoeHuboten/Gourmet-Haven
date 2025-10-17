import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'

/**
 * PATCH /api/reservations/[id]
 * Update a reservation
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { status, date, time, partySize, notes } = body

    // Check if reservation exists
    const reservation = await prisma.reservation.findUnique({
      where: { id: params.id },
    })

    if (!reservation) {
      return NextResponse.json(
        { message: 'Reservation not found' },
        { status: 404 }
      )
    }

    // Only admin or reservation owner can update
    if (!decoded.isAdmin && reservation.userId !== decoded.userId) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 })
    }

    // Update reservation
    const updatedReservation = await prisma.reservation.update({
      where: { id: params.id },
      data: {
        ...(status && { status }),
        ...(date && { date: new Date(date) }),
        ...(time && { time }),
        ...(partySize && { partySize: parseInt(partySize) }),
        ...(notes !== undefined && { notes }),
      },
    })

    return NextResponse.json({
      message: 'Reservation updated successfully',
      reservation: updatedReservation,
    })
  } catch (error) {
    console.error('Reservation update error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/reservations/[id]
 * Cancel a reservation
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // Check if reservation exists
    const reservation = await prisma.reservation.findUnique({
      where: { id: params.id },
    })

    if (!reservation) {
      return NextResponse.json(
        { message: 'Reservation not found' },
        { status: 404 }
      )
    }

    // Only admin or reservation owner can cancel
    if (!decoded.isAdmin && reservation.userId !== decoded.userId) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 })
    }

    // Update status to CANCELLED instead of deleting
    await prisma.reservation.update({
      where: { id: params.id },
      data: { status: 'CANCELLED' },
    })

    return NextResponse.json({ message: 'Reservation cancelled successfully' })
  } catch (error) {
    console.error('Reservation cancellation error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
