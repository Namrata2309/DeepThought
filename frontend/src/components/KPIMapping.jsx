export default function KPIMapping({ kpis }) {
  if (!kpis || kpis.length === 0) return null;

  return (
    <section>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
          <span className="text-2xl">📊</span> Business KPI Impact
        </h3>
        <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {kpis.map((item, idx) => (
          <div key={idx} className="p-6 bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-xl hover:border-purple-300 hover:shadow-lg transition-all">
            <div>
              <span className="inline-block px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs font-bold uppercase rounded-full mb-3 border border-indigo-200">
                {item.kpi.replace('_', ' ')}
              </span>
              <p className="text-sm text-slate-700 font-medium leading-relaxed">{item.evidence}</p>
            </div>
            <div className="mt-4 pt-4 border-t-2 border-slate-100">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                <span className="block text-slate-500 mb-1">Driver Type</span>
                <span className={`inline-block px-3 py-1 rounded-full font-semibold ${
                  item.systemOrPersonal === 'system' 
                    ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                    : 'bg-amber-100 text-amber-700 border border-amber-300'
                }`}>
                  {item.systemOrPersonal}
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}