<?php

use Illuminate\Support\Facades\Route;
use Modules\JenisSampah\Http\Controllers\JenisSampahController;

Route::middleware(['web', 'auth'])
    ->prefix('jenis-sampah')
    ->name('jenis-sampah.')
    ->group(function () {
        Route::get('/', [JenisSampahController::class, 'index'])->name('index');

        Route::middleware('role:admin')->group(function () {
            Route::post('/', [JenisSampahController::class, 'store'])->name('store');
            Route::put('/{jenisSampah}', [JenisSampahController::class, 'update'])->name('update');
            Route::delete('/{jenisSampah}', [JenisSampahController::class, 'destroy'])->name('destroy');
        });
    });