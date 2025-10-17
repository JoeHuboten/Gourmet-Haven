# 🚀 Quick Reference Guide

## Installation (One-Time Setup)

```powershell
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Configure .env.local with your database URL

# 4. Run database migrations
npx prisma migrate dev --name init

# 5. Start development server
npm run dev
```

## Common Commands

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# View database in Prisma Studio
npx prisma studio

# Reset database (WARNING: Deletes all data!)
npx prisma migrate reset

# Create a new migration after schema changes
npx prisma migrate dev --name your_migration_name
```

## Default Credentials

### Admin Account
- URL: `http://localhost:3000/admin/login`
- Email: `admin@restaurant.com`
- Password: `admin123`
- **⚠️ CHANGE THESE IN .env.local!**

### Test User (Create via signup)
- URL: `http://localhost:3000/signup`

## Important URLs

### Public Pages
- Homepage: `http://localhost:3000/`
- Menu: `http://localhost:3000/menu`
- Contact: `http://localhost:3000/contact`
- Reserve: `http://localhost:3000/reserve`

### Auth Pages
- Login: `http://localhost:3000/login`
- Signup: `http://localhost:3000/signup`

### User Dashboard
- Dashboard: `http://localhost:3000/dashboard` (requires login)

### Admin Panel
- Admin Login: `http://localhost:3000/admin/login`
- Admin Dashboard: `http://localhost:3000/admin/dashboard` (requires admin login)

## Environment Variables (.env.local)

```env
DATABASE_URL="your_database_connection_string"
JWT_SECRET="your-secure-random-string"
ADMIN_EMAIL="admin@restaurant.com"
ADMIN_PASSWORD="admin123"
```

## Database Options

### PostgreSQL (Recommended)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/restaurant_db"
```

**Free Hosting:**
- Supabase: https://supabase.com
- Neon: https://neon.tech
- Railway: https://railway.app

### MySQL
```env
DATABASE_URL="mysql://user:password@localhost:3306/restaurant_db"
```

**Free Hosting:**
- PlanetScale: https://planetscale.com

### SQLite (Development Only)
```env
DATABASE_URL="file:./dev.db"
```

Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

## Project Structure

```
├── app/                    # Pages and API routes
│   ├── api/               # Backend API
│   ├── admin/             # Admin pages
│   ├── (public pages)/    # Menu, Contact, etc.
│   └── (auth pages)/      # Login, Signup
├── components/            # Reusable UI components
├── context/               # React Context (Auth)
├── lib/                   # Utility functions
├── prisma/                # Database schema
└── public/                # Static assets

```

## Troubleshooting

### Can't connect to database
1. Check `DATABASE_URL` in `.env.local`
2. Ensure database server is running
3. Verify credentials are correct

### Build errors
```powershell
# Clear Next.js cache
Remove-Item -Recurse -Force .next

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
Remove-Item -Recurse -Force node_modules
npm install
```

### Prisma errors
```powershell
# Regenerate Prisma client
npx prisma generate

# Reset database (WARNING: Deletes data)
npx prisma migrate reset
```

### Port already in use
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual ID)
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

## Testing the App

### As a Customer:
1. ✅ Browse homepage
2. ✅ View menu
3. ✅ Check contact page
4. ✅ Make a reservation
5. ✅ Sign up for account
6. ✅ View dashboard
7. ✅ Cancel reservation

### As an Admin:
1. ✅ Login to admin panel
2. ✅ View all reservations
3. ✅ Confirm pending reservations
4. ✅ Cancel reservations
5. ✅ Filter by date/status
6. ✅ View reservation details

## Deployment

### Vercel (Easiest)
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or use GitHub integration:
1. Push to GitHub
2. Import in Vercel dashboard
3. Add environment variables
4. Deploy!

## Theme Colors Reference

```css
primary: #e2b714          /* Gold - buttons, highlights */
primary-hover: #f0c138    /* Lighter gold - hover states */
background: #323437        /* Dark gray - main background */
surface: #2c2e31          /* Darker gray - cards, panels */
text-main: #d1d0c5        /* Light beige - primary text */
text-subtle: #646669      /* Medium gray - secondary text */
text-disabled: #4a4c4f    /* Dark gray - disabled text */
error: #ca4754            /* Red - errors */
success: #7e9722          /* Green - success messages */
```

## File Locations

### Edit Menu Items
`app/menu/page.tsx`

### Edit Restaurant Info
`.env.local` or `app/contact/page.tsx`

### Edit Theme Colors
`tailwind.config.ts` or `tailwind-theme.json`

### Edit Database Schema
`prisma/schema.prisma` (run `npx prisma migrate dev` after changes)

### Edit Homepage Content
`app/page.tsx`

## API Endpoints

```
POST   /api/auth/signup              # Register user
POST   /api/auth/login               # Login
POST   /api/auth/logout              # Logout
GET    /api/auth/me                  # Get current user

POST   /api/reservations             # Create reservation
GET    /api/reservations             # List reservations
PATCH  /api/reservations/[id]        # Update reservation
DELETE /api/reservations/[id]        # Cancel reservation
GET    /api/reservations/available-slots  # Get time slots
```

## Need Help?

1. Check `README.md` for detailed instructions
2. Check `PROJECT_SUMMARY.md` for complete overview
3. Read code comments in files
4. Check Prisma documentation: https://prisma.io/docs
5. Check Next.js documentation: https://nextjs.org/docs

---

**Quick Start:** `npm install && npx prisma generate && npm run dev` 🚀
