'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const isActive = (path: string) => pathname === path

  const handleLogout = async () => {
    try {
      await logout()
      window.location.href = '/'
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <header className="bg-background flex justify-between items-center p-4 border-b border-surface">
      <Link href="/" className="text-2xl font-bold text-text-main">
        Gourmet Haven
      </Link>
      
      <nav className="flex items-center gap-6">
        <Link
          href="/"
          className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
            isActive('/') ? 'text-text-main' : ''
          }`}
        >
          Home
        </Link>
        <Link
          href="/menu"
          className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
            isActive('/menu') ? 'text-text-main' : ''
          }`}
        >
          Menu
        </Link>
        <Link
          href="/reserve"
          className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
            isActive('/reserve') ? 'text-text-main' : ''
          }`}
        >
          Reserve
        </Link>
        <Link
          href="/contact"
          className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
            isActive('/contact') ? 'text-text-main' : ''
          }`}
        >
          Contact
        </Link>

        {user ? (
          <>
            <Link
              href="/dashboard"
              className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
                isActive('/dashboard') ? 'text-text-main' : ''
              }`}
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="text-text-subtle hover:text-text-main transition-colors duration-200"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className={`text-text-subtle hover:text-text-main transition-colors duration-200 ${
                isActive('/login') ? 'text-text-main' : ''
              }`}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className={`bg-primary text-background font-bold py-2 px-4 rounded hover:bg-primary-hover transition-colors duration-200`}
            >
              Sign Up
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}
