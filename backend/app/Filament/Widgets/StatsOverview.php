<?php

namespace App\Filament\Widgets;

use App\Models\User;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('Total Users', User::count())
                ->description('All registered users')
                ->descriptionIcon('heroicon-m-users')
                ->color('success'),
            Stat::make('Verified Users', User::whereNotNull('email_verified_at')->count())
                ->description('Email verified')
                ->descriptionIcon('heroicon-m-check-circle')
                ->color('info'),
            Stat::make('New This Month', User::whereMonth('created_at', now()->month)->count())
                ->description('Created this month')
                ->descriptionIcon('heroicon-m-calendar')
                ->color('warning'),
        ];
    }
}
