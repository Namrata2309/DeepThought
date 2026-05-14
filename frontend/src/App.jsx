// frontend/src/App.jsx
import { useState } from 'react';
import TranscriptInput from './components/TranscriptInput';
import ScoreCard from './components/ScoreCard';
import EvidenceList from './components/EvidenceList';
import KPIMapping from './components/KPIMapping';
import GapAnalysis from './components/GapAnalysis';
import { analyzeTranscript } from './api/apiClient'; // <-- Import the API client

function App() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const runAnalysis = async () => {
    if (!transcript.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Call the external API client instead of fetching directly
      const data = await analyzeTranscript(transcript);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-10 font-sans text-slate-800">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: Input (Takes up 5 cols) */}
        <div className="lg:col-span-5 h-[85vh] flex flex-col">
          <TranscriptInput 
            transcript={transcript}
            setTranscript={setTranscript}
            runAnalysis={runAnalysis}
            loading={loading}
            error={error}
          />
        </div>

        {/* RIGHT COLUMN: Output (Takes up 7 cols) */}
        <div className="lg:col-span-7 bg-white/95 backdrop-blur p-8 rounded-2xl shadow-2xl border border-white/20 overflow-y-auto h-[85vh]">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6">
              <div className="p-4 bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl shadow-lg">
                <svg className="w-16 h-16 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xl font-semibold text-slate-500">Awaiting transcript analysis...</p>
                <p className="text-sm text-slate-400 mt-2">Paste a transcript to get started</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-blue-600 space-y-6">
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin shadow-lg"></div>
              </div>
              <div className="text-center">
                <p className="font-semibold text-lg text-slate-700">Ollama is analyzing the transcript...</p>
                <p className="text-sm text-slate-500 mt-2">This may take a moment</p>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-10 animate-fade-in">
              <ScoreCard score={result.score} />
              <EvidenceList evidence={result.evidence} />
              <KPIMapping kpis={result.kpiMapping} />
              <GapAnalysis gaps={result.gaps} questions={result.followUpQuestions} />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;