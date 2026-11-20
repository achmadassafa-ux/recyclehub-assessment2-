<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SetoranRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->role === 'nasabah';
    }

    public function rules(): array
    {
        return [
            'jenis_sampah_id' => ['required', 'integer', 'exists:jenis_sampahs,id'],
            'berat_kg' => ['required', 'numeric', 'gt:0', 'decimal:0,2'],
            'tanggal_setor' => ['required', 'date'],
            'catatan' => ['required', 'string'],
            'foto_bukti' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'jenis_sampah_id.required' => 'Jenis sampah wajib dipilih.',
            'jenis_sampah_id.exists' => 'Jenis sampah tidak ditemukan.',
            'berat_kg.gt' => 'Berat harus lebih dari nol.',
            'berat_kg.decimal' => 'Berat maksimal dua angka desimal.',
            'tanggal_setor.required' => 'Tanggal setor wajib diisi.',
            'catatan.required' => 'Catatan wajib diisi.',
            'foto_bukti.image' => 'File harus berupa gambar.',
            'foto_bukti.mimes' => 'Format foto harus JPG, JPEG, atau PNG.',
            'foto_bukti.max' => 'Ukuran foto maksimal 2 MB.',
        ];
    }
}