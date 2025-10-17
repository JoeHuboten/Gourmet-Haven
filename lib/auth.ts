import bcrypt from 'bcryptjs'

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

/**
 * Compare a plain text password with a hashed password
 */
export async function comparePasswords(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword)
}

/**
 * Generate a simple JWT-like token (for demonstration)
 * In production, use a proper JWT library like 'jsonwebtoken'
 */
export function generateToken(userId: string, isAdmin: boolean = false): string {
  const payload = {
    userId,
    isAdmin,
    timestamp: Date.now(),
  }
  // Simple base64 encoding for demo - use proper JWT in production
  return Buffer.from(JSON.stringify(payload)).toString('base64')
}

/**
 * Verify and decode a token
 */
export function verifyToken(token: string): { userId: string; isAdmin: boolean } | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
    return {
      userId: decoded.userId,
      isAdmin: decoded.isAdmin || false,
    }
  } catch {
    return null
  }
}

/**
 * Get user from request cookies
 */
export function getUserFromCookies(cookieHeader: string | null): {
  userId: string
  isAdmin: boolean
} | null {
  if (!cookieHeader) return null

  const cookies = parseCookies(cookieHeader)
  const token = cookies.auth_token

  if (!token) return null

  return verifyToken(token)
}

/**
 * Parse cookie string into object
 */
function parseCookies(cookieHeader: string): Record<string, string> {
  return cookieHeader.split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    acc[key] = value
    return acc
  }, {} as Record<string, string>)
}
