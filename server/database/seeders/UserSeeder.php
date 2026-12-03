<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        User::updateOrCreate(
            ['email' => 'admin@orderhub.test'],
            [
                'name' => 'OrderHub Admin',
                'role' => 'admin',
                'password' => Hash::make('Admin123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'user@orderhub.test'],
            [
                'name' => 'Demo User',
                'role' => 'user',
                'password' => Hash::make('User123'),
            ]
        );
    }
}