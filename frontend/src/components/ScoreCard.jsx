// frontend/src/components/ScoreCard.jsx
export default function ScoreCard({ score, isEditing, updateScore }) {
  const getBandColor = (value) => {
    if (value >= 7) return 'bg-emerald-50 border-emerald-200 text-emerald-800';
    if (value >= 4) return 'bg-blue-50 border-blue-200 text-blue-800';
    return 'bg-amber-50 border-amber-200 text-amber-800';
  };

  return (
    <section className={`p-6 rounded-xl border ${getBandColor(score.value)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 mr-4">
          <h2 className="text-sm font-bold uppercase tracking-wider opacity-75 mb-1">Suggested Score</h2>
          
          {isEditing ? (
            <input 
              className="text-xl font-bold bg-white/50 border border-slate-300 rounded px-2 py-1 w-full text-slate-800"
              value={score.label}
              onChange={(e) => updateScore({...score, label: e.target.value})}
            />
          ) : (
            <p className="text-xl font-bold">{score.label}</p>
          )}
          
          <p className="text-sm font-medium opacity-80 mt-1">{score.band} Band</p>
        </div>

        <div className="text-5xl font-black bg-white/50 px-4 py-2 rounded-lg shadow-sm flex items-center">
          {isEditing ? (
            <input 
              type="number" min="1" max="10"
              className="w-16 bg-transparent text-center border-b border-slate-400 focus:outline-none"
              value={score.value}
              onChange={(e) => updateScore({...score, value: parseInt(e.target.value) || 0})}
            />
          ) : (
            score.value
          )}
          <span className="text-2xl text-slate-400">/10</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-black/10">
        {isEditing ? (
          <textarea 
            className="w-full bg-white/50 border border-slate-300 rounded p-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows="3"
            value={score.justification}
            onChange={(e) => updateScore({...score, justification: e.target.value})}
          />
        ) : (
          <p className="text-sm leading-relaxed font-medium">{score.justification}</p>
        )}
      </div>
    </section>
  );
}