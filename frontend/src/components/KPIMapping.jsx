export default function KPIMapping({ kpis }) {
  if (!kpis || kpis.length === 0) return null;

  return (
    <section>
      <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4">Business KPI Impact</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {kpis.map((item, idx) => (
          <div key={idx} className="p-4 border border-slate-200 rounded-lg flex flex-col justify-between">
            <div>
              <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase rounded mb-2">
                {item.kpi.replace('_', ' ')}
              </span>
              <p className="text-sm text-slate-700">{item.evidence}</p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase">
                Driven by: <span className={item.systemOrPersonal === 'system' ? 'text-blue-600' : 'text-amber-600'}>{item.systemOrPersonal}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}