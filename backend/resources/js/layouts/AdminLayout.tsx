import { Form, Head, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

interface Props {
    title: string;
    children: ReactNode;
}

const menu = [
    { label: 'Utama', items: [{ title: 'Dashboard', href: '/tio-admin/dashboard', icon: 'dashboard' }] },
    { label: 'Operasional', items: [
        { title: 'Klien', href: '/tio-admin/clients', icon: 'clients' },
        { title: 'Proyek', href: '/tio-admin/projects', icon: 'projects' },
        { title: 'Layanan', href: '/tio-admin/services', icon: 'services' },
    ] },
    { label: 'Keuangan', items: [{ title: 'Invoice', href: '/tio-admin/invoices', icon: 'invoices' }, { title: 'Pembayaran', href: '/tio-admin/payments', icon: 'payments' }] },
    { label: 'Marketing', items: [
        { title: 'Cari Bisnis', href: '/tio-admin/find-businesses', icon: 'search' },
        { title: 'Prospek', href: '/tio-admin/leads', icon: 'leads' },
        { title: 'Template Pesan', href: '/tio-admin/templates', icon: 'messages' },
    ] },
];

function MenuIcon({ name }: { name: string }) {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
        {name === 'dashboard' && <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>}
        {name === 'clients' && <><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5.3a3 3 0 0 1 0 5.4M17 14a5 5 0 0 1 3.5 4.8V20" /></>}
        {name === 'projects' && <><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2h7A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" /><path d="M3 10h18" /></>}
        {name === 'payments' && <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3 10h18M7 15h3" /></>}
        {name === 'invoices' && <><path d="M5 3h14v18l-3-2-4 2-4-2-3 2z" /><path d="M8 8h8M8 12h8M8 16h5" /></>}
        {name === 'services' && <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>}
        {name === 'leads' && <><circle cx="10" cy="8" r="3" /><path d="M4 20v-1a6 6 0 0 1 12 0v1M18 8v6M15 11h6" /></>}
        {name === 'search' && <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" /></>}
        {name === 'messages' && <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h6" /></>}
    </svg>;
}

function Menu({ title, onNavigate }: { title: string; onNavigate?: () => void }) {
    return <div className="space-y-7">{menu.map(group => (
        <section key={group.label} aria-label={group.label}>
            <h2 className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">{group.label}</h2>
            <div className="space-y-1">{group.items.map(item => <Link key={item.href} href={item.href} aria-current={title === item.title ? 'page' : undefined} onClick={onNavigate} className={`relative flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${title === item.title ? 'bg-white/10 text-white before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-blue-300' : 'text-slate-100 hover:bg-white/[0.07] hover:text-white'}`}><MenuIcon name={item.icon} /><span>{item.title}</span></Link>)}</div>
        </section>
    ))}</div>;
}

export default function AdminLayout({ title, children }: Props) {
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
            <Head title={`${title} Admin`} />
            <div className="h-[100dvh] overflow-hidden bg-white text-slate-900 md:flex">
                <aside id="admin-sidebar" inert={!sidebarOpen} className={`${sidebarOpen ? 'md:w-60 md:opacity-100' : 'md:w-0 md:opacity-0'} hidden overflow-hidden bg-[#101f3c] text-white transition-[width,opacity] duration-300 ease-in-out motion-reduce:transition-none md:block md:h-full md:shrink-0`}>
                    <div className="flex h-full w-60 flex-col overflow-hidden">
                    <div className="mb-6 flex h-16 shrink-0 items-center border-b border-white/10 px-5">
                        <div className="flex items-center gap-3">
                            <img src="/favicon.png" alt="" className="h-9 w-9 rounded-lg object-contain" />
                            <span className="font-semibold">Tio Dwi Satrio</span>
                        </div>
                    </div>
                    <nav aria-label="Menu admin" className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-6">
                        <Menu title={title} />
                    </nav>
                    </div>
                </aside>
                <div id="mobile-sidebar" role="dialog" aria-modal="true" aria-label="Menu admin" inert={!mobileOpen} data-open={mobileOpen} className="mobile-menu sidebar-scroll fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#101f3c] text-white md:hidden">
                    <div className="mobile-menu-content">
                    <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                        <div className="flex items-center gap-3">
                            <img src="/favicon.png" alt="" className="h-9 w-9 rounded-lg object-contain" />
                            <span className="font-semibold">Tio Dwi Satrio</span>
                        </div>
                        <button ref={closeButton} type="button" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                        </button>
                    </div>
                    <nav aria-label="Menu admin" className="px-4 py-6">
                        <Menu title={title} onNavigate={() => setMobileOpen(false)} />
                    </nav>
                    </div>
                </div>
                <div className="flex h-full min-w-0 flex-1 flex-col">
                    <header className="grid h-16 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-slate-200 bg-white px-4 sm:px-8">
                        <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} aria-expanded={sidebarOpen} aria-controls="admin-sidebar" aria-label={sidebarOpen ? 'Sembunyikan sidebar' : 'Tampilkan sidebar'} className="hidden h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 md:flex">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <button ref={mobileButton} type="button" onClick={() => setMobileOpen(true)} aria-expanded={mobileOpen} aria-controls="mobile-sidebar" aria-label="Buka menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 md:hidden">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <h1 className="text-center text-base font-semibold">{title}</h1>
                        <Form action="/tio-admin/logout" method="post" className="justify-self-end">
                            {({ processing }) => <button type="submit" disabled={processing} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60">{processing ? 'Keluar...' : 'Keluar'}</button>}
                        </Form>
                    </header>
                    <div id="admin-content" scroll-region="" className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                        <main className="flex-1 p-5 sm:p-8">{children}</main>
                        <footer className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500 sm:px-8">&copy; {new Date().getFullYear()} Tio Dwi Satrio</footer>
                    </div>
                </div>
            </div>
        </>
    );
}
