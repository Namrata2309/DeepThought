export default function TranscriptInput({ transcript, setTranscript, runAnalysis, loading, error, textareaRef }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Trinethra Analyzer</h1>
        <p className="text-sm text-slate-500 mt-1">DeepThought Supervisor Feedback Tool</p>
      </div>
      
      <textarea 
        ref={textareaRef}
        className="flex-grow p-4 border border-slate-300 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none transition-colors"
        placeholder="Paste the supervisor's transcript here..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />
      
      <button 
        className={`mt-4 w-full py-4 rounded-lg font-semibold text-white transition-all shadow-sm ${
          loading || !transcript.trim() 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700 hover:shadow-md'
        }`}
        onClick={runAnalysis}
        disabled={loading || !transcript.trim()}
      >
        {loading ? 'Running Analysis...' : 'Generate Review Draft'}
      </button>
      
      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}