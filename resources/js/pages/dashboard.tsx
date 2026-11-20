import { Head } from '@inertiajs/react';
import AppLayout from '../layouts/app-layout';

type Props = {
    role: string;
    jumlahKatalog?: number;
    jumlahMenunggu?: number;
    totalBeratTerverifikasi?: number;
    jumlahSetoran?: number;
    setorans?: any[];
};

export default function Dashboard(props: Props) {
    return (
        <AppLayout>
            <Head title="Dashboard" />
            <h1 className="mb-6 text-2xl font-bold">Dashboard RecycleHub</h1>

            {props.role === 'admin' ? (
                <div className="grid gap-4 md:grid-cols-3">
                    <Card title="Jumlah Katalog" value={props.jumlahKatalog ?? 0} />
                    <Card title="Setoran Menunggu" value={props.jumlahMenunggu ?? 0} />
                    <Card title="Berat Terverifikasi" value={`${props.totalBeratTerverifikasi ?? 0} kg`} />
                </div>
            ) : (
                <>
                    <Card title="Jumlah Setoran Saya" value={props.jumlahSetoran ?? 0} />
                    <h2 className="mb-3 mt-8 text-lg font-semibold">Setoran Terbaru</h2>
                    <div className="overflow-x-auto rounded-xl bg-white p-4 shadow">
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-2">Jenis</th>
                                    <th className="p-2">Berat</th>
                                    <th className="p-2">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(props.setorans ?? []).map((item) => (
                                    <tr key={item.id} className="border-b">
                                        <td className="p-2">{item.jenis_sampah?.nama_jenis}</td>
                                        <td className="p-2">{item.berat_kg} kg</td>
                                        <td className="p-2">{item.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </AppLayout>
    );
}

function Card({ title, value }: { title: string; value: string | number }) {
    return (
        <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-emerald-700">{value}</p>
        </div>
    );
}