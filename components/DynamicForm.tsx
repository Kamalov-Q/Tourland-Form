"use client";

import { useState, useEffect, useCallback } from "react";
import { getPublicForm, submitForm } from "@/lib/api";
import { FormTemplate } from "@/lib/types";
import { FormField } from "@/components/FormField";
import { Loader2, CheckCircle2, MapPin, AlertTriangle } from "lucide-react";

interface Props {
  formId: string;
}

export function DynamicForm({ formId }: Props) {
  const [form, setForm] = useState<FormTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getPublicForm(formId);
      setForm(data);
    } catch {
      setError("Forma topilmadi yoki muddati o'tgan.");
    } finally {
      setLoading(false);
    }
  }, [formId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    for (const f of form.fields) {
      if (f.required) {
        const val = values[f.label];
        if (Array.isArray(val) ? val.length === 0 : !(val as string)?.trim()) {
          showToast(`"${f.label}" maydonini to'ldiring`);
          return;
        }
      }
    }

    setSubmitting(true);
    try {
      await submitForm(form.id, values);
      setSubmitted(true);
    } catch (err: unknown) {
      showToast(
        err instanceof Error ? err.message : "Xatolik yuz berdi. Qayta urinib ko'ring."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[var(--primary)]" />
          <p className="text-[var(--muted)] text-sm font-medium">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  // Not found
  if (error || !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
        <div className="max-w-sm w-full text-center bg-[var(--card)] rounded-3xl border border-[var(--border)] p-10 shadow-2xl">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-xl font-bold text-[var(--foreground)] mb-2">Forma topilmadi</h1>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            {error || "Havola noto'g'ri yoki forma arxivlangan bo'lishi mumkin."}
          </p>
        </div>
      </div>
    );
  }

  // Success
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
        <div className="max-w-sm w-full text-center bg-[var(--card)] rounded-3xl border border-[var(--border)] p-10 shadow-2xl animate-in">
          <div className="w-20 h-20 bg-emerald-500/15 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-black text-[var(--foreground)] mb-3">Rahmat!</h1>
          <p className="text-[var(--muted)] leading-relaxed">
            Ma&apos;lumotlaringiz qabul qilindi.<br />Tez orada siz bilan bog&apos;lanamiz.
          </p>
          <div className="mt-8 flex items-center justify-center gap-2 text-[var(--muted)] text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>Tourland</span>
          </div>
        </div>
      </div>
    );
  }

  // Main form
  return (
    <div className="min-h-screen bg-[var(--bg)] py-12 px-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] bg-[var(--primary)] opacity-10 rounded-full blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[var(--accent)] opacity-10 rounded-full blur-[100px]" />

      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[var(--foreground)] text-[var(--bg)] px-5 py-3 rounded-2xl shadow-2xl text-sm font-semibold animate-in">
          {toastMsg}
        </div>
      )}

      <div className="max-w-xl mx-auto relative">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg shadow-[var(--primary)]/30">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-[var(--foreground)] font-black text-xl tracking-tight">Tourland</span>
          </div>
          <h1 className="text-3xl font-black text-[var(--foreground)] mb-2 leading-tight">{form.title}</h1>
          <p className="text-[var(--muted)] text-sm">Quyidagi formani to&apos;ldiring</p>
        </div>

        {/* Card */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-3xl shadow-2xl shadow-black/20 overflow-hidden">
          <div className="h-1 w-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--primary)] bg-[length:200%_100%] animate-shimmer" />
          <form onSubmit={handleSubmit} className="p-7 md:p-9 space-y-6">
            {form.fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <label className="text-sm font-bold text-[var(--foreground)]/80 flex items-center gap-1">
                  {field.label}
                  {field.required && (
                    <span className="text-red-400 text-base leading-none">*</span>
                  )}
                </label>
                <FormField
                  field={field}
                  value={values[field.label]}
                  onChange={(val) =>
                    setValues((prev) => ({ ...prev, [field.label]: val }))
                  }
                  disabled={submitting}
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white font-black text-base shadow-lg shadow-[var(--primary)]/30 hover:shadow-xl hover:shadow-[var(--primary)]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Yuborilmoqda...
                </span>
              ) : (
                "Yuborish"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[var(--muted)] text-xs mt-6">
          © {new Date().getFullYear()} Tourland CRM. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </div>
  );
}
