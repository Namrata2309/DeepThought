export default function GapAnalysis({ gaps, questions }) {
  return (
    <section>
      <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4">Action Plan: Next Call</h3>
      
      <div className="mb-6">
        <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Missing Context (Gaps)</h4>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 marker:text-red-400">
          {gaps.map((gap, idx) => (
            <li key={idx}>
              <strong className="capitalize">{gap.dimension.replace('_', ' ')}:</strong> {gap.detail}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Follow-Up Questions</h4>
        <div className="space-y-3">
          {questions.map((q, idx) => (
            <label key={idx} className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
              <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer" />
              <div>
                <p className="text-sm font-bold text-slate-900 leading-snug">{q.question}</p>
                <p className="text-xs text-slate-500 mt-1.5">
                  <span className="font-semibold text-slate-700">Listen for:</span> {q.lookingFor || 'More details'} 
                  <span className="mx-2">•</span> 
                  <span className="uppercase tracking-wider text-[10px] bg-slate-100 px-1.5 py-0.5 rounded">
                    {q.targetGap ? q.targetGap.replace('_', ' ') : 'General'}
                  </span>
                </p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}