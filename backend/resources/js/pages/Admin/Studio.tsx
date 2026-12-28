import { Form, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

type Client = { id: number; name: string; email: string | null; phone: string | null; company: string | null; notes: string | null };
type Project = { id: number; client_id: number; name: string; description: string | null; status: string; price: number; due_date: string | null };
type Payment = { id: number; project_id: number; amount: number; paid_date: string; notes: string | null };
type Page = 'clients' | 'projects' | 'payments';
type Props = { page: Page; mode: 'index' | 'create' | 'edit'; editing: RecordItem | null; clients: Client[]; projects: Project[]; payments: Payment[] };
type RecordItem = Client | Project | Payment;
const labels: Record<Page, string> = { clients: 'Klien', projects: 'Proyek', payments: 'Pembayaran' };
const statusLabels: Record<string, string> = { perencanaan: 'Perencanaan', berjalan: 'Berjalan', selesai: 'Selesai', ditunda: 'Ditunda' };
const money = (value: number) => `Rp ${new Intl.NumberFormat('id-ID').format(value)}`;
const input = 'mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export default function Studio({ page, mode, editing, clients, projects, payments }: Props) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const errors = usePage().props.errors as Record<string, string>;
    const clientName = (id: number) => clients.find(c => c.id === id)?.name ?? '-';
    const projectName = (id: number) => projects.find(p => p.id === id)?.name ?? '-';
    const paid = (id: number) => payments.filter(p => p.project_id === id).reduce((sum, p) => sum + p.amount, 0);
    const current = editing as (Client & Project & Payment) | null;
    const base = `/tio-admin/${page}`;
    const rows = (page === 'clients' ? clients : page === 'projects' ? projects : payments).filter(item => {
        const text = page === 'clients' ? [(item as Client).name, (item as Client).email, (item as Client).phone, (item as Client).company] : page === 'projects' ? [(item as Project).name, clientName((item as Project).client_id)] : [projectName((item as Payment).project_id), (item as Payment).notes];
        const date = page === 'payments' ? (item as Payment).paid_date : '';
        return (page !== 'projects' || !status || (item as Project).status === status) && (page !== 'payments' || ((!fromDate || date >= fromDate) && (!toDate || date <= toDate))) && text.some(value => value?.toLowerCase().includes(search.toLowerCase()));
    });
    const remove = (id: number) => {
        if (window.confirm(`Hapus data ${labels[page].toLowerCase()} ini?`)) router.delete(`${base}/${id}`, { preserveScroll: true });
    };
    return (
        <AdminLayout title={labels[page]}>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div><h2 className="text-xl font-semibold">{mode === 'index' ? labels[page] : `${mode === 'edit' ? 'Ubah' : 'Tambah'} ${labels[page]}`}</h2><p className="mt-1 text-sm text-slate-500">{mode === 'index' ? `Kelola data ${labels[page].toLowerCase()}.` : `Isi data ${labels[page].toLowerCase()}.`}</p></div>
                {mode === 'index' ? <Link href={`${base}/create`} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800">Tambah {labels[page]}</Link> : <Link href={base} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Kembali</Link>}
            </div>
            {errors?.delete && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{errors.delete}</p>}
            {mode !== 'index' && <section className="mt-6 rounded-xl border border-slate-200 p-5">
                
                <Form key={`${page}-${editing?.id ?? 'new'}`} action={editing ? `${base}/${editing.id}` : base} method={editing ? 'put' : 'post'} className="mt-5 grid gap-4 sm:grid-cols-2">
                    {({ errors: formErrors, processing }) => <>
                        {page === 'clients' && <>
                            <Field label="Nama" name="name" value={current?.name} required errors={formErrors} />
                            <Field label="Email" name="email" type="email" value={current?.email} errors={formErrors} />
                            <Field label="Telepon" name="phone" value={current?.phone} errors={formErrors} />
                            <Field label="Perusahaan" name="company" value={current?.company} errors={formErrors} />
                            <Field label="Catatan" name="notes" value={current?.notes} errors={formErrors} />
                        </>}
                        {page === 'projects' && <>
                            <label className="text-sm font-medium text-slate-700">Klien<select name="client_id" required defaultValue={current?.client_id ?? ''} className={input}><option value="">Pilih klien</option>{clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select><ErrorText text={formErrors.client_id} /></label>
                            <Field label="Nama proyek" name="name" value={current?.name} required errors={formErrors} />
                            <label className="text-sm font-medium text-slate-700">Status<select name="status" defaultValue={current?.status ?? 'perencanaan'} className={input}>{Object.entries(statusLabels).map(([key, value]) => <option key={key} value={key}>{value}</option>)}</select><ErrorText text={formErrors.status} /></label>
                            <Field label="Nilai proyek (Rp)" name="price" type="number" min="0" value={current?.price} required errors={formErrors} />
                            <Field label="Target selesai" name="due_date" type="date" value={current?.due_date} errors={formErrors} />
                            <Field label="Deskripsi" name="description" value={current?.description} errors={formErrors} />
                        </>}
                        {page === 'payments' && <>
                            <label className="text-sm font-medium text-slate-700">Proyek<select name="project_id" required defaultValue={current?.project_id ?? ''} className={input}><option value="">Pilih proyek</option>{projects.map(p => <option key={p.id} value={p.id}>{p.name} — {clientName(p.client_id)}</option>)}</select><ErrorText text={formErrors.project_id} /></label>
                            <Field label="Jumlah diterima (Rp)" name="amount" type="number" min="1" value={current?.amount} required errors={formErrors} />
                            <Field label="Tanggal pembayaran" name="paid_date" type="date" value={current?.paid_date} required errors={formErrors} />
                            <Field label="Catatan" name="notes" value={current?.notes} errors={formErrors} />
                        </>}
                        <div className="sm:col-span-2"><button type="submit" disabled={processing} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60">{processing ? 'Menyimpan...' : 'Simpan'}</button></div>
                    </>}
                </Form>
            </section>}
            {mode === 'index' && <><div className="mt-6 flex flex-wrap gap-3"><input aria-label="Cari data" placeholder="Cari..." value={search} onChange={e => setSearch(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />{page === 'projects' && <select aria-label="Filter status" value={status} onChange={e => setStatus(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option value="">Semua status</option>{Object.entries(statusLabels).map(([key,value]) => <option key={key} value={key}>{value}</option>)}</select>}{page === 'payments' && <><label className="text-sm text-slate-600">Dari <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label><label className="text-sm text-slate-600">Sampai <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label></>}</div><div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr>
                    {(page === 'clients' ? ['Nama', 'Kontak', 'Perusahaan'] : page === 'projects' ? ['Proyek', 'Klien', 'Status', 'Target selesai', 'Nilai / diterima'] : ['Proyek', 'Tanggal', 'Jumlah', 'Catatan']).map(h => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}<th className="px-4 py-3 font-medium">Aksi</th>
                </tr></thead><tbody className="divide-y divide-slate-100">
                    {rows.map(item => <tr key={item.id}>
                        {page === 'clients' && <><Cell>{(item as Client).name}</Cell><Cell>{(item as Client).email || (item as Client).phone || '-'}</Cell><Cell>{(item as Client).company || '-'}</Cell></>}
                        {page === 'projects' && <><Cell><Link href={`/tio-admin/projects/${item.id}`} className="font-medium text-blue-700 hover:underline">{(item as Project).name}</Link></Cell><Cell>{clientName((item as Project).client_id)}</Cell><Cell>{statusLabels[(item as Project).status]}</Cell><Cell>{(item as Project).due_date || '-'}</Cell><Cell>{money((item as Project).price)} / {money(paid(item.id))}</Cell></>}
                        {page === 'payments' && <><Cell>{projectName((item as Payment).project_id)}</Cell><Cell>{(item as Payment).paid_date}</Cell><Cell>{money((item as Payment).amount)}</Cell><Cell>{(item as Payment).notes || '-'}</Cell></>}
                        <td className="whitespace-nowrap px-4 py-3"><Link href={`${base}/${item.id}/edit`} className="mr-4 text-blue-700">Ubah</Link><button type="button" onClick={() => remove(item.id)} className="text-red-700">Hapus</button></td>
                    </tr>)}
                </tbody></table>
                {rows.length === 0 && <p className="p-5 text-sm text-slate-500">Tidak ada data {labels[page].toLowerCase()}.</p>}
            </div></>}
        </AdminLayout>
    );
}
function Field({ label, name, value, type = 'text', min, required, errors }: { label: string; name: string; value?: string | number | null; type?: string; min?: string; required?: boolean; errors: Record<string, string> }) {
    return <label className="text-sm font-medium text-slate-700">{label}<input name={name} type={type} min={min} required={required} defaultValue={value ?? ''} className={input} /><ErrorText text={errors[name]} /></label>;
}
function ErrorText({ text }: { text?: string }) { return text ? <span role="alert" className="mt-1 block text-sm text-red-600">{text}</span> : null; }
function Cell({ children }: { children: React.ReactNode }) { return <td className="px-4 py-3 text-slate-700">{children}</td>; }
