import { Head } from '@inertiajs/react';
import AppLayout from '../../layouts/app-layout';

type Props = {
    user: {
        name: string;
        email: string;
        role: string;
    };
};

export default function Profile({ user }: Props) {
    return (
        <AppLayout>
            <Head title="Profil" />
            <h1 className="mb-6 text-2xl font-bold">Profil Pengguna</h1>

            <div className="max-w-xl rounded-xl bg-white p-6 shadow">
                <p className="mb-3"><b>Nama:</b> {user.name}</p>
                <p className="mb-3"><b>Email:</b> {user.email}</p>
                <p><b>Role:</b> {user.role}</p>
            </div>
        </AppLayout>
    );
}