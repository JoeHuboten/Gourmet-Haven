# Restaurant Website - Quick Start Guide

Write-Host "🍽️ Gourmet Haven - Restaurant Website Setup" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 1: Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Step 2: Setting up Prisma..." -ForegroundColor Yellow
npx prisma generate

Write-Host ""
Write-Host "=============================================" -ForegroundColor Green
Write-Host "⚠️  IMPORTANT NEXT STEPS:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Configure your database in .env.local" -ForegroundColor Cyan
Write-Host "   - Update the DATABASE_URL with your database connection string" -ForegroundColor White
Write-Host ""
Write-Host "2. Run database migrations:" -ForegroundColor Cyan
Write-Host "   npx prisma migrate dev --name init" -ForegroundColor White
Write-Host ""
Write-Host "3. Start the development server:" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "4. Open http://localhost:3000 in your browser" -ForegroundColor Cyan
Write-Host ""
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""
Write-Host "📚 For detailed instructions, see README.md" -ForegroundColor Yellow
Write-Host "🔐 Admin login: /admin/login" -ForegroundColor Yellow
Write-Host "   Email: admin@restaurant.com" -ForegroundColor Yellow
Write-Host "   Password: admin123" -ForegroundColor Yellow
Write-Host "   (Change these in .env.local!)" -ForegroundColor Red
Write-Host ""
