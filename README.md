# StudyLineApp

A Laravel 13 + React + Inertia.js v3 learning platform application.

## Tech Stack

- **Backend:** Laravel 13
- **Frontend:** React 19 with Inertia.js v3
- **Styling:** Tailwind CSS v4
- **Build Tool:** Vite 8

## Setup Instructions

### 1. Install PHP Dependencies

Already completed via Composer.

### 2. Install JavaScript Dependencies

```bash
cd StudyLineApp
npm install --legacy-peer-deps
```

### 3. Run Development Server

In one terminal, run the Laravel development server:
```bash
php artisan serve
```

In another terminal, run the Vite development server:
```bash
npm run dev
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:8000
```

## Project Structure

```
StudyLineApp/
├── app/
│   └── Http/
│       └── Controllers/
│           └── HomeController.php
├── resources/
│   ├── js/
│   │   ├── Pages/
│   │   │   └── Welcome.jsx
│   │   ├── Layouts/
│   │   │   └── AppLayout.jsx
│   │   └── app.jsx
│   └── css/
│       └── app.css
├── routes/
│   └── web.php
└── vite.config.js
```

## Available Commands

```bash
# Development
npm run dev          # Start Vite dev server
php artisan serve    # Start Laravel dev server

# Production
npm run build        # Build for production
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Next Steps

1. Set up authentication (Laravel Breeze with Inertia/React)
2. Create database models for Courses, Users, Enrollments
3. Build course listing and detail pages
4. Implement video player integration
5. Add payment slip upload functionality

## License

This project is open-sourced software licensed under the MIT license.
