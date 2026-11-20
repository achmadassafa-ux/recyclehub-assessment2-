<?php

use Illuminate\Support\Facades\Route;
use Modules\Setoran\Http\Controllers\SetoranController;

Route::middleware(['web', 'auth'])
    ->prefix('setoran')
    ->name('setoran.')
    ->group(function () {
        Route::get('/', [SetoranController::class, 'index'])->name('index');
        Route::get('/{id}', [SetoranController::class, 'show'])->name('show');

        Route::middleware('role:nasabah')->group(function () {
            Route::post('/', [SetoranController::class, 'store'])->name('store');
            Route::post('/{id}/update', [SetoranController::class, 'update'])->name('update');
        });

        Route::delete('/{id}', [SetoranController::class, 'destroy'])->name('destroy');

        Route::middleware('role:admin')->group(function () {
            Route::post('/{id}/decision', [SetoranController::class, 'decide'])->name('decision');
        });
    });