<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\JenisSampah\Models\JenisSampah;

class JenisSampahSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['K001', 'Kertas HVS', 'Kertas', 3000, 'Kertas putih bekas'],
            ['K002', 'Kardus', 'Kertas', 2500, 'Kardus bersih dan kering'],
            ['P001', 'Botol PET', 'Plastik', 4000, 'Botol plastik PET'],
            ['P002', 'Gelas Plastik', 'Plastik', 2000, 'Gelas plastik bekas'],
            ['L001', 'Kaleng Aluminium', 'Logam', 9000, 'Kaleng aluminium'],
        ];

        foreach ($data as [$kode, $nama, $kategori, $harga, $deskripsi]) {
            JenisSampah::updateOrCreate(
                ['kode_jenis' => $kode],
                [
                    'nama_jenis' => $nama,
                    'kategori' => $kategori,
                    'harga_per_kg' => $harga,
                    'deskripsi' => $deskripsi,
                ]
            );
        }
    }
}