export default function EvidenceList({ evidence }) {
  const getSignalBadge = (signal) => {
    switch (signal.toLowerCase()) {
      case 'positive': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'negative': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
          <span className="text-2xl">📋</span> Behavioral Evidence
        </h3>
        <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
      </div>
      <div className="space-y-4">
        {evidence.map((item, idx) => (
          <div key={idx} className="bg-gradient-to-br from-slate-50 to-slate-100 p-5 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border-2 ${getSignalBadge(item.signal)}`}>
                {item.signal}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 text-slate-700">
                {item.dimension.replace('_', ' ')}
              </span>
            </div>
            <blockquote className="italic text-slate-700 border-l-4 border-blue-400 pl-4 mb-3 text-sm bg-white/50 py-2 px-3 rounded">
              "{item.quote}"
            </blockquote>
            <p className="text-sm text-slate-700 font-medium leading-relaxed">{item.interpretation}</p>
          </div>
        ))}
      </div>
    </section>
  );
}