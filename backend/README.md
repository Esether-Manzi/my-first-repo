# Laravel Backend

This is the Laravel backend for the project.

## Requirements

- PHP >= 8.1
- Composer
- MySQL >= 5.7

## Installation

1. Install dependencies:
```bash
composer install
```

2. Copy the environment file:
```bash
cp .env.example .env
```

3. Generate application key:
```bash
php artisan key:generate
```

4. Configure your database in `.env` file:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

5. Run migrations:
```bash
php artisan migrate
```

6. Start the development server:
```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

## Admin Dashboard (Filament)

This project includes a Filament admin dashboard for managing your application.

### Quick Setup

1. Install Filament package:
```bash
composer require filament/filament:"^3.0" -W
```

2. Run migrations:
```bash
php artisan migrate
```

3. Create an admin user:
```bash
php artisan make:filament-user
```

4. Access the dashboard at: `http://localhost:8000/admin`

See [FILAMENT_SETUP.md](FILAMENT_SETUP.md) for detailed documentation.

## API Routes

- `GET /` - API health check
- `GET /api/user` - Get authenticated user (requires authentication)

## CORS Configuration

CORS is configured to allow requests from the Next.js frontend running on `http://localhost:3000`. 
Edit `config/cors.php` if you need to change the allowed origins.
