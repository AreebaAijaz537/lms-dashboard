export default function StatCard({ icon, value, label, tone = 'accent' }) {
  const toneClasses = {
    accent: 'bg-blue-50 text-accent',
    good: 'bg-green-50 text-good',
    bad: 'bg-red-50 text-bad',
    warn: 'bg-amber-50 text-warn',
  };

  return (
    <div className="flex items-center gap-4 rounded-xl bg-panel p-5 shadow-card">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${toneClasses[tone] || toneClasses.accent}`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-semibold text-ink leading-none">{value}</div>
        <div className="mt-1 text-sm text-muted">{label}</div>
      </div>
    </div>
  );
}
