import { prisma } from './prisma'

/**
 * Check if a time slot is available for booking
 */
export async function checkAvailability(
  date: Date,
  time: string,
  partySize: number
): Promise<boolean> {
  // Get restaurant settings
  const settings = await getRestaurantSettings()

  // Get all reservations for the same date and time slot
  const existingReservations = await prisma.reservation.findMany({
    where: {
      date: {
        gte: new Date(date.setHours(0, 0, 0, 0)),
        lt: new Date(date.setHours(23, 59, 59, 999)),
      },
      time,
      status: {
        in: ['PENDING', 'CONFIRMED'],
      },
    },
  })

  // Calculate total party size for this time slot
  const totalPartySize = existingReservations.reduce(
    (sum, reservation) => sum + reservation.partySize,
    0
  )

  // Check if adding this party would exceed capacity
  return totalPartySize + partySize <= settings.maxCapacity
}

/**
 * Get available time slots for a given date
 */
export async function getAvailableTimeSlots(date: Date): Promise<string[]> {
  const settings = await getRestaurantSettings()
  
  const [openingHour, openingMinute] = settings.openingTime.split(':').map(Number)
  const [closingHour, closingMinute] = settings.closingTime.split(':').map(Number)

  const slots: string[] = []
  let currentHour = openingHour
  let currentMinute = openingMinute

  while (
    currentHour < closingHour ||
    (currentHour === closingHour && currentMinute < closingMinute)
  ) {
    const timeSlot = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`
    slots.push(timeSlot)

    // Add slot duration
    currentMinute += settings.slotDuration
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60)
      currentMinute = currentMinute % 60
    }
  }

  return slots
}

/**
 * Get restaurant settings (create default if doesn't exist)
 */
export async function getRestaurantSettings() {
  let settings = await prisma.restaurantSettings.findFirst()

  if (!settings) {
    settings = await prisma.restaurantSettings.create({
      data: {
        openingTime: '11:00',
        closingTime: '22:00',
        slotDuration: 30,
        maxCapacity: 50,
        maxPartySize: 10,
        advanceBookingDays: 30,
      },
    })
  }

  return settings
}

/**
 * Format date for display
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

/**
 * Format time for display (convert 24h to 12h format)
 */
export function formatTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number)
  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
  return `${displayHour}:${String(minute).padStart(2, '0')} ${period}`
}

/**
 * Check if date is in the past
 */
export function isPastDate(date: Date): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}
