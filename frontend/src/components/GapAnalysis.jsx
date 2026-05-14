export default function GapAnalysis({ gaps, questions }) {
  return (
    <section>
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
          <span className="text-2xl">🎯</span> Action Plan: Next Call
        </h3>
        <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
      </div>
      
      {/* Identified Gaps */}
      <div className="mb-8">
        <h4 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="text-red-500 font-black">⚡</span> Missing Context (Gaps)
        </h4>
        <ul className="space-y-3">
          {gaps.map((gap, idx) => (
            <li key={idx} className="flex gap-4 p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl border border-red-200 hover:border-red-300 transition-all">
              <span className="text-lg mt-0.5">📍</span>
              <div>
                <strong className="capitalize text-red-700 font-bold">{gap.dimension.replace('_', ' ')}</strong>
                <p className="text-sm text-slate-700 mt-1">{gap.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Follow Up Questions (Interactive Checklist) */}
      <div>
        <h4 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="text-blue-500 font-black">💬</span> Follow-Up Questions
        </h4>
        <div className="space-y-3">
          {questions.map((q, idx) => (
            <label key={idx} className="flex items-start gap-4 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl cursor-pointer hover:border-blue-400 hover:shadow-lg transition-all group">
              <input type="checkbox" className="mt-1.5 w-5 h-5 text-blue-600 border-2 border-blue-300 rounded cursor-pointer accent-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 leading-relaxed group-hover:text-blue-900 transition-colors">{q.question}</p>
                <div className="text-xs text-slate-600 mt-2.5 space-y-1">
                  <p><span className="font-semibold text-slate-700">👂 Listen for:</span> {q.lookingFor || 'More details'}</p>
                  <div>
                    <span className="inline-block uppercase tracking-wider text-[11px] bg-gradient-to-r from-blue-200 to-indigo-200 text-blue-800 px-2 py-1 rounded-full font-bold border border-blue-300">
                      {q.targetGap ? q.targetGap.replace('_', ' ') : 'General'}
                    </span>
                  </div>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}