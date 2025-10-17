# Gourmet Haven - Restaurant Website

A modern, full-featured restaurant website built with Next.js 14, TypeScript, Tailwind CSS, and Prisma. Features include a complete reservation system, user authentication, and admin dashboard.

## Features

### Public Features
- 🏠 Beautiful homepage with hero section, about us, and menu highlights
- 📋 Full menu page with categorized items
- 📞 Contact page with restaurant information
- 🍽️ Reservation system with availability checking
- 🔐 User authentication (signup/login)

### User Features
- 📅 Make reservations (authenticated or as guest)
- 👤 Personal dashboard to view and manage reservations
- ❌ Cancel upcoming reservations
- 📱 Responsive design for all devices

### Admin Features
- 🔑 Secure admin login
- 📊 Admin dashboard with reservation statistics
- ✅ Confirm or cancel reservations
- 🔍 Filter reservations by date and status
- 📝 View detailed reservation information

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (with custom theme)
- **Database:** Prisma ORM (PostgreSQL/MySQL)
- **Authentication:** Custom JWT-like tokens with httpOnly cookies
- **State Management:** React Context API

## Design Theme

The application strictly follows a custom Tailwind theme with:
- Primary Color: #e2b714 (Gold)
- Background: #323437 (Dark Gray)
- Surface: #2c2e31 (Darker Gray)
- Text Colors: Subtle hierarchy
- Font: Roboto Mono (monospace)

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── admin/               # Admin pages
│   │   ├── login/          # Admin login
│   │   └── dashboard/      # Admin dashboard
│   ├── api/                # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   └── reservations/   # Reservation endpoints
│   ├── contact/            # Contact page
│   ├── dashboard/          # User dashboard
│   ├── login/              # User login
│   ├── menu/               # Menu page
│   ├── reserve/            # Reservation form
│   ├── signup/             # User signup
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/              # Reusable React components
│   ├── Button.tsx
│   ├── Footer.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   ├── Navbar.tsx
│   ├── Select.tsx
│   └── TextArea.tsx
├── context/                 # React Context
│   └── AuthContext.tsx     # Authentication context
├── lib/                     # Utility functions
│   ├── auth.ts             # Authentication helpers
│   ├── prisma.ts           # Prisma client
│   └── reservation.ts      # Reservation logic
├── prisma/                  # Database schema
│   └── schema.prisma       # Prisma schema
├── .env.local.example       # Environment variables template
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Installation & Setup

### 1. Clone the Repository

```bash
cd "c:\Users\Nikolay\Documents\Coding\Restaurant site"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

```env
# Database Connection (PostgreSQL example)
DATABASE_URL="postgresql://user:password@localhost:5432/restaurant_db"

# JWT Secret (generate a random string)
JWT_SECRET="your-super-secret-jwt-key-here"

# Admin Credentials
ADMIN_EMAIL="admin@restaurant.com"
ADMIN_PASSWORD="admin123"

# Restaurant Info
RESTAURANT_NAME="Gourmet Haven"
RESTAURANT_EMAIL="info@gourmethaven.com"
RESTAURANT_PHONE="+1 (555) 123-4567"
RESTAURANT_ADDRESS="123 Fine Dining Street, Culinary City, CC 12345"
```

### 4. Set Up the Database

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations to create database tables
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

### 5. Run the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application!

## Database Setup Options

### Option 1: PostgreSQL (Recommended)

1. Install PostgreSQL locally or use a cloud service (e.g., Supabase, Railway, Neon)
2. Update `DATABASE_URL` in `.env.local`

### Option 2: MySQL

1. Install MySQL or use PlanetScale
2. Update `schema.prisma` datasource:
   ```prisma
   datasource db {
     provider = "mysql"
     url      = env("DATABASE_URL")
   }
   ```
3. Update `DATABASE_URL` in `.env.local`

### Option 3: SQLite (Development Only)

1. Update `schema.prisma` datasource:
   ```prisma
   datasource db {
     provider = "sqlite"
     url      = "file:./dev.db"
   }
   ```

## Usage

### Customer Flow
1. Browse the menu and contact information
2. Sign up for an account or continue as guest
3. Make a reservation by selecting date, time, and party size
4. View and manage reservations in the dashboard
5. Cancel reservations if needed

### Admin Flow
1. Navigate to `/admin/login`
2. Log in with admin credentials (from `.env.local`)
3. View all reservations in the admin dashboard
4. Filter reservations by date or status
5. Confirm or cancel reservations
6. View detailed reservation information

## Key Features Explained

### Reservation System
- **Availability Checking:** Automatically checks table capacity
- **Time Slots:** Dynamic time slots based on restaurant settings
- **Guest Reservations:** Non-registered users can make reservations
- **Status Management:** PENDING → CONFIRMED → COMPLETED workflow

### Authentication
- Secure password hashing with bcrypt
- HTTP-only cookies for token storage
- Separate admin authentication
- Protected routes with middleware

### Admin Dashboard
- Real-time statistics
- Advanced filtering
- Bulk status updates
- Detailed reservation views

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user or admin
- `POST /api/auth/logout` - Logout current user
- `GET /api/auth/me` - Get current user info

### Reservations
- `POST /api/reservations` - Create new reservation
- `GET /api/reservations` - Get user's or all reservations (admin)
- `PATCH /api/reservations/[id]` - Update reservation
- `DELETE /api/reservations/[id]` - Cancel reservation
- `GET /api/reservations/available-slots` - Get available time slots

## Customization

### Modify Restaurant Settings

Edit default values in `prisma/schema.prisma`:
```prisma
model RestaurantSettings {
  openingTime       String   @default("11:00")
  closingTime       String   @default("22:00")
  slotDuration      Int      @default(30)
  maxCapacity       Int      @default(50)
  maxPartySize      Int      @default(10)
  advanceBookingDays Int     @default(30)
}
```

### Change Theme Colors

Edit `tailwind.config.ts` or `tailwind-theme.json`.

### Modify Menu Items

Edit the menu data in `app/menu/page.tsx`.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

Compatible with:
- Netlify
- Railway
- Render
- DigitalOcean App Platform

## Production Checklist

- [ ] Set strong `JWT_SECRET`
- [ ] Change default admin credentials
- [ ] Set up production database
- [ ] Configure proper domain
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure email notifications (optional)
- [ ] Test all flows thoroughly

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Ensure database server is running
- Check firewall settings

### Build Errors
- Delete `.next` folder and rebuild
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall

### Type Errors
- The lint errors shown during development are expected until dependencies are installed
- Run `npm install` to resolve all type errors

## License

This project is provided as-is for educational and commercial use.

## Support

For issues or questions, please check the code comments or create an issue in your repository.

---

**Enjoy your restaurant website! 🍽️✨**
