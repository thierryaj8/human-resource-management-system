export default function MobileCard({ title, subtitle, fields = [], actions }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
      {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      {fields.length > 0 && (
        <dl className="mt-3 space-y-2 text-sm">
          {fields.map(({ label, value }) => (
            <div key={label} className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-slate-500">{label}</dt>
              <dd className="text-right font-medium break-words text-slate-900">{value || '—'}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
    </article>
  );
}
