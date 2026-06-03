export default function ReportFilterForm({ filters, onChange, onGenerate, onDownload, loading, downloading }) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onGenerate();
      }}
      className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
    >
      <p className="mb-4 text-sm text-slate-600">
        Report includes only employees with status <span className="font-semibold text-slate-900">ON LEAVE</span>.
        Optionally filter by hire date range.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">Hire Date From</span>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
            value={filters.startDate}
            onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">Hire Date To</span>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
            value={filters.endDate}
            onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
          />
        </label>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 sm:w-auto"
        >
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
        <button
          type="button"
          disabled={downloading}
          onClick={onDownload}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 disabled:opacity-50 sm:w-auto"
        >
          {downloading ? 'Downloading...' : 'Download CSV'}
        </button>
      </div>
    </form>
  );
}
