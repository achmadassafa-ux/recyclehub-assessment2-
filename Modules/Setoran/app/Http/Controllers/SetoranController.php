<?php

namespace Modules\Setoran\Http\Controllers;

use App\Http\Requests\SetoranRequest;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Modules\JenisSampah\Models\JenisSampah;
use Modules\Setoran\Models\Setoran;

class SetoranController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $query = Setoran::with(['user:id,name', 'jenisSampah:id,nama_jenis,kode_jenis']);

        if ($user->role === 'nasabah') {
            $query->where('user_id', $user->id);
        }

        $setorans = $query->latest()->get();

        return inertia('Setoran/Index', [
            'setorans' => $setorans,
            'jenisSampahs' => JenisSampah::orderBy('nama_jenis')->get(['id', 'nama_jenis', 'harga_per_kg']),
            'isAdmin' => $user->role === 'admin',
        ]);
    }

    public function show(Request $request, int $id)
    {
        $setoran = Setoran::with(['user:id,name', 'jenisSampah:id,nama_jenis'])
            ->findOrFail($id);

        $this->authorizeOwnerOrAdmin($request, $setoran);

        return response()->json($setoran);
    }

    public function store(SetoranRequest $request)
    {
        $data = $request->validated();
        $jenis = JenisSampah::findOrFail($data['jenis_sampah_id']);

        $fotoPath = null;

        if ($request->hasFile('foto_bukti')) {
            $fotoPath = $request->file('foto_bukti')->store('bukti-setoran', 'public');
        }

        $berat = (float) $data['berat_kg'];
        $harga = (float) $jenis->harga_per_kg;

        $setoran = Setoran::create([
            'user_id' => $request->user()->id,
            'jenis_sampah_id' => $jenis->id,
            'berat_kg' => $berat,
            'tanggal_setor' => $data['tanggal_setor'],
            'catatan' => $data['catatan'],
            'status' => 'Menunggu',
            'foto_bukti' => $fotoPath,
            'harga_saat_setor' => $harga,
            'total_nilai' => round($berat * $harga, 2),
        ]);

        return response()->json([
            'message' => 'Setoran berhasil dibuat.',
            'data' => $setoran->load(['user:id,name', 'jenisSampah:id,nama_jenis']),
        ], 201);
    }

    public function update(SetoranRequest $request, int $id)
    {
        $setoran = Setoran::findOrFail($id);

        abort_unless(
            $setoran->user_id === $request->user()->id &&
            $setoran->status === 'Menunggu' &&
            $request->user()->role === 'nasabah',
            403,
            'Setoran ini tidak dapat diubah.'
        );

        $data = $request->validated();
        $jenis = JenisSampah::findOrFail($data['jenis_sampah_id']);

        $fotoPath = $setoran->foto_bukti;

        if ($request->hasFile('foto_bukti')) {
            if ($fotoPath) {
                Storage::disk('public')->delete($fotoPath);
            }

            $fotoPath = $request->file('foto_bukti')->store('bukti-setoran', 'public');
        }

        $berat = (float) $data['berat_kg'];
        $harga = (float) $jenis->harga_per_kg;

        $setoran->update([
            'jenis_sampah_id' => $jenis->id,
            'berat_kg' => $berat,
            'tanggal_setor' => $data['tanggal_setor'],
            'catatan' => $data['catatan'],
            'foto_bukti' => $fotoPath,
            'harga_saat_setor' => $harga,
            'total_nilai' => round($berat * $harga, 2),
        ]);

        return response()->json([
            'message' => 'Setoran berhasil diperbarui.',
            'data' => $setoran->fresh()->load(['user:id,name', 'jenisSampah:id,nama_jenis']),
        ]);
    }

    public function destroy(Request $request, int $id)
    {
        $setoran = Setoran::findOrFail($id);
        $user = $request->user();

        if ($user->role === 'nasabah') {
            abort_unless(
                $setoran->user_id === $user->id && $setoran->status === 'Menunggu',
                403,
                'Anda hanya dapat menghapus setoran sendiri yang masih Menunggu.'
            );
        } elseif ($user->role !== 'admin') {
            abort(403);
        }

        DB::transaction(function () use ($setoran) {
            if ($setoran->foto_bukti) {
                Storage::disk('public')->delete($setoran->foto_bukti);
            }

            $setoran->delete();
        });

        return response()->json(['message' => 'Setoran berhasil dihapus.']);
    }

    public function decide(Request $request, int $id)
    {
        abort_unless($request->user()->role === 'admin', 403);

        $data = $request->validate([
            'status' => ['required', 'in:Diverifikasi,Ditolak'],
        ]);

        $setoran = Setoran::findOrFail($id);

        abort_unless($setoran->status === 'Menunggu', 403, 'Keputusan hanya dapat diberikan satu kali.');

        $setoran->update(['status' => $data['status']]);

        return response()->json([
            'message' => 'Keputusan setoran berhasil disimpan.',
            'data' => $setoran->fresh()->load(['user:id,name', 'jenisSampah:id,nama_jenis']),
        ]);
    }

    private function authorizeOwnerOrAdmin(Request $request, Setoran $setoran): void
    {
        $user = $request->user();

        abort_unless(
            $user->role === 'admin' || $setoran->user_id === $user->id,
            403,
            'Anda tidak dapat melihat setoran milik pengguna lain.'
        );
    }
}