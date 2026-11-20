<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\JenisSampah\Models\JenisSampah;
use Modules\Setoran\Models\Setoran;

class SetoranSeeder extends Seeder
{
    public function run(): void
    {
        $user1 = User::where('email', 'nasabah1@recyclehub.test')->firstOrFail();
        $user2 = User::where('email', 'nasabah2@recyclehub.test')->firstOrFail();

        $kertas = JenisSampah::where('kode_jenis', 'K001')->firstOrFail();
        $plastik = JenisSampah::where('kode_jenis', 'P001')->firstOrFail();
        $logam = JenisSampah::where('kode_jenis', 'L001')->firstOrFail();

        $rows = [
            [$user1, $kertas, 2.50, 'Menunggu', 'Setoran kertas'],
            [$user1, $plastik, 1.50, 'Diverifikasi', 'Setoran botol'],
            [$user2, $logam, 1.00, 'Ditolak', 'Foto kurang jelas'],
        ];

        foreach ($rows as [$user, $jenis, $berat, $status, $catatan]) {
            Setoran::updateOrCreate(
                [
                    'user_id' => $user->id,
                    'jenis_sampah_id' => $jenis->id,
                    'catatan' => $catatan,
                ],
                [
                    'berat_kg' => $berat,
                    'tanggal_setor' => now()->toDateString(),
                    'status' => $status,
                    'harga_saat_setor' => $jenis->harga_per_kg,
                    'total_nilai' => round($berat * (float) $jenis->harga_per_kg, 2),
                ]
            );
        }
    }
}