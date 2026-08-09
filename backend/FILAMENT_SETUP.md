# Filament Admin Dashboard Setup

This guide explains how to set up and use the Filament admin dashboard in your Laravel backend.

## Prerequisites

- PHP 8.1 or higher
- Composer
- MySQL database configured

## Installation Steps

### 1. Install Filament Package

Run the following command in the `backend` directory:

```bash
cd backend
composer require filament/filament:"^3.0" -W
```

### 2. Run Database Migrations

Make sure your MySQL database is configured in `.env`, then run:

```bash
php artisan migrate
```

### 3. Create an Admin User

Create your first admin user:

```bash
php artisan make:filament-user
```

Follow the prompts to enter name, email, and password.

### 4. Start the Development Server

```bash
php artisan serve
```

### 5. Access the Admin Dashboard

Navigate to: `http://localhost:8000/admin`

Login with the credentials you created in step 3.

## Features Included

### User Management
- Full CRUD operations for users
- List, create, edit, and delete users
- Searchable and sortable user table
- Password management with proper hashing

### Dashboard Widgets
- **Stats Overview Widget**: Shows total users, verified users, and new users this month
- **Account Widget**: Quick access to user account settings

### Customization

#### Modify User Access Control

Edit `app/Models/User.php` to customize who can access the admin panel:

```php
public function canAccessPanel(Panel $panel): bool
{
    // Example: Only allow specific email
    return $this->email === 'admin@example.com';
    
    // Or use a role field
    // return $this->is_admin === true;
}
```

#### Add More Resources

Generate new Filament resources for your models:

```bash
php artisan make:filament-resource YourModel --generate
```

#### Customize the Panel

Edit `app/Providers/Filament/AdminPanelProvider.php` to:
- Change colors and branding
- Add custom pages
- Configure middleware
- Add navigation items

## File Structure

```
backend/
├── app/
│   ├── Filament/
│   │   ├── Resources/
│   │   │   └── UserResource.php
│   │   │   └── UserResource/
│   │   │       └── Pages/
│   │   │           ├── ListUsers.php
│   │   │           ├── CreateUser.php
│   │   │           └── EditUser.php
│   │   └── Widgets/
│   │       └── StatsOverview.php
│   ├── Models/
│   │   └── User.php (updated with FilamentUser interface)
│   └── Providers/
│       └── Filament/
│           └── AdminPanelProvider.php
└── config/
    └── app.php (updated with AdminPanelProvider)
```

## Next Steps

1. **Add More Resources**: Create resources for other models in your application
2. **Customize Forms**: Add custom form fields and validation
3. **Add Relations**: Set up relationship managers for related models
4. **Custom Widgets**: Create custom dashboard widgets for your metrics
5. **Themes**: Customize the look and feel with Filament's theme system
6. **Plugins**: Explore Filament plugins for additional functionality

## Useful Commands

```bash
# Create a new resource
php artisan make:filament-resource ModelName

# Create a new page
php artisan make:filament-page PageName

# Create a new widget
php artisan make:filament-widget WidgetName

# List all Filament routes
php artisan route:list --path=admin
```

## Documentation

- [Filament Official Docs](https://filamentphp.com/docs)
- [Filament GitHub](https://github.com/filamentphp/filament)
- [Laravel Documentation](https://laravel.com/docs)
