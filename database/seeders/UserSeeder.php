<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@recyclehub.test'],
            [
                'name' => 'Admin RecycleHub',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'nasabah1@recyclehub.test'],
            [
                'name' => 'Nasabah Satu',
                'password' => Hash::make('password123'),
                'role' => 'nasabah',
            ]
        );

        User::updateOrCreate(
            ['email' => 'nasabah2@recyclehub.test'],
            [
                'name' => 'Nasabah Dua',
                'password' => Hash::make('password123'),
                'role' => 'nasabah',
            ]
        );
    }
}