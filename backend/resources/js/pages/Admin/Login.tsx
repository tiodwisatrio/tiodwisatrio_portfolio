import { Form, Head } from '@inertiajs/react';

export default function Login() {
    return (
        <>
            <Head title="Masuk Admin" />
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
                <div className="w-full max-w-sm">
                    <div className="mb-3 flex justify-center items-center gap-3">
                        <img src="/favicon.png" alt="" className="h-10 w-10 rounded-lg object-contain" />
                        <span className="text-lg font-semibold text-slate-900">Tio Dwi Satrio</span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Masuk</h1>
                        <p className="mt-2 text-sm text-slate-500">Masukkan email dan kata sandi admin.</p>
                        <Form action="/tio-admin" method="post" className="mt-7 space-y-5">
                            {({ errors, processing }) => (
                                <>
                                    <div>
                                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                                        <input id="email" name="email" type="email" autoComplete="username" autoFocus required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
                                        {errors.email && <p id="email-error" role="alert" className="mt-2 text-sm text-red-600">{errors.email === 'These credentials do not match our records.' ? 'Email atau Password Salah.' : errors.email}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">Kata sandi</label>
                                        <input id="password" name="password" type="password" autoComplete="current-password" required aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined} className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
                                        {errors.password && <p id="password-error" role="alert" className="mt-2 text-sm text-red-600">{errors.password}</p>}
                                    </div>
                                    <button type="submit" disabled={processing} className="h-11 w-full rounded-lg bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-60">{processing ? 'Memproses...' : 'Masuk'}</button>
                                </>
                            )}
                        </Form>
                    </div>
                    {/* <a href="https://tiodev.id" className="mt-6 inline-block text-sm text-slate-500 hover:text-blue-700">Kembali ke Halaman Utama</a> */}
                    <div className="mt-6 flex flex-row items-center justify-center gap-2">
                        <span>Kembali ke</span>
                        <a href="https://tiodev.id" className="text-blue-700 font-semibold hover:text-blue-700">Halaman Utama</a>
                    </div>
                </div>
            </main>
        </>
    );
}
