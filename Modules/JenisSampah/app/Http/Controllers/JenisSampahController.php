<?php

namespace Modules\JenisSampah\Http\Controllers;

use App\Http\Requests\JenisSampahRequest;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\JenisSampah\Models\JenisSampah;

class JenisSampahController extends Controller
{
    public function index(Request $request)
    {
        $query = JenisSampah::query();

        if ($request->filled('q')) {
            $keyword = $request->string('q');
            $query->where(function ($builder) use ($keyword) {
                $builder->where('kode_jenis', 'like', "%{$keyword}%")
                    ->orWhere('nama_jenis', 'like', "%{$keyword}%");
            });
        }

        if ($request->filled('kategori')) {
            $query->where('kategori', $request->kategori);
        }

        return inertia('JenisSampah/Index', [
            'jenisSampahs' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only('q', 'kategori'),
        ]);
    }

    public function store(JenisSampahRequest $request)
    {
        JenisSampah::create($request->validated());

        return back()->with('success', 'Jenis sampah berhasil ditambahkan.');
    }

    public function update(JenisSampahRequest $request, JenisSampah $jenisSampah)
    {
        $jenisSampah->update($request->validated());

        return back()->with('success', 'Jenis sampah berhasil diperbarui.');
    }

    public function destroy(JenisSampah $jenisSampah)
    {
        if ($jenisSampah->setorans()->exists()) {
            return back()->with('error', 'Katalog tidak dapat dihapus karena sudah digunakan transaksi.');
        }

        $jenisSampah->delete();

        return back()->with('success', 'Jenis sampah berhasil dihapus.');
    }
}