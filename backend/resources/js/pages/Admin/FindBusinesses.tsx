import { Link, useForm } from '@inertiajs/react';
import { type FormEvent, useRef, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

type Place = {
    id: string;
    displayName: { text: string };
    formattedAddress?: string;
    primaryTypeDisplayName?: { text: string };
    attributions?: { provider: string }[];
    sourceUrl?: string;
};

type Analysis = { analysis: string; opportunity: string; next_step: string; draft: string };
type Props = { googlePlacesEnabled: boolean; aiAvailable: boolean };

const suggestions = ['Bengkel motor', 'Katering', 'Klinik gigi', 'Kontraktor'];
const fieldClass = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#002FA7] focus:outline-none focus:ring-1 focus:ring-[#002FA7]';
const primaryButton = 'inline-flex min-h-10 items-center justify-center rounded-md bg-[#002FA7] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-50';
const secondaryButton = 'inline-flex min-h-10 items-center justify-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50';
const panelClass = 'min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-6';
const errorClass = 'rounded-md bg-red-50 p-3 text-sm text-red-800';

function mapsURL(query: string, placeId?: string) {
    const params = new URLSearchParams({ api: '1', query });
    if (placeId) params.set('query_place_id', placeId);
    return 'https://www.google.com/maps/search/?' + params;
}

async function api<T>(url: string, data: object): Promise<T> {
    const cookie = document.cookie.split('; ').find(value => value.startsWith('XSRF-TOKEN='));
    const token = cookie ? decodeURIComponent(cookie.slice('XSRF-TOKEN='.length)) : '';
    const response = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-XSRF-TOKEN': token, 'X-Requested-With': 'XMLHttpRequest' },
        body: JSON.stringify(data),
    });
    const body = await response.json().catch(() => null);
    if (response.status === 429) throw new Error('Batas permintaan tercapai. Coba lagi nanti.');
    if (!response.ok || !body) throw new Error(body?.message || 'Permintaan gagal. Coba lagi.');
    return body as T;
}

export default function FindBusinesses({ googlePlacesEnabled, aiAvailable }: Props) {
    const [query, setQuery] = useState('');
    const [location, setLocation] = useState('');
    const [places, setPlaces] = useState<Place[] | null>(null);
    const [searchedText, setSearchedText] = useState('');
    const [searchedLocation, setSearchedLocation] = useState('');
    const [searching, setSearching] = useState(false);
    const [searchError, setSearchError] = useState('');
    const [reference, setReference] = useState<Place | null>(null);
    const [websiteStatus, setWebsiteStatus] = useState('unknown');
    const [context, setContext] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [analysisError, setAnalysisError] = useState('');
    const [result, setResult] = useState<Analysis | null>(null);
    const [analyzedInput, setAnalyzedInput] = useState('');
    const [includeAI, setIncludeAI] = useState(true);
    const [copied, setCopied] = useState(false);
    const [saveError, setSaveError] = useState('');
    const nameInput = useRef<HTMLInputElement>(null);
    const form = useForm({
        name: '', contact: '', source: '', business_type: '', location: '', website: '',
        opportunity: '', channel: '', status: 'baru', notes: '',
    });

    const searchText = [query.trim(), location.trim()].filter(Boolean).join(' ');
    const canSearch = query.trim().length >= 2 && (googlePlacesEnabled || Boolean(location.trim()));
    const sourceName = googlePlacesEnabled ? 'Google Maps' : 'OpenStreetMap';
    const analysisInput = {
        name: form.data.name.trim(), business_type: form.data.business_type.trim(), location: form.data.location.trim(),
        website: form.data.website.trim(), website_status: form.data.website.trim() ? 'has_website' : websiteStatus,
        channel: form.data.channel, context: context.trim(),
    };
    const analysisIsCurrent = result !== null && analyzedInput === JSON.stringify(analysisInput);

    async function search(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!canSearch || searching) return;
        setSearching(true);
        setSearchError('');
        setPlaces(null);
        try {
            const response = await api<{ businesses: Place[] }>('/tio-admin/find-businesses/search', {
                query: query.trim(), location: location.trim(),
            });
            setPlaces(response.businesses);
            setSearchedText(searchText);
            setSearchedLocation(location.trim());
        } catch (error) {
            setSearchError(error instanceof Error ? error.message : 'Pencarian gagal.');
        } finally {
            setSearching(false);
        }
    }

    async function analyze() {
        if (!aiAvailable || !analysisInput.name || analyzing || form.processing) return;
        setAnalyzing(true);
        setAnalysisError('');
        setCopied(false);
        try {
            const output = await api<Analysis>('/tio-admin/find-businesses/analyze', analysisInput);
            setResult(output);
            setAnalyzedInput(JSON.stringify(analysisInput));
        } catch (error) {
            setAnalysisError(error instanceof Error ? error.message : 'Analisis gagal.');
        } finally {
            setAnalyzing(false);
        }
    }

    function saveLead(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (analyzing || form.processing || !analysisInput.name) return;
        const notes = [form.data.notes.trim()];
        if (reference) notes.push('Referensi ' + sourceName + '\n' + (reference.sourceUrl || mapsURL(analysisInput.name, reference.id)));
        if (includeAI && analysisIsCurrent && result) {
            notes.push(`Analisis AI\n${result.analysis}\n\nLangkah berikutnya\n${result.next_step}`);
            if (result.draft.trim()) notes.push(`Draf pesan\n${result.draft.trim()}`);
        }
        const savedNotes = notes.filter(Boolean).join('\n\n');
        if (Array.from(savedNotes).length > 5000) {
            setSaveError('Catatan dan hasil AI melebihi 5.000 karakter. Ringkas catatan atau draf sebelum menyimpan.');
            return;
        }
        setSaveError('');
        form.transform(data => ({ ...data, name: analysisInput.name, source: reference ? sourceName : data.source, notes: savedNotes }));
        form.post('/tio-admin/leads');
    }

    return (
        <AdminLayout title="Cari Bisnis">
            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <section className={panelClass} aria-labelledby="business-search-heading">
                    <h2 id="business-search-heading" className="text-lg font-semibold">Temukan bisnis</h2>
                    <form onSubmit={search} className="mt-4 grid gap-4">
                        <label className="block text-sm font-medium">
                            Nama, jenis usaha, atau kata kunci
                            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Contoh: katering sehat, studio foto" maxLength={200} className={fieldClass} />
                        </label>
                        <div className="flex flex-wrap gap-2" aria-label="Contoh kata kunci">
                            {suggestions.map(suggestion => (
                                <button key={suggestion} type="button" onClick={() => setQuery(suggestion)} className="rounded border border-slate-200 px-2.5 py-1 text-xs text-slate-700 hover:border-[#002FA7] hover:text-[#002FA7]">
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                        <label className="block text-sm font-medium">
                            Lokasi {googlePlacesEnabled && <span className="font-normal text-slate-500">(opsional)</span>}
                            <input value={location} onChange={e => setLocation(e.target.value)} placeholder={googlePlacesEnabled ? 'Contoh: Dago, Bandung' : 'Contoh: Kota Bandung'} maxLength={150} className={fieldClass} />
                        </label>
                        {!googlePlacesEnabled && <p className="text-xs text-slate-600">Isi satu nama kota, kabupaten, atau kecamatan untuk mencari di OpenStreetMap.</p>}
                        <div className="flex flex-wrap gap-2">
                            <button className={primaryButton} disabled={!canSearch || searching}>{searching ? 'Mencari…' : 'Cari di aplikasi'}</button>
                            <a href={mapsURL(searchText || 'bisnis di sekitar saya')} target="_blank" rel="noopener noreferrer" className={secondaryButton}>Buka Google Maps</a>
                        </div>
                    </form>
                    {searchError && <p role="alert" className={`mt-4 ${errorClass}`}>{searchError}</p>}
                    {searching && <p role="status" className="mt-4 text-sm text-slate-600">Mengambil hasil dari {sourceName}…</p>}
                    {places !== null && (
                        <div className="mt-5 border-t border-slate-200 pt-4">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-sm font-semibold" role="status">{places.length} hasil untuk “{searchedText}”</h3>
                                {googlePlacesEnabled ? (
                                    <a href={mapsURL(searchedText)} target="_blank" rel="noopener noreferrer" translate="no" className="whitespace-nowrap text-xs font-normal text-[#5E5E5E] hover:underline">Google Maps</a>
                                ) : (
                                    <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="text-xs text-slate-600 underline">© OpenStreetMap contributors</a>
                                )}
                            </div>
                            {places.length === 0 ? <p className="mt-3 text-sm text-slate-600">Coba kata kunci yang lebih umum atau tambahkan nama kota.</p> : (
                                <ul className="mt-2 max-h-[30rem] divide-y divide-slate-200 overflow-auto">
                                    {places.map(place => (
                                        <li key={place.id} className="py-3">
                                            <a className="font-medium text-[#002FA7] hover:underline" href={mapsURL(place.sourceUrl ? [place.displayName.text, searchedLocation].filter(Boolean).join(' ') : place.displayName.text, place.sourceUrl ? undefined : place.id)} target="_blank" rel="noopener noreferrer">{place.displayName.text}<span className="sr-only"> di Google Maps</span></a>
                                            {place.primaryTypeDisplayName?.text && <p className="mt-0.5 text-xs font-medium text-slate-700">{place.primaryTypeDisplayName.text}</p>}
                                            {place.formattedAddress && <p className="mt-1 text-sm text-slate-600">{place.formattedAddress}</p>}
                                            {place.attributions?.map(({ provider }, index) => <p key={index} className="mt-1 text-xs text-slate-600">{provider}</p>)}
                                            <button type="button" aria-pressed={reference?.id === place.id} onClick={() => {
                                                setReference(place);
                                                nameInput.current?.focus();
                                            }} className="mt-2 text-sm font-medium text-[#002FA7] hover:underline">{reference?.id === place.id ? 'Referensi dipilih' : 'Pilih sebagai referensi'}</button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </section>

                <section className={panelClass} aria-labelledby="business-lead-heading">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 id="business-lead-heading" className="text-lg font-semibold">Siapkan prospek</h2>
                        <Link href="/tio-admin/leads" className="text-sm font-medium text-[#002FA7] hover:underline">Lihat prospek</Link>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">Isi data yang kamu verifikasi. Catatan kebutuhan membantu AI menyiapkan saran dan pesan yang relevan.</p>
                    {reference && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-900">
                            <a href={reference.sourceUrl || mapsURL(reference.displayName.text, reference.id)} target="_blank" rel="noopener noreferrer" className="hover:underline">Referensi {sourceName} terpilih</a>
                            <button type="button" onClick={() => setReference(null)} className="font-medium hover:underline">Lepas</button>
                        </div>
                    )}
                    <form onSubmit={saveLead} className="mt-4 grid gap-4">
                        <fieldset disabled={analyzing || form.processing} className="grid min-w-0 gap-4 sm:grid-cols-2">
                            <label className="text-sm font-medium">Nama bisnis
                                <input ref={nameInput} required value={form.data.name} onChange={e => form.setData('name', e.target.value)} maxLength={255} className={fieldClass} />
                            </label>
                            <label className="text-sm font-medium">Jenis usaha
                                <input value={form.data.business_type} onChange={e => form.setData('business_type', e.target.value)} maxLength={255} className={fieldClass} />
                            </label>
                            <label className="text-sm font-medium">Lokasi
                                <input value={form.data.location} onChange={e => form.setData('location', e.target.value)} maxLength={255} className={fieldClass} />
                            </label>
                            <label className="text-sm font-medium">Kontak
                                <input value={form.data.contact} onChange={e => form.setData('contact', e.target.value)} maxLength={255} className={fieldClass} />
                            </label>
                            <label className="text-sm font-medium">Website
                                <input value={form.data.website} onChange={e => form.setData('website', e.target.value)} maxLength={2048} className={fieldClass} />
                            </label>
                            <label className="text-sm font-medium">Status website untuk AI
                                <select disabled={Boolean(analysisInput.website)} value={analysisInput.website_status} onChange={e => setWebsiteStatus(e.target.value)} className={fieldClass}>
                                    <option value="unknown">Belum diketahui</option>
                                    <option value="has_website">Sudah punya website</option>
                                    <option value="confirmed_no_website">Sudah dikonfirmasi belum punya</option>
                                </select>
                            </label>
                            <label className="text-sm font-medium">Kanal pendekatan
                                <select value={form.data.channel} onChange={e => form.setData('channel', e.target.value)} className={fieldClass}>
                                    <option value="">Umum</option>
                                    <option value="whatsapp">WhatsApp</option>
                                    <option value="email">Email</option>
                                    <option value="instagram">Instagram</option>
                                </select>
                            </label>
                            <label className="text-sm font-medium sm:col-span-2">Konteks untuk AI
                                <textarea value={context} onChange={e => setContext(e.target.value)} placeholder="Contoh: butuh katalog jasa dan formulir permintaan penawaran" maxLength={1500} rows={2} className={fieldClass} />
                            </label>
                        </fieldset>
                        <div>
                            <button type="button" onClick={analyze} disabled={!aiAvailable || analyzing || form.processing || !analysisInput.name} className={secondaryButton}>
                                {analyzing ? 'Membuat analisis…' : result ? 'Buat ulang dengan AI' : 'Analisis dan buat draf dengan AI'}
                            </button>
                            <p className="mt-2 text-xs text-slate-600">{aiAvailable ? 'AI memakai data dan konteks di atas melalui CommandCode. Kontak dan referensi Maps tidak ikut dikirim.' : 'AI belum aktif. Tambahkan konfigurasi CommandCode di server.'}</p>
                        </div>
                        {analysisError && <p role="alert" className={errorClass}>{analysisError}</p>}
                        {result && (
                            <div className="grid gap-3 rounded-md border border-slate-200 bg-[#F7F7F8] p-4">
                                {!analysisIsCurrent && <p role="status" className="text-sm text-amber-900">Data prospek sudah berubah. Buat ulang analisis agar hasilnya bisa disimpan bersama prospek.</p>}
                                <div>
                                    <h3 className="text-sm font-semibold">Analisis AI</h3>
                                    <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700">{result.analysis}</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold">Langkah berikutnya</h3>
                                    <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700">{result.next_step}</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold">Saran peluang</h3>
                                    <p className="mt-1 break-words text-sm text-slate-700">{result.opportunity}</p>
                                    <button type="button" disabled={!analysisIsCurrent || analyzing || form.processing} onClick={() => form.setData('opportunity', Array.from(result.opportunity).slice(0, 255).join(''))} className="mt-1 text-sm font-medium text-[#002FA7] hover:underline disabled:opacity-50">Pakai saran</button>
                                </div>
                                <label className="text-sm font-medium">Draf pesan
                                    <textarea value={result.draft} onChange={e => { setResult({ ...result, draft: e.target.value }); setCopied(false); }} disabled={analyzing || form.processing} maxLength={5000} rows={6} className={fieldClass} />
                                </label>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button type="button" disabled={!result.draft.trim() || analyzing} onClick={async () => {
                                        try {
                                            await navigator.clipboard.writeText(result.draft);
                                            setCopied(true);
                                        } catch {
                                            setAnalysisError('Draf gagal disalin. Pilih teks di kolom draf untuk menyalinnya.');
                                        }
                                    }} className={secondaryButton}>{copied ? 'Tersalin' : 'Salin draf'}</button>
                                    <label className="flex items-center gap-2 text-sm text-slate-700">
                                        <input type="checkbox" disabled={!analysisIsCurrent || analyzing || form.processing} checked={analysisIsCurrent && includeAI} onChange={e => setIncludeAI(e.target.checked)} /> Simpan hasil AI di catatan prospek
                                    </label>
                                </div>
                            </div>
                        )}
                        <label className="text-sm font-medium">Peluang yang dicatat
                            <input value={form.data.opportunity} onChange={e => form.setData('opportunity', e.target.value)} maxLength={255} className={fieldClass} />
                        </label>
                        <label className="text-sm font-medium">Catatan
                            <textarea value={form.data.notes} onChange={e => form.setData('notes', e.target.value)} maxLength={5000} rows={3} className={fieldClass} />
                        </label>
                        {(saveError || form.hasErrors) && <p role="alert" className={errorClass}>{saveError || Object.values(form.errors).flat().join(' ')}</p>}
                        <div>
                            <button disabled={analyzing || form.processing || !analysisInput.name} className={primaryButton}>{form.processing ? 'Menyimpan…' : 'Simpan sebagai prospek'}</button>
                        </div>
                    </form>
                </section>
            </div>
        </AdminLayout>
    );
}
