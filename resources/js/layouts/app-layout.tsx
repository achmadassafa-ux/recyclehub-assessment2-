import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
};

export default function AppLayout({ children }: Props) {
    const { auth } = usePage().props as any;
    const user = auth?.user;

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800">
            <header className="bg-emerald-700 text-white shadow">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
                    <Link href="/dashboard" className="text-xl font-bold">
                        RecycleHub
                    </Link>

                    <nav className="flex flex-wrap items-center gap-4 text-sm">
                        <Link href="/dashboard">Dashboard</Link>
                        <Link href="/jenis-sampah">Katalog</Link>
                        <Link href="/setoran">Setoran</Link>
                        <Link href="/profil">Profil</Link>

                        <span className="rounded bg-emerald-900 px-3 py-1">
                            {user?.name} ({user?.role})
                        </span>

                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="rounded bg-white px-3 py-2 font-semibold text-emerald-800"
                        >
                            Logout
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8">
                {children}
            </main>

            <footer className="mt-12 bg-slate-900 px-4 py-5 text-center text-sm text-white">
                RecycleHub — SDG 12: Konsumsi dan Produksi yang Bertanggung Jawab
            </footer>
        </div>
    );
}