# Restaurant Dashboard (Laravel + Next.js)

## 📂 Structure
- `backend/` → Laravel REST API
- `frontend/` → Next.js frontend (Tailwind + Chart.js)

## 🚀 Quick start

### Backend (Laravel)
```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
# import mock data
php artisan mock:import
php artisan serve
# runs at http://127.0.0.1:8000

## frontend
cd frontend
npm install
# create .env.local with:
# NEXT_PUBLIC_API_BASE=http://127.0.0.1:8000/api
npm run dev
# runs at http://localhost:3000
