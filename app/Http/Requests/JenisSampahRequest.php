<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class JenisSampahRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->role === 'admin';
    }

    public function rules(): array
    {
        $id = $this->route('jenisSampah')?->id;

        return [
            'kode_jenis' => [
                'required',
                'string',
                'max:255',
                Rule::unique('jenis_sampahs', 'kode_jenis')->ignore($id),
            ],
            'nama_jenis' => ['required', 'string', 'max:255'],
            'kategori' => ['required', Rule::in(['Kertas', 'Plastik', 'Logam'])],
            'harga_per_kg' => ['required', 'numeric', 'gt:0'],
            'deskripsi' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'kode_jenis.required' => 'Kode jenis wajib diisi.',
            'kode_jenis.unique' => 'Kode jenis sudah digunakan.',
            'nama_jenis.required' => 'Nama jenis wajib diisi.',
            'kategori.in' => 'Kategori harus Kertas, Plastik, atau Logam.',
            'harga_per_kg.gt' => 'Harga harus lebih dari nol.',
        ];
    }
}