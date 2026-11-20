import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import AppLayout from '../../layouts/app-layout';

type Item = {
    id: number;
    kode_jenis: string;
    nama_jenis: string;
    kategori: string;
    harga_per_kg: string;
    deskripsi: string | null;
};

type Props = {
    jenisSampahs: {
        data: Item[];
        links: any[];
    };
    filters: {
        q?: string;
        kategori?: string;
    };
};

export default function Index({ jenisSampahs, filters }: Props) {
    const form = useForm({
        id: 0,
        kode_jenis: '',
        nama_jenis: '',
        kategori: 'Kertas',
        harga_per_kg: '',
        deskripsi: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();

        if (form.data.id) {
            form.put(`/jenis-sampah/${form.data.id}`, {
                onSuccess: () => form.reset(),
            });
        } else {
            form.post('/jenis-sampah', {
                onSuccess: () => form.reset(),
            });
        }
    }

    function edit(item: Item) {
        form.setData({
            id: item.id,
            kode_jenis: item.kode_jenis,
            nama_jenis: item.nama_jenis,
            kategori: item.kategori,
            harga_per_kg: item.harga_per_kg,
            deskripsi: item.deskripsi ?? '',
        });
    }

    function remove(id: number) {
        if (confirm('Yakin ingin menghapus katalog ini?')) {
            router.delete(`/jenis-sampah/${id}`);
        }
    }

    function search(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        router.get('/jenis-sampah', {
            q: data.get('q'),
            kategori: data.get('kategori'),
        }, { preserveState: true });
    }

    return (
        <AppLayout>
            <Head title="Katalog Jenis Sampah" />
            <h1 className="mb-6 text-2xl font-bold">Katalog Jenis Sampah</h1>

            <form onSubmit={search} className="mb-5 flex flex-wrap gap-2 rounded-xl bg-white p-4 shadow">
                <input name="q" defaultValue={filters.q} placeholder="Cari kode atau nama"
                    className="rounded border p-2" />
                <select name="kategori" defaultValue={filters.kategori ?? ''}
                    className="rounded border p-2">
                    <option value="">Semua kategori</option>
                    <option value="Kertas">Kertas</option>
                    <option value="Plastik">Plastik</option>
                    <option value="Logam">Logam</option>
                </select>
                <button className="rounded bg-emerald-700 px-4 py-2 text-white">Cari</button>
            </form>

            <div className="mb-6 rounded-xl bg-white p-5 shadow">
                <h2 className="mb-4 font-semibold">{form.data.id ? 'Edit Katalog' : 'Tambah Katalog'}</h2>
                <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
                    <input placeholder="Kode jenis" value={form.data.kode_jenis}
                        onChange={e => form.setData('kode_jenis', e.target.value)}
                        className="rounded border p-2" />
                    <input placeholder="Nama jenis" value={form.data.nama_jenis}
                        onChange={e => form.setData('nama_jenis', e.target.value)}
                        className="rounded border p-2" />
                    <select value={form.data.kategori}
                        onChange={e => form.setData('kategori', e.target.value)}
                        className="rounded border p-2">
                        <option>Kertas</option><option>Plastik</option><option>Logam</option>
                    </select>
                    <input type="number" step="0.01" placeholder="Harga per kg"
                        value={form.data.harga_per_kg}
                        onChange={e => form.setData('harga_per_kg', e.target.value)}
                        className="rounded border p-2" />
                    <textarea placeholder="Deskripsi" value={form.data.deskripsi}
                        onChange={e => form.setData('deskripsi', e.target.value)}
                        className="rounded border p-2 md:col-span-2" />
                    <div className="flex gap-2">
                        <button disabled={form.processing}
                            className="rounded bg-emerald-700 px-4 py-2 text-white disabled:opacity-50">
                            {form.processing ? 'Menyimpan...' : 'Simpan'}
                        </button>
                        <button type="button" onClick={() => form.reset()}
                            className="rounded bg-slate-200 px-4 py-2">Reset</button>
                    </div>
                    {Object.values(form.errors).map((error, i) =>
                        <p key={i} className="text-sm text-red-600 md:col-span-2">{error}</p>
                    )}
                </form>
            </div>

            <div className="overflow-x-auto rounded-xl bg-white p-4 shadow">
                <table className="w-full min-w-[700px] text-left text-sm">
                    <thead><tr className="border-b">
                        <th className="p-2">Kode</th><th className="p-2">Nama</th>
                        <th className="p-2">Kategori</th><th className="p-2">Harga/kg</th>
                        <th className="p-2">Aksi</th>
                    </tr></thead>
                    <tbody>
                        {jenisSampahs.data.length === 0 ? (
                            <tr><td colSpan={5} className="p-4 text-center">Belum ada data.</td></tr>
                        ) : jenisSampahs.data.map(item => (
                            <tr key={item.id} className="border-b">
                                <td className="p-2">{item.kode_jenis}</td>
                                <td className="p-2">{item.nama_jenis}</td>
                                <td className="p-2">{item.kategori}</td>
                                <td className="p-2">Rp {Number(item.harga_per_kg).toLocaleString('id-ID')}</td>
                                <td className="flex gap-2 p-2">
                                    <button onClick={() => edit(item)} className="text-blue-700">Edit</button>
                                    <button onClick={() => remove(item.id)} className="text-red-700">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}