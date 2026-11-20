<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Modules\JenisSampah\Models\JenisSampah;
use Modules\Setoran\Models\Setoran;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        $user = auth()->user();

        if ($user->role === 'admin') {
            return Inertia::render('Dashboard', [
                'role' => 'admin',
                'jumlahKatalog' => JenisSampah::count(),
                'jumlahMenunggu' => Setoran::where('status', 'Menunggu')->count(),
                'totalBeratTerverifikasi' => Setoran::where('status', 'Diverifikasi')->sum('berat_kg'),
            ]);
        }

        return Inertia::render('Dashboard', [
            'role' => 'nasabah',
            'jumlahSetoran' => Setoran::where('user_id', $user->id)->count(),
            'setorans' => Setoran::with('jenisSampah:id,nama_jenis')
                ->where('user_id', $user->id)
                ->latest()
                ->get(),
        ]);
    })->name('dashboard');

    Route::get('/profil', function () {
        return Inertia::render('Profile', [
            'user' => auth()->user()->only('name', 'email', 'role'),
        ]);
    })->name('profile');
});