import { Form, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

type Page = 'invoices' | 'services' | 'leads';
type Item = { id: number; project_id?: number; client_id?: number; number?: string; amount?: number; due_date?: string; expiry_date?: string; cost?: number; name?: string; kind?: string; status: string; contact?: string | null; phone?: string | null; whatsapp?: string | null; instagram?: string | null; email?: string | null; source?: string; needs?: string; follow_up_date?: string; notes?: string; business_type?: string | null; location?: string | null; website?: string | null; opportunity?: string | null; channel?: string | null };
type Activity = { lead_id: number; channel: string; result: string };
type Props = { activities?: Activity[]; today: string; page: Page; mode: 'index' | 'create' | 'edit'; items?: Item[]; editing: Item | null; clients: { id: number; name: string }[]; projects: { id: number; name: string; client_id: number }[] };
const titles: Record<Page,string> = { invoices: 'Invoice', services: 'Layanan', leads: 'Prospek' };
const states: Record<Page, Record<string,string>> = { invoices: { draft:'Draft', terkirim:'Terkirim', lunas:'Lunas', batal:'Batal' }, services: { aktif:'Aktif', selesai:'Selesai', nonaktif:'Nonaktif' }, leads: { baru:'Baru', dihubungi:'Dihubungi', penawaran:'Penawaran', menang:'Menang', hilang:'Hilang' } };
const kinds: Record<string,string> = { domain:'Domain', hosting:'Hosting', maintenance:'Maintenance', lainnya:'Lainnya' };
const input = 'mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';
const money = (value: number) => `Rp ${new Intl.NumberFormat('id-ID').format(value)}`;

export default function Management({ page, mode, items = [], editing, clients, projects, activities = [], today }: Props) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('');
    const [dueOnly, setDueOnly] = useState(false);
    const pageErrors = usePage().props.errors as Record<string, string>;
    const base = `/tio-admin/${page}`;
    const clientName = (id?: number) => clients.find(c => c.id === id)?.name ?? '-';
    const projectName = (id?: number) => projects.find(p => p.id === id)?.name ?? '-';
    const rows = items.filter(item => (!filter || item.status === filter) && (!dueOnly || (item.follow_up_date && item.follow_up_date <= today && !['menang', 'hilang'].includes(item.status))) && [item.name, item.number, item.contact, item.phone, item.whatsapp, item.instagram, item.email, item.source, item.business_type, item.location, item.website, item.opportunity, clientName(item.client_id), projectName(item.project_id)].some(v => v?.toLowerCase().includes(search.toLowerCase())));
    const sources = Array.from(new Set(items.map(item => item.source?.trim()).filter((source): source is string => Boolean(source))));
    const channels: Record<string, string> = { whatsapp: 'WhatsApp', email: 'Email', instagram: 'Instagram', telepon: 'Telepon', langsung: 'Langsung', lainnya: 'Lainnya' };
    return <AdminLayout title={titles[page]}>
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">{mode === 'index' ? titles[page] : `${mode === 'edit' ? 'Ubah' : 'Tambah'} ${titles[page]}`}</h2>{mode === 'index' ? <Link href={`${base}/create`} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white">Tambah {titles[page]}</Link> : <Link href={base} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm">Kembali</Link>}</div>
        {page === 'leads' && mode === 'index' && <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[
            ['Target', items.length],
            ['Sudah dihubungi', new Set(activities.map(a => a.lead_id)).size],
            ['Merespons', new Set(activities.filter(a => ['merespons', 'minta_penawaran', 'menjadi_klien'].includes(a.result)).map(a => a.lead_id)).size],
            ['Minta penawaran', new Set(activities.filter(a => a.result === 'minta_penawaran').map(a => a.lead_id)).size],
            ['Menjadi klien', items.filter(item => item.status === 'menang').length],
        ].map(([label, count]) => <div key={label} className="rounded-lg border border-slate-200 p-4"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-xl font-semibold">{count}</p></div>)}</div>}
        {page === 'leads' && mode === 'index' && <div className="mt-4 grid gap-4 md:grid-cols-2"><section className="rounded-lg border border-slate-200 p-4"><h3 className="text-sm font-semibold">Sumber prospek</h3>{sources.length === 0 ? <p className="mt-2 text-sm text-slate-500">Belum ada sumber tercatat.</p> : <div className="mt-2 space-y-2 text-sm">{sources.map(source => <p key={source} className="flex justify-between gap-3"><span>{source}</span><span className="text-slate-500">{items.filter(item => item.source?.trim() === source).length} prospek · {items.filter(item => item.source?.trim() === source && item.status === 'menang').length} menang</span></p>)}</div>}</section><section className="rounded-lg border border-slate-200 p-4"><h3 className="text-sm font-semibold">Hasil per kanal</h3>{activities.length === 0 ? <p className="mt-2 text-sm text-slate-500">Belum ada outreach tercatat.</p> : <div className="mt-2 space-y-2 text-sm">{Object.entries(channels).filter(([key]) => activities.some(a => a.channel === key)).map(([key, label]) => <p key={key} className="flex justify-between gap-3"><span>{label}</span><span className="text-slate-500">{new Set(activities.filter(a => a.channel === key).map(a => a.lead_id)).size} dihubungi · {new Set(activities.filter(a => a.channel === key && a.result !== 'belum_ada_respons').map(a => a.lead_id)).size} merespons</span></p>)}</div>}</section></div>}
        {page === 'invoices' && <p className="mt-3 text-sm text-slate-500">Status invoice diubah secara manual dan terpisah dari catatan pembayaran.</p>}
        {pageErrors?.delete && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{pageErrors.delete}</p>}
        {mode !== 'index' ? <section className="mt-6 rounded-xl border border-slate-200 p-5"><Form key={`${page}-${editing?.id ?? 'new'}`} action={editing ? `${base}/${editing.id}` : base} method={editing ? 'put' : 'post'} className="grid gap-4 sm:grid-cols-2">{({ errors, processing }) => <>
            {page === 'invoices' && <>
                <Select label="Proyek" name="project_id" value={editing?.project_id} options={projects.map(p => [String(p.id), `${p.name} — ${clientName(p.client_id)}`])} errors={errors} />
                <Field label="Nomor invoice" name="number" value={editing?.number} required errors={errors} />
                <Field label="Jumlah (Rp)" name="amount" value={editing?.amount} type="number" min="1" required errors={errors} />
                <Field label="Jatuh tempo" name="due_date" value={editing?.due_date} type="date" required errors={errors} />
            </>}
            {page === 'services' && <>
                <Select label="Klien" name="client_id" value={editing?.client_id} options={clients.map(c => [String(c.id), c.name])} errors={errors} />
                <Field label="Nama layanan" name="name" value={editing?.name} required errors={errors} />
                <Select label="Jenis" name="kind" value={editing?.kind ?? 'domain'} options={Object.entries(kinds)} errors={errors} />
                <Field label="Tanggal berakhir" name="expiry_date" value={editing?.expiry_date} type="date" required errors={errors} />
                <Field label="Biaya perpanjangan (Rp)" name="cost" value={editing?.cost ?? 0} type="number" min="0" required errors={errors} />
            </>}
            {page === 'leads' && <>
                <Field label="Nama" name="name" value={editing?.name} required errors={errors} />
                <Field label="Kontak lama / lainnya" name="contact" value={editing?.contact} errors={errors} />
                <Field label="Nomor telepon" name="phone" value={editing?.phone} type="tel" errors={errors} />
                <Field label="WhatsApp" name="whatsapp" value={editing?.whatsapp} errors={errors} />
                <Field label="Instagram" name="instagram" value={editing?.instagram} errors={errors} />
                <Field label="Email" name="email" value={editing?.email} type="email" errors={errors} />
                <Field label="Bidang usaha" name="business_type" value={editing?.business_type} errors={errors} />
                <Field label="Lokasi" name="location" value={editing?.location} errors={errors} />
                <Field label="Website saat ini" name="website" value={editing?.website} errors={errors} />
                <Field label="Peluang / alasan ditawari" name="opportunity" value={editing?.opportunity} errors={errors} />
                <SelectOptional label="Rencana kanal" name="channel" value={editing?.channel} options={[["whatsapp","WhatsApp"],["email","Email"],["instagram","Instagram"],["telepon","Telepon"],["langsung","Langsung"],["lainnya","Lainnya"]]} />
                <Field label="Sumber prospek" name="source" value={editing?.source} errors={errors} />
                <Field label="Kebutuhan" name="needs" value={editing?.needs} errors={errors} />
                <Field label="Tanggal follow-up" name="follow_up_date" value={editing?.follow_up_date} type="date" errors={errors} />
            </>}
            <Select label="Status" name="status" value={editing?.status ?? Object.keys(states[page])[0]} options={Object.entries(states[page])} errors={errors} />
            <Field label="Catatan" name="notes" value={editing?.notes} errors={errors} />
            <div className="sm:col-span-2"><button disabled={processing} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60">{processing ? 'Menyimpan...' : 'Simpan'}</button></div>
        </>}</Form></section> : <>
            <div className="mt-6 flex flex-wrap gap-3"><input aria-label="Cari data" placeholder="Cari..." value={search} onChange={e => setSearch(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" /><select aria-label="Filter status" value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option value="">Semua status</option>{Object.entries(states[page]).map(([key,value]) => <option key={key} value={key}>{value}</option>)}</select>{page === 'leads' && <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={dueOnly} onChange={e => setDueOnly(e.target.checked)} />Follow-up hari ini dan terlewat</label>}</div>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50"><tr>{(page === 'invoices' ? ['Nomor','Proyek','Jumlah','Jatuh tempo','Status'] : page === 'services' ? ['Layanan','Klien','Jenis','Berakhir','Status'] : ['Nama','Kontak','Sumber','Follow-up','Status']).map(h => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}<th className="px-4 py-3 font-medium">Aksi</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(item => <tr key={item.id}>
                {page === 'invoices' && <><Cell><Link href={`${base}/${item.id}`} className="font-medium text-blue-700 hover:underline">{item.number}</Link></Cell><Cell>{projectName(item.project_id)}</Cell><Cell>{money(item.amount ?? 0)}</Cell><Cell>{item.due_date}</Cell></>}
                {page === 'services' && <><Cell>{item.name}</Cell><Cell>{clientName(item.client_id)}</Cell><Cell>{kinds[item.kind ?? '']}</Cell><Cell>{item.expiry_date}</Cell></>}
                {page === 'leads' && <><Cell><Link href={`${base}/${item.id}`} className="font-medium text-blue-700 hover:underline">{item.name}</Link></Cell><Cell>{item.phone || item.whatsapp || item.email || item.instagram || item.contact || '-'}</Cell><Cell>{item.source || '-'}</Cell><Cell>{item.follow_up_date || '-'}</Cell></>}
                <Cell>{states[page][item.status]}</Cell><td className="whitespace-nowrap px-4 py-3"><Link href={`${base}/${item.id}/edit`} className="mr-4 text-blue-700">Ubah</Link><button type="button" onClick={() => { if (window.confirm(`Hapus ${titles[page].toLowerCase()} ini?`)) router.delete(`${base}/${item.id}`, { preserveScroll: true }); }} className="text-red-700">Hapus</button></td></tr>)}</tbody></table>{rows.length === 0 && <p className="p-5 text-sm text-slate-500">Tidak ada data.</p>}</div>
        </>}
    </AdminLayout>;
}
function Field({ label,name,value,type='text',min,required,errors }: {label:string; name:string; value?:string|number|null; type?:string; min?:string; required?:boolean; errors:Record<string,string>}) { return <label className="text-sm font-medium text-slate-700">{label}<input name={name} type={type} min={min} required={required} defaultValue={value ?? ''} className={input} />{errors[name] && <span role="alert" className="mt-1 block text-red-700">{errors[name]}</span>}</label>; }
function Select({ label,name,value,options,errors }: {label:string; name:string; value?:string|number|null; options:[string,string][]; errors:Record<string,string>}) {return <label className="text-sm font-medium text-slate-700">{label}<select name={name} required defaultValue={value ?? ''} className={input}><option value="">Pilih {label.toLowerCase()}</option>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>{errors[name] && <span role="alert" className="mt-1 block text-red-700">{errors[name]}</span>}</label>;}
function SelectOptional({ label, name, value, options }: { label:string; name:string; value?:string|null; options:[string,string][] }) { return <label className="text-sm font-medium text-slate-700">{label}<select name={name} defaultValue={value ?? ''} className={input}><option value="">Belum ditentukan</option>{options.map(([key,text]) => <option key={key} value={key}>{text}</option>)}</select></label>; }
function Cell({ children }: { children: React.ReactNode }) { return <td className="px-4 py-3 text-slate-700">{children}</td>; }
