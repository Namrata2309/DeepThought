export default function ScoreCard({ score }) {
  // Color code based on DeepThought Bands
  const getBandColor = (value) => {
    if (value >= 7) return 'bg-emerald-50 border-emerald-200 text-emerald-800';
    if (value >= 4) return 'bg-blue-50 border-blue-200 text-blue-800';
    return 'bg-amber-50 border-amber-200 text-amber-800';
  };

  return (
    <section className={`p-8 rounded-2xl border-2 shadow-xl transition-all hover:shadow-2xl ${getBandColor(score.value)}`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest opacity-60 mb-2">Suggested Performance Score</h2>
          <p className="text-2xl font-black">{score.label}</p>
          <p className="text-sm font-semibold opacity-75 mt-1">{score.band} Performance Band</p>
        </div>
        <div className="text-6xl font-black bg-white/60 px-6 py-3 rounded-xl shadow-lg backdrop-blur">
          {score.value}<span className="text-2xl text-slate-400 ml-1">/10</span>
        </div>
      </div>
      <p className="mt-6 pt-6 border-t-2 border-black/15 text-sm leading-relaxed font-semibold text-slate-700">
        {score.justification}
      </p>
    </section>
  );
}