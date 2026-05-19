"use client";

import { useToast } from "@/context/toast-context";

export const ToastViewport = () => {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex flex-col items-center gap-3 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full max-w-md items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-white px-4 py-3 shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] animate-[slideIn_.24s_ease-out]"
        >
          <div>
            <p className="font-semibold text-slate-950">{toast.title}</p>
            {toast.description ? <p className="text-sm text-slate-600">{toast.description}</p> : null}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Dismiss notification"
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
};
