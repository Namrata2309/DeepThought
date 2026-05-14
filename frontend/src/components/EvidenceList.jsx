// frontend/src/components/EvidenceList.jsx
export default function EvidenceList({ evidence, onQuoteClick, isEditing, updateEvidence }) {
  const getSignalBadge = (signal) => {
    switch (signal.toLowerCase()) {
      case 'positive': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'negative': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleDelete = (indexToDelete) => {
    const newEvidence = evidence.filter((_, idx) => idx !== indexToDelete);
    updateEvidence(newEvidence);
  };

  const handleUpdateInterpretation = (index, newText) => {
    const newEvidence = [...evidence];
    newEvidence[index].interpretation = newText;
    updateEvidence(newEvidence);
  };

  return (
    <section>
      <div className="flex justify-between items-baseline border-b border-slate-200 pb-2 mb-4">
        <h3 className="text-lg font-bold text-slate-900">Behavioral Evidence</h3>
        {!isEditing && <span className="text-xs text-slate-500 font-medium tracking-wide">CLICK QUOTE TO LOCATE</span>}
      </div>
      
      <div className="space-y-4">
        {evidence.map((item, idx) => (
          <div 
            key={idx} 
            className={`bg-slate-50 p-4 rounded-lg border border-slate-100 relative ${!isEditing ? 'cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all group' : ''}`}
          >
            {isEditing && (
              <button 
                onClick={() => handleDelete(idx)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-full no-print"
                title="Remove Evidence"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            )}

            <div className="flex items-center gap-2 mb-3">
              <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase border ${getSignalBadge(item.signal)}`}>
                {item.signal}
              </span>
              <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase bg-white border border-slate-200 text-slate-600">
                {item.dimension.replace('_', ' ')}
              </span>
            </div>
            
            <blockquote 
              onClick={() => !isEditing && onQuoteClick(item.quote)}
              className="italic text-slate-700 border-l-4 border-slate-300 group-hover:border-blue-400 pl-3 mb-2 text-sm"
            >
              "{item.quote}"
            </blockquote>
            
            {isEditing ? (
              <textarea 
                className="w-full mt-2 p-2 text-sm border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                rows="2"
                value={item.interpretation}
                onChange={(e) => handleUpdateInterpretation(idx, e.target.value)}
              />
            ) : (
              <p className="text-sm text-slate-600 font-medium">{item.interpretation}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}