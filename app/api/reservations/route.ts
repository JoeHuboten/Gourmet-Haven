import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'
import { checkAvailability } from '@/lib/reservation'

/**
 * POST /api/reservations
 * Create a new reservation
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { date, time, partySize, guestName, guestEmail, guestPhone, notes } = body

    // Validate input
    if (!date || !time || !partySize) {
      return NextResponse.json(
        { message: 'Date, time, and party size are required' },
        { status: 400 }
      )
    }

    // Check if user is authenticated
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value
    let userId = null

    if (token) {
      const decoded = verifyToken(token)
      if (decoded && !decoded.isAdmin) {
        userId = decoded.userId
      }
    }

    // If no user ID, require guest info
    if (!userId && (!guestName || !guestEmail || !guestPhone)) {
      return NextResponse.json(
        { message: 'Guest information is required for non-authenticated users' },
        { status: 400 }
      )
    }

    // Check availability
    const reservationDate = new Date(date)
    const isAvailable = await checkAvailability(reservationDate, time, partySize)

    if (!isAvailable) {
      return NextResponse.json(
        { message: 'Sorry, no tables available for this time slot' },
        { status: 400 }
      )
    }

    // Create reservation
    const reservation = await prisma.reservation.create({
      data: {
        userId,
        guestName: guestName || '',
        guestEmail: guestEmail || '',
        guestPhone: guestPhone || '',
        date: reservationDate,
        time,
        partySize: parseInt(partySize),
        notes: notes || '',
        status: 'PENDING',
      },
    })

    return NextResponse.json({
      message: 'Reservation created successfully',
      reservation,
    })
  } catch (error) {
    console.error('Reservation creation error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * GET /api/reservations
 * Get reservations for the authenticated user
 */
export async function GET() {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Admin gets all reservations
    if (decoded.isAdmin) {
      const reservations = await prisma.reservation.findMany({
        orderBy: { date: 'desc' },
        include: {
          user: {
            select: {
              name: true,
              email: true,
              phone: true,
            },
          },
        },
      })

      return NextResponse.json({ reservations })
    }

    // Regular users get only their reservations
    const reservations = await prisma.reservation.findMany({
      where: { userId: decoded.userId },
      orderBy: { date: 'desc' },
    })

    return NextResponse.json({ reservations })
  } catch (error) {
    console.error('Get reservations error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
