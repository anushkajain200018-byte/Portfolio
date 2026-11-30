'use client';

import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

// Brevo sign-up form "Rebirth Club website signup" -> list "Rebirth Club"
const BREVO_FORM_URL =
    'https://cf0f7e13.sibforms.com/serve/MUIFANWiEX6G8MaDR5erzBGFK2hhuZXYTp6WkWhMuXCWYxHF6zlmnuv1KGRlgm5s3YvlhFRnia39pDQ6QT8agmSvqrC1aLHBYmvoVQXa7BzOd23olkkXrrv9sBmSKMC44bVeCEZZtDlmI3NaFz-w8h-iMehJuxWDiTN_ICM-vfh5A1FzLFnrjgU__cD9UOrzg9c44zK8uBchVUdm';

export default function EmailSignup() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle | sending | done | error

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setStatus('error');
            return;
        }
        setStatus('sending');
        const body = new FormData();
        body.append('EMAIL', email);
        body.append('email_address_check', '');
        body.append('locale', 'en');
        try {
            await fetch(BREVO_FORM_URL, { method: 'POST', mode: 'no-cors', body });
            setStatus('done');
            setEmail('');
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="newsletter" aria-label="Get Anushka's Rebirth notes by email" className="bg-white py-12 md:py-16 scroll-mt-16">
            <div className="container mx-auto px-6">
                <div className="max-w-2xl mx-auto text-center rounded-3xl border border-anushka-100 bg-gradient-to-br from-anushka-50 via-rose-50 to-cream p-8 md:p-10 shadow-sm">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-anushka-600 shadow">
                        <Mail className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold font-serif bg-gradient-to-r from-anushka-700 to-rose-700 bg-clip-text text-transparent mb-2">
                        Get my Rebirth notes in your inbox
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Short, honest notes on confidence, healing and becoming your highest self. Free, and you can unsubscribe anytime.
                    </p>

                    {status === 'done' ? (
                        <p className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-anushka-700 shadow" role="status">
                            <Check className="h-5 w-5" aria-hidden="true" />
                            You&apos;re in 🤍 Your first Rebirth note is on its way.
                        </p>
                    ) : (
                        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" noValidate>
                            <label htmlFor="newsletter-email" className="sr-only">Your email</label>
                            <input
                                id="newsletter-email"
                                type="email"
                                name="EMAIL"
                                required
                                autoComplete="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }}
                                className="flex-1 rounded-full border-2 border-anushka-200 bg-white px-5 py-3 text-gray-800 placeholder:text-gray-400 focus:border-anushka-500 focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-anushka-500 to-rose-500 px-7 py-3 font-semibold text-white transition-all hover:from-anushka-600 hover:to-rose-600 disabled:opacity-60"
                            >
                                {status === 'sending' ? 'Joining…' : 'Join free'}
                            </button>
                        </form>
                    )}
                    {status === 'error' && (
                        <p className="mt-3 text-sm text-rose-600" role="alert">Please enter a valid email address.</p>
                    )}
                </div>
            </div>
        </section>
    );
}
