# Full-Stack Project: Laravel + MySQL + Next.js

This is a full-stack web application with a Laravel backend, MySQL database, and Next.js frontend.

## Project Structure

```
/workspace
├── backend/          # Laravel Backend
│   ├── app/          # Application logic
│   ├── config/       # Configuration files
│   ├── database/     # Migrations and seeders
│   ├── routes/       # API and web routes
│   └── ...
├── frontend/         # Next.js Frontend
│   ├── src/          # Source code
│   │   ├── app/      # Next.js pages
│   │   ├── components/
│   │   ├── lib/
│   │   └── types/
│   └── ...
└── README.md
```

## Quick Start

### Prerequisites

- PHP >= 8.1
- Composer
- MySQL >= 5.7
- Node.js >= 18
- npm or yarn

### Backend Setup (Laravel)

```bash
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env file
# DB_DATABASE=your_database_name
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# Create database and run migrations
mysql -u root -p -e "CREATE DATABASE laravel_db;"
php artisan migrate

# Start the development server
php artisan serve
```

The backend will be available at `http://localhost:8000`

### Frontend Setup (Next.js)

```bash
cd frontend

# Install dependencies
npm install
# or
yarn install

# Copy environment file
cp .env.example .env.local

# Start the development server
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`

## Technologies Used

### Backend
- Laravel 10
- PHP 8.1+
- MySQL
- Laravel Sanctum (API Authentication)
- Filament v3 (Admin Dashboard)

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios

## API Documentation

The Laravel backend provides a RESTful API. Key endpoints:

- `GET /` - API health check
- `GET /api/user` - Get authenticated user (requires authentication)

## CORS Configuration

CORS is configured to allow requests between the frontend (`http://localhost:3000`) and backend (`http://localhost:8000`). 

Edit `backend/config/cors.php` if you need to change allowed origins.

## Development Workflow

1. Start MySQL server
2. Start Laravel backend: `cd backend && php artisan serve`
3. Start Next.js frontend: `cd frontend && npm run dev`
4. Access the application at `http://localhost:3000`
5. Access the admin dashboard at `http://localhost:8000/admin` (after Filament setup)

## Admin Dashboard Setup

The project includes a pre-configured Filament admin dashboard. To enable it:

```bash
cd backend

# Install Filament package
composer require filament/filament:"^3.0" -W

# Run migrations
php artisan migrate

# Create an admin user
php artisan make:filament-user

# Start the server
php artisan serve
```

Then access the dashboard at `http://localhost:8000/admin`.

See [backend/FILAMENT_SETUP.md](backend/FILAMENT_SETUP.md) for detailed documentation.

## License

MIT
