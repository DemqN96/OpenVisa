'use client';

import { useState, useEffect } from 'react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [form, setForm] = useState({ full_name: '', phone: '', email: '' });
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setStatus('idle');
      setForm({ full_name: '', phone: '', email: '' });
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const params = new URLSearchParams(window.location.search);
      const utmFields = {
        utm_source: params.get('utm_source') ?? undefined,
        utm_medium: params.get('utm_medium') ?? undefined,
        utm_campaign: params.get('utm_campaign') ?? undefined,
        utm_term: params.get('utm_term') ?? undefined,
        utm_content: params.get('utm_content') ?? undefined,
      };
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ...utmFields }),
      });
      if (!res.ok) throw new Error('server error');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
          aria-label="Закрити"
        >
          ✕
        </button>

        {status === 'success' ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-[#0a1628] mb-2">Заявку прийнято!</h3>
            <p className="text-[#8892a4]">Ми зв'яжемося з вами найближчим часом.</p>
            <button
              onClick={onClose}
              className="mt-6 bg-[#c9a84c] text-[#0a1628] font-semibold px-8 py-3 rounded-full hover:bg-[#e2c47e] transition-colors"
            >
              Закрити
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#0a1628] mb-2">Безкоштовна консультація</h2>
            <p className="text-[#8892a4] text-sm mb-6">
              Заповніть форму і ми зв'яжемося з вами протягом 30 хвилин.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0a1628] mb-1.5">
                  Ім'я <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ваше ім'я"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 focus:outline-none focus:border-[#c9a84c] transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a1628] mb-1.5">
                  Телефон <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+38 (0XX) XXX-XX-XX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 focus:outline-none focus:border-[#c9a84c] transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a1628] mb-1.5">
                  Email <span className="text-gray-400 font-normal">(необов'язково)</span>
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 focus:outline-none focus:border-[#c9a84c] transition-colors text-sm"
                />
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm">
                  Щось пішло не так. Спробуйте ще раз або зв'яжіться напряму.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-[#c9a84c] hover:bg-[#e2c47e] disabled:opacity-60 text-[#0a1628] font-bold py-4 rounded-xl transition-colors text-base"
              >
                {status === 'loading' ? 'Відправляємо...' : 'Отримати консультацію'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
