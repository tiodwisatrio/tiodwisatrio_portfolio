import { Form, Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

interface Props {
    name: string;
    email: string;
}

export default function Dashboard({ name, email }: Props) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileButton = useRef<HTMLButtonElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!mobileOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMobileOpen(false);
            if (event.key === 'Tab') {
                const items = document.querySelectorAll<HTMLElement>('#mobile-sidebar button, #mobile-sidebar a[href]');
                const first = items[0];
                const last = items[items.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
                if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
            }
        };
        const closeOnResize = () => { if (window.matchMedia('(min-width: 768px)').matches) setMobileOpen(false); };
        window.addEventListener('keydown', closeOnEscape);
        window.addEventListener('resize', closeOnResize);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', closeOnEscape);
            window.removeEventListener('resize', closeOnResize);
            mobileButton.current?.focus();
        };
    }, [mobileOpen]);

    return (
        <>
            <Head title="Dashboard Admin" />
            <div className="min-h-screen bg-white text-slate-900 md:flex">
                <aside id="admin-sidebar" inert={!sidebarOpen} className={`${sidebarOpen ? 'md:w-60 md:opacity-100' : 'md:w-0 md:opacity-0'} hidden overflow-hidden bg-white transition-[width,opacity] duration-300 ease-in-out motion-reduce:transition-none md:block md:min-h-screen md:shrink-0`}>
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
                <div id="mobile-sidebar" role="dialog" aria-modal="true" aria-label="Menu admin" inert={!mobileOpen} data-open={mobileOpen} className="mobile-menu fixed inset-0 z-50 overflow-y-auto bg-white md:hidden">
                    <div className="mobile-menu-content">
                    <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                        <div className="flex items-center gap-3">
                            <img src="/favicon.png" alt="" className="h-9 w-9 rounded-lg object-contain" />
                            <span className="font-semibold">Tio Dwi Satrio</span>
                        </div>
                        <button ref={closeButton} type="button" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                        </button>
                    </div>
                    <nav aria-label="Menu admin" className="p-4">
                        <Link href="/tio-admin/dashboard" aria-current="page" onClick={() => setMobileOpen(false)} className="block rounded-lg bg-blue-50 px-3 py-3 text-sm font-medium text-blue-700">Dashboard</Link>
                    </nav>
                    </div>
                </div>
                <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                    <header className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-slate-200 bg-white px-4 sm:px-8">
                        <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} aria-expanded={sidebarOpen} aria-controls="admin-sidebar" aria-label={sidebarOpen ? 'Sembunyikan sidebar' : 'Tampilkan sidebar'} className="hidden h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 md:flex">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <button ref={mobileButton} type="button" onClick={() => setMobileOpen(true)} aria-expanded={mobileOpen} aria-controls="mobile-sidebar" aria-label="Buka menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 md:hidden">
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
