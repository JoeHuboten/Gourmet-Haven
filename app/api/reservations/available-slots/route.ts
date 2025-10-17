import { NextResponse } from 'next/server'
import { getAvailableTimeSlots } from '@/lib/reservation'

/**
 * GET /api/reservations/available-slots?date=YYYY-MM-DD
 * Get available time slots for a specific date
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const dateStr = searchParams.get('date')

    if (!dateStr) {
      return NextResponse.json(
        { message: 'Date parameter is required' },
        { status: 400 }
      )
    }

    const date = new Date(dateStr)
    const slots = await getAvailableTimeSlots(date)

    return NextResponse.json({ slots })
  } catch (error) {
    console.error('Get available slots error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
