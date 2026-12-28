import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

type Business = { name: string; category: string; location: string; address: string; contact: string; website: string; osm_url: string };
const categories: Record<string, string> = { cafe: 'Kafe', restaurant: 'Restoran', hotel: 'Hotel', salon: 'Salon', retail: 'Toko pakaian', clinic: 'Klinik' };
const fieldClass = 'mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

async function api<T>(url: string, data: object): Promise<T> {
    const cookie = document.cookie.split('; ').find(value => value.startsWith('XSRF-TOKEN='));
    const token = cookie ? decodeURIComponent(cookie.slice('XSRF-TOKEN='.length)) : '';
    const response = await fetch(url, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-XSRF-TOKEN': token, 'X-Requested-With': 'XMLHttpRequest' }, body: JSON.stringify(data) });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.message || (response.status === 429 ? 'Terlalu banyak permintaan. Coba lagi sebentar.' : 'Permintaan gagal. Coba lagi.'));
    return body as T;
}

export default function FindBusinesses() {
    const [location, setLocation] = useState('');
    const [category, setCategory] = useState('cafe');
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [searched, setSearched] = useState(false);
    const [selected, setSelected] = useState<Business | null>(null);
    const [searching, setSearching] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [error, setError] = useState('');
    const [analysis, setAnalysis] = useState('');
    const [draft, setDraft] = useState('');
    const [includeAI, setIncludeAI] = useState(true);
    const [copied, setCopied] = useState(false);
    const form = useForm({ name: '', contact: '', source: 'OpenStreetMap', business_type: '', location: '', website: '', opportunity: '', channel: '', needs: '', status: 'baru', follow_up_date: '', notes: '' });

    async function search() {
        if (location.trim().length < 2) { setError('Isi nama wilayah minimal 2 karakter.'); return; }
        setSearching(true); setError(''); setSearched(false); setSelected(null); setAnalysis(''); setDraft(''); setBusinesses([]);
        try { const result = await api<{businesses: Business[]}>('/tio-admin/find-businesses/search', { location: location.trim(), category }); setBusinesses(result.businesses); setSearched(true); }
        catch (e) { setError(e instanceof Error ? e.message : 'Pencarian gagal.'); }
        finally { setSearching(false); }
    }
    function choose(item: Business) {
        setSelected(item); setAnalysis(''); setDraft(''); setIncludeAI(true); setError(''); setCopied(false); form.clearErrors();
        form.setData({ name: item.name, contact: item.contact, source: 'OpenStreetMap', business_type: categories[item.category] ?? item.category, location: item.location, website: item.website, opportunity: '', channel: '', needs: '', status: 'baru', follow_up_date: '', notes: [item.address && `Alamat: ${item.address}`, `Sumber: ${item.osm_url}`].filter(Boolean).join('\n') });
    }
    async function analyze() {
        if (!selected) return;
        setAnalyzing(true); setError(''); setAnalysis(''); setDraft(''); setCopied(false);
        try { const result = await api<{analysis: string; draft: string}>('/tio-admin/find-businesses/analyze', { ...selected, name: form.data.name, location: form.data.location, contact: form.data.contact, website: form.data.website }); setAnalysis(result.analysis); setDraft(result.draft); }
        catch (e) { setError(e instanceof Error ? e.message : 'Analisis gagal.'); }
        finally { setAnalyzing(false); }
    }
    function saveLead() {
        const notes = [form.data.notes.trim(), includeAI && analysis.trim() ? `Analisis AI (perlu verifikasi):\n${analysis.trim()}` : '', includeAI && draft.trim() ? `Draf pesan:\n${draft.trim()}` : ''].filter(Boolean).join('\n\n');
        if (Array.from(notes).length > 5000) { setError('Catatan dan hasil AI melebihi 5.000 karakter. Ringkas isinya sebelum menyimpan.'); return; }
        setError('');
        form.transform(data => ({ ...data, notes }));
        form.post('/tio-admin/leads');
    }
    return <AdminLayout title="Cari Bisnis">
        <section className="rounded-xl border border-slate-200 p-5"><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Jenis usaha<select value={category} onChange={e => setCategory(e.target.value)} className={fieldClass}>{Object.entries(categories).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-sm font-medium">Wilayah administratif<input value={location} onChange={e => setLocation(e.target.value)} placeholder="Contoh: Kota Yogyakarta" maxLength={100} className={fieldClass} /></label></div><p className="mt-3 text-xs text-slate-500">Gunakan nama kota atau kabupaten sesuai OpenStreetMap.</p><button type="button" onClick={search} disabled={searching} className="mt-4 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60">{searching ? 'Mencari...' : 'Cari bisnis'}</button></section>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {searched && <section className="mt-6"><h3 className="font-semibold">Hasil pencarian ({businesses.length})</h3>{businesses.length === 0 ? <p className="mt-4 text-sm text-slate-600">Tidak ada hasil. Coba nama wilayah administratif lain atau jenis usaha lain.</p> : <div className="mt-4 grid gap-3 md:grid-cols-2">{businesses.map(item => <button key={item.osm_url} type="button" onClick={() => choose(item)} className={`rounded-lg border p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 ${selected?.osm_url === item.osm_url ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'}`}><span className="block font-medium">{item.name}</span><span className="mt-1 block text-sm text-slate-600">{item.address || item.location}</span><span className="mt-1 block text-xs text-slate-500">{item.contact || 'Kontak tidak tercatat'} · {item.website ? 'Website tercatat' : 'Website tidak tercatat di OpenStreetMap'}</span></button>)}</div>}</section>}
        {selected && <section className="mt-6 rounded-xl border border-slate-200 p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-semibold">Tinjau kandidat</h3></div><a href={selected.osm_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-700">Lihat sumber di OpenStreetMap</a></div><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Nama<input value={form.data.name} onChange={e => form.setData('name', e.target.value)} maxLength={255} className={fieldClass} />{form.errors.name && <span role="alert" className="text-red-700">{form.errors.name}</span>}</label><label className="text-sm font-medium">Kontak<input value={form.data.contact} onChange={e => form.setData('contact', e.target.value)} maxLength={255} className={fieldClass} /></label><label className="text-sm font-medium">Lokasi<input value={form.data.location} onChange={e => form.setData('location', e.target.value)} maxLength={255} className={fieldClass} /></label><label className="text-sm font-medium">Website<input value={form.data.website} onChange={e => form.setData('website', e.target.value)} maxLength={2048} className={fieldClass} /></label></div>
            <button type="button" onClick={analyze} disabled={analyzing || !form.data.name.trim()} className="mt-5 rounded-lg border border-blue-700 px-4 py-2.5 text-sm font-medium text-blue-700 disabled:opacity-60">{analyzing ? 'Membuat analisis...' : 'Analisis dan buat draf dengan AI'}</button><p className="mt-2 text-xs text-slate-500">Data kandidat dikirim ke CommandCode dan menggunakan kuota API.</p>
            {analysis && <div className="mt-5"><label className="text-sm font-medium">Analisis AI — dapat diedit<textarea value={analysis} onChange={e => setAnalysis(e.target.value)} rows={5} className={fieldClass} /></label><label className="mt-4 block text-sm font-medium">Draf pesan — dapat diedit<textarea value={draft} onChange={e => {setDraft(e.target.value); setCopied(false);}} rows={6} className={fieldClass} /></label>{!draft && <p className="mt-2 text-xs text-slate-500">Draf belum terpisah dari hasil AI. Kamu dapat menyalin bagian pesan ke kolom draf.</p>}<p className="mt-2 text-xs text-slate-500">AI tidak memeriksa isi website bisnis.</p><button type="button" disabled={!draft.trim()} onClick={async () => { try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { setCopied(false); } }} className="mt-3 rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-50">{copied ? 'Tersalin' : 'Salin draf'}</button></div>}
            <label className="mt-5 block text-sm font-medium">Peluang yang ingin dicatat<input value={form.data.opportunity} onChange={e => form.setData('opportunity', e.target.value)} maxLength={255} className={fieldClass} /></label><label className="mt-4 block text-sm font-medium">Catatan<textarea value={form.data.notes} onChange={e => form.setData('notes', e.target.value)} maxLength={5000} rows={3} className={fieldClass} /></label>{form.errors.notes && <p role="alert" className="mt-1 text-sm text-red-700">{form.errors.notes}</p>}{analysis && <label className="mt-3 flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={includeAI} onChange={e => setIncludeAI(e.target.checked)} />Simpan hasil AI di catatan prospek</label>}<button type="button" disabled={form.processing || !form.data.name.trim()} onClick={saveLead} className="mt-4 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60">{form.processing ? 'Menyimpan...' : 'Simpan sebagai prospek'}</button><Link href="/tio-admin/leads" className="ml-4 text-sm text-blue-700">Lihat prospek</Link></section>}
        <p className="mt-8 text-xs text-slate-500">Data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap contributors</a>.</p>
    </AdminLayout>;
}
