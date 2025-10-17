import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-background flex flex-col md:flex-row justify-between items-center p-6 text-sm text-text-subtle border-t border-surface mt-auto">
      <div className="mb-4 md:mb-0">
        <p className="text-text-main font-semibold mb-2">Gourmet Haven</p>
        <p>123 Fine Dining Street</p>
        <p>Culinary City, CC 12345</p>
        <p className="mt-2">Phone: +1 (555) 123-4567</p>
        <p>Email: info@gourmethaven.com</p>
      </div>

      <div className="flex items-center gap-4 mb-4 md:mb-0">
        <Link
          href="/menu"
          className="hover:text-text-main transition-colors duration-200"
        >
          Menu
        </Link>
        <Link
          href="/reserve"
          className="hover:text-text-main transition-colors duration-200"
        >
          Reservations
        </Link>
        <Link
          href="/contact"
          className="hover:text-text-main transition-colors duration-200"
        >
          Contact
        </Link>
        <Link
          href="/admin/login"
          className="hover:text-text-main transition-colors duration-200"
        >
          Admin
        </Link>
      </div>

      <div className="text-center md:text-right">
        <p>&copy; 2025 Gourmet Haven</p>
        <p className="mt-1">All rights reserved</p>
      </div>
    </footer>
  )
}
