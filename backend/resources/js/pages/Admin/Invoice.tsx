import { Head, Link } from '@inertiajs/react';

type Props = {
    invoice: { number: string; amount: number; due_date: string; status: string; notes: string | null };
    project: { name: string };
    client: { name: string; company: string | null; email: string | null };
};
const labels: Record<string, string> = { draft: 'Draft', terkirim: 'Terkirim', lunas: 'Lunas', batal: 'Batal' };
export default function Invoice({ invoice, project, client }: Props) {
    return <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 print:bg-white print:p-0">
        <Head title={`Invoice ${invoice.number}`} />
        <div className="mx-auto mb-4 flex max-w-3xl items-center justify-between print:hidden"><Link href="/tio-admin/invoices" className="text-sm text-blue-700">Kembali ke invoice</Link><button type="button" onClick={() => window.print()} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white">Cetak / simpan PDF</button></div>
        <main className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 sm:p-10 print:rounded-none print:border-0">
            <div className="flex flex-wrap justify-between gap-5 border-b border-slate-200 pb-6"><div><p className="text-lg font-semibold">Tio Dwi Satrio</p><p className="mt-1 text-sm text-slate-500">tiodev.id</p></div><div className="sm:text-right"><h1 className="text-2xl font-semibold">Invoice</h1><p className="mt-1 text-sm">{invoice.number}</p><p className="mt-1 text-sm text-slate-500">{labels[invoice.status]}</p></div></div>
            <div className="grid gap-5 py-6 text-sm sm:grid-cols-2"><div><p className="text-slate-500">Ditagihkan kepada</p><p className="mt-2 font-medium">{client.name}</p>{client.company && <p>{client.company}</p>}{client.email && <p>{client.email}</p>}</div><div><p className="text-slate-500">Jatuh tempo</p><p className="mt-2 font-medium">{invoice.due_date}</p></div></div>
            <table className="w-full text-left text-sm"><thead className="border-y border-slate-200 text-slate-500"><tr><th className="py-3 font-medium">Proyek</th><th className="py-3 text-right font-medium">Jumlah</th></tr></thead><tbody><tr><td className="py-4">{project.name}</td><td className="py-4 text-right">Rp {new Intl.NumberFormat('id-ID').format(invoice.amount)}</td></tr></tbody></table>
            <div className="border-t border-slate-200 pt-4 text-right font-semibold">Total: Rp {new Intl.NumberFormat('id-ID').format(invoice.amount)}</div>
            {invoice.notes && <div className="mt-8 text-sm"><p className="font-medium">Catatan</p><p className="mt-2 whitespace-pre-wrap text-slate-600">{invoice.notes}</p></div>}
        </main>
    </div>;
}
