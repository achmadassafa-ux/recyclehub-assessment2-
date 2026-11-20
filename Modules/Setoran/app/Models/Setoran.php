<?php

namespace Modules\Setoran\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\JenisSampah\Models\JenisSampah;

class Setoran extends Model
{
    protected $table = 'setorans';

    protected $fillable = [
        'user_id',
        'jenis_sampah_id',
        'berat_kg',
        'tanggal_setor',
        'catatan',
        'status',
        'foto_bukti',
        'harga_saat_setor',
        'total_nilai',
    ];

    protected function casts(): array
    {
        return [
            'berat_kg' => 'decimal:2',
            'tanggal_setor' => 'date',
            'harga_saat_setor' => 'decimal:2',
            'total_nilai' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function jenisSampah(): BelongsTo
    {
        return $this->belongsTo(JenisSampah::class, 'jenis_sampah_id');
    }
}