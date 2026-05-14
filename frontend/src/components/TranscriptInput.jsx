export default function TranscriptInput({ transcript, setTranscript, runAnalysis, loading, error }) {
  return (
    <div className="bg-white/95 backdrop-blur p-8 rounded-2xl shadow-2xl border border-white/20 flex flex-col h-full">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">Trinethra Analyzer</h1>
        </div>
        <p className="text-sm text-slate-500 mt-2 ml-13">AI-Powered Supervisor Feedback Analysis</p>
      </div>
      
      <textarea 
        className="flex-grow p-5 border-2 border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white resize-none transition-all placeholder:text-slate-400 text-slate-700 font-medium"
        placeholder="Paste the supervisor's transcript here..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />
      
      <button 
        className={`mt-6 w-full py-4 rounded-xl font-bold text-white text-lg transition-all shadow-lg transform hover:scale-105 ${
          loading || !transcript.trim() 
            ? 'bg-gradient-to-r from-slate-300 to-slate-400 cursor-not-allowed opacity-50' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-2xl active:scale-95'
        }`}
        onClick={runAnalysis}
        disabled={loading || !transcript.trim()}
      >
        {loading ? '⏳ Running Analysis...' : '✨ Generate Review Draft'}
      </button>
      
      {error && (
        <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-rose-50 text-red-700 border border-red-200 rounded-xl text-sm shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <div>
              <strong>Error:</strong> {error}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}