import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';

interface Props {
    name: string;
    email: string;
}

export default function Dashboard({ name, email }: Props) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <>
            <Head title="Dashboard Admin" />
            <div className="min-h-screen bg-white text-slate-900 md:flex">
                <aside id="admin-sidebar" inert={!sidebarOpen} className={`${sidebarOpen ? 'grid grid-rows-[1fr] opacity-100 md:w-60' : 'grid grid-rows-[0fr] opacity-0 md:w-0'} overflow-hidden bg-white transition-[grid-template-rows,width,opacity] duration-300 ease-in-out motion-reduce:transition-none md:block md:min-h-screen md:shrink-0`}>
                    <div className="min-h-0 overflow-hidden border-slate-200 md:min-h-screen md:w-60 md:border-r">
                    <div className="flex h-16 items-center px-5">
                        <div className="flex items-center gap-3">
                            <img src="/favicon.png" alt="" className="h-9 w-9 rounded-lg object-contain" />
                            <span className="font-semibold">Tio Dwi Satrio</span>
                        </div>
                    </div>
                    <nav aria-label="Menu admin" className="px-3 pb-4">
                        <Link href="/tio-admin/dashboard" aria-current="page" className="block rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-medium text-blue-700">Dashboard</Link>
                    </nav>
                    </div>
                </aside>
                <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                    <header className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-slate-200 bg-white px-4 sm:px-8">
                        <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} aria-expanded={sidebarOpen} aria-controls="admin-sidebar" aria-label={sidebarOpen ? 'Sembunyikan sidebar' : 'Tampilkan sidebar'} className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <h1 className="text-center text-base font-semibold">Dashboard</h1>
                        <Form action="/tio-admin/logout" method="post" className="justify-self-end">
                            {({ processing }) => <button type="submit" disabled={processing} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60">{processing ? 'Keluar...' : 'Keluar'}</button>}
                        </Form>
                    </header>
                    <main className="flex-1 p-5 sm:p-8">
                        <h2 className="text-xl font-semibold">Selamat datang, {name}</h2>
                        <p className="mt-2 text-sm text-slate-500">Anda masuk sebagai {email}.</p>
                    </main>
                    <footer className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500 sm:px-8">&copy; {new Date().getFullYear()} Tio Dwi Satrio</footer>
                </div>
            </div>
        </>
    );
}
