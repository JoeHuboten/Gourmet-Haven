import { NextResponse } from 'next/server'

/**
 * POST /api/auth/logout
 * Log out a user
 */
export async function POST() {
  const response = NextResponse.json({ message: 'Logged out successfully' })
  
  response.cookies.delete('auth_token')
  
  return response
}
