'use client';

export function Stars({ value = 0, max = 5 }) {
  return (
    <span className="inline-flex text-base leading-none text-amber-400">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i}>{i < value ? '★' : '☆'}</span>
      ))}
    </span>
  );
}

export function StatusBadge({ status }) {
  const isActive = status === 'Active';
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive ? 'bg-green-50 text-good' : 'bg-red-50 text-bad'
      }`}
    >
      {status}
    </span>
  );
}

export function ProgressBar({ value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="progress-track w-28">
        <div className="progress-fill" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
      <span className="w-9 text-sm text-muted">{value}%</span>
    </div>
  );
}

export function ConfirmDialog({ title, body, onCancel, onConfirm, confirming }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-panel p-6 shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-2 text-lg font-semibold text-ink">{title}</h2>
        <p className="mb-5 text-sm text-muted">{body}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition hover:bg-surface"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-bad px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            {confirming ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
