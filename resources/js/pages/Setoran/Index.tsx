import { Head, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import AppLayout from '../../layouts/app-layout';

type Jenis = { id: number; nama_jenis: string; harga_per_kg: string };
type Setoran = {
    id: number;
    user_id: number;
    jenis_sampah_id: number;
    berat_kg: string;
    tanggal_setor: string;
    catatan: string;
    status: string;
    foto_bukti: string | null;
    harga_saat_setor: string;
    total_nilai: string;
    user?: { name: string };
    jenis_sampah?: { nama_jenis: string };
};

type Props = {
    setorans: Setoran[];
    jenisSampahs: Jenis[];
    isAdmin: boolean;
};

export default function Index({ setorans: initial, jenisSampahs, isAdmin }: Props) {
    const [rows, setRows] = useState(initial);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [editing, setEditing] = useState<number | null>(null);

    const [form, setForm] = useState({
        jenis_sampah_id: '',
        berat_kg: '',
        tanggal_setor: '',
        catatan: '',
        foto_bukti: null as File | null,
    });

    const { csrf_token } = usePage().props as any;

    function resetForm() {
        setEditing(null);
        setForm({
            jenis_sampah_id: '',
            berat_kg: '',
            tanggal_setor: '',
            catatan: '',
            foto_bukti: null,
        });
        setErrors({});
    }

    async function submit(e: FormEvent) {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setErrors({});

        const body = new FormData();
        body.append('jenis_sampah_id', form.jenis_sampah_id);
        body.append('berat_kg', form.berat_kg);
        body.append('tanggal_setor', form.tanggal_setor);
        body.append('catatan', form.catatan);
        if (form.foto_bukti) body.append('foto_bukti', form.foto_bukti);

        const url = editing ? `/setoran/${editing}/update` : '/setoran';

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': csrf_token ?? document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '',
                    'Accept': 'application/json',
                },
                body,
            });

            const result = await response.json();

            if (response.status === 422) {
                setErrors(result.errors ?? {});
                return;
            }

            if (response.status === 403) {
                setMessage(result.message ?? 'Akses ditolak.');
                return;
            }

            if (!response.ok) {
                throw new Error(result.message ?? 'Terjadi kesalahan.');
            }

            if (editing) {
                setRows(old => old.map(row => row.id === result.data.id ? result.data : row));
            } else {
                setRows(old => [result.data, ...old]);
            }

            setMessage(result.message);
            resetForm();
        } catch (error: any) {
            setMessage(error.message ?? 'Gagal menghubungi server.');
        } finally {
            setLoading(false);
        }
    }

    function startEdit(row: Setoran) {
        setEditing(row.id);
        setForm({
            jenis_sampah_id: String(row.jenis_sampah_id),
            berat_kg: String(row.berat_kg),
            tanggal_setor: row.tanggal_setor.substring(0, 10),
            catatan: row.catatan,
            foto_bukti: null,
        });
        setErrors({});
    }

    async function remove(id: number) {
        if (!confirm('Yakin ingin menghapus setoran ini?')) return;

        setLoading(true);
        try {
            const response = await fetch(`/setoran/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': csrf_token ?? '',
                    'Accept': 'application/json',
                },
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message ?? 'Gagal menghapus data.');

            setRows(old => old.filter(row => row.id !== id));
            setMessage(result.message);
        } catch (error: any) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function decide(id: number, status: 'Diverifikasi' | 'Ditolak') {
        setLoading(true);
        try {
            const response = await fetch(`/setoran/${id}/decision`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf_token ?? '',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ status }),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message ?? 'Keputusan gagal.');

            setRows(old => old.map(row => row.id === id ? result.data : row));
            setMessage(result.message);
        } catch (error: any) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <AppLayout>
            <Head title="Setoran" />
            <h1 className="mb-6 text-2xl font-bold">Data Setoran</h1>

            {message && <div className="mb-4 rounded bg-emerald-100 p-3">{message}</div>}

            {!isAdmin && (
                <form onSubmit={submit} className="mb-6 grid gap-3 rounded-xl bg-white p-5 shadow md:grid-cols-2">
                    <h2 className="font-semibold md:col-span-2">{editing ? 'Edit Setoran' : 'Tambah Setoran'}</h2>

                    <select required value={form.jenis_sampah_id}
                        onChange={e => setForm({ ...form, jenis_sampah_id: e.target.value })}
                        className="rounded border p-2">
                        <option value="">Pilih jenis sampah</option>
                        {jenisSampahs.map(j => <option key={j.id} value={j.id}>{j.nama_jenis}</option>)}
                    </select>

                    <input required type="number" min="0.01" step="0.01" placeholder="Berat (kg)"
                        value={form.berat_kg}
                        onChange={e => setForm({ ...form, berat_kg: e.target.value })}
                        className="rounded border p-2" />

                    <input required type="date" value={form.tanggal_setor}
                        onChange={e => setForm({ ...form, tanggal_setor: e.target.value })}
                        className="rounded border p-2" />

                    <input required placeholder="Catatan" value={form.catatan}
                        onChange={e => setForm({ ...form, catatan: e.target.value })}
                        className="rounded border p-2" />

                    <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                        onChange={e => setForm({ ...form, foto_bukti: e.target.files?.[0] ?? null })}
                        className="rounded border p-2 md:col-span-2" />

                    {Object.entries(errors).map(([key, values]) => (
                        <p key={key} className="text-sm text-red-600 md:col-span-2">
                            {values.join(', ')}
                        </p>
                    ))}

                    <div className="flex gap-2 md:col-span-2">
                        <button disabled={loading}
                            className="rounded bg-emerald-700 px-4 py-2 text-white disabled:opacity-50">
                            {loading ? 'Memproses...' : 'Simpan'}
                        </button>
                        <button type="button" onClick={resetForm}
                            className="rounded bg-slate-200 px-4 py-2">Batal</button>
                    </div>
                </form>
            )}

            <div className="overflow-x-auto rounded-xl bg-white p-4 shadow">
                <table className="w-full min-w-[850px] text-left text-sm">
                    <thead><tr className="border-b">
                        {isAdmin && <th className="p-2">Nasabah</th>}
                        <th className="p-2">Jenis</th><th className="p-2">Berat</th>
                        <th className="p-2">Harga/kg</th><th className="p-2">Total</th>
                        <th className="p-2">Status</th><th className="p-2">Bukti</th><th className="p-2">Aksi</th>
                    </tr></thead>
                    <tbody>
                        {rows.length === 0 ? (
                            <tr><td colSpan={8} className="p-5 text-center">Belum ada setoran.</td></tr>
                        ) : rows.map(row => (
                            <tr key={row.id} className="border-b">
                                {isAdmin && <td className="p-2">{row.user?.name}</td>}
                                <td className="p-2">{row.jenis_sampah?.nama_jenis}</td>
                                <td className="p-2">{row.berat_kg} kg</td>
                                <td className="p-2">Rp {Number(row.harga_saat_setor).toLocaleString('id-ID')}</td>
                                <td className="p-2">Rp {Number(row.total_nilai).toLocaleString('id-ID')}</td>
                                <td className="p-2">{row.status}</td>
                                <td className="p-2">
                                    {row.foto_bukti && <a target="_blank" href={`/storage/${row.foto_bukti}`} className="text-blue-700">Lihat Bukti</a>}
                                </td>
                                <td className="space-x-2 p-2">
                                    {!isAdmin && row.status === 'Menunggu' && (
                                        <button onClick={() => startEdit(row)} className="text-blue-700">Edit</button>
                                    )}
                                    {(isAdmin || row.status === 'Menunggu') && (
                                        <button onClick={() => remove(row.id)} className="text-red-700">Hapus</button>
                                    )}
                                    {isAdmin && row.status === 'Menunggu' && (
                                        <>
                                            <button onClick={() => decide(row.id, 'Diverifikasi')} className="text-emerald-700">Verifikasi</button>
                                            <button onClick={() => decide(row.id, 'Ditolak')} className="text-red-700">Tolak</button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}