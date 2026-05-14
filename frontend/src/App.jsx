// frontend/src/App.jsx
import { useState, useRef } from 'react';
import TranscriptInput from './components/TranscriptInput';
import ScoreCard from './components/ScoreCard';
import EvidenceList from './components/EvidenceList';
import KPIMapping from './components/KPIMapping';
import GapAnalysis from './components/GapAnalysis';
import { analyzeTranscript } from './api/apiClient';

function App() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  
  // NEW: Editing State
  const [isEditing, setIsEditing] = useState(false);
  
  const textareaRef = useRef(null);

  const handleQuoteClick = (quote) => {
    if (!textareaRef.current || !transcript) return;
    const startIndex = transcript.indexOf(quote);
    if (startIndex !== -1) {
      const endIndex = startIndex + quote.length;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(startIndex, endIndex);
      textareaRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const runAnalysis = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    setIsEditing(false); // Reset edit mode on new run

    try {
      const data = await analyzeTranscript(transcript);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // NEW: PDF Export Logic
  // NEW: Native PDF Export Logic
  const handleExportPDF = () => {
    // Disable edit mode before printing so the inputs turn back into text
    setIsEditing(false); 
    
    // Wait a millisecond for React to update the DOM, then trigger print
    setTimeout(() => {
      window.print();
    }, 100); 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-10 font-sans text-slate-800">
      {/* ... keeping your existing decorative backgrounds ... */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5 h-[85vh] flex flex-col">
          <TranscriptInput 
            transcript={transcript}
            setTranscript={setTranscript}
            runAnalysis={runAnalysis}
            loading={loading}
            error={error}
            textareaRef={textareaRef}
          />
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-7 bg-white/95 backdrop-blur p-8 rounded-2xl shadow-2xl border border-white/20 overflow-y-auto h-[85vh]">
          {!result && !loading && ( /* ... existing placeholder ... */ 
             <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6">
               <p>Awaiting transcript analysis...</p>
             </div>
          )}
          {loading && ( /* ... existing loader ... */ 
             <div className="h-full flex items-center justify-center">Loading...</div> 
          )}

          {result && (
            <div className="animate-fade-in">
              {/* NEW: Toolbar */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200 no-print">
                <h2 className="text-xl font-bold text-slate-800">Analysis Dashboard</h2>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsEditing(!isEditing)}
                    className={`px-4 py-2 rounded font-semibold text-sm transition-colors ${isEditing ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    {isEditing ? 'Done Editing' : 'Edit Draft'}
                  </button>
                  <button 
                    onClick={handleExportPDF}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold text-sm shadow-sm"
                  >
                    Export to PDF
                  </button>
                </div>
              </div>

              {/* REPORT CONTAINER: Everything inside here gets printed */}
              <div id="report-container" className="space-y-10 bg-white p-2">
                <ScoreCard 
                  score={result.score} 
                  isEditing={isEditing} 
                  updateScore={(newScore) => setResult({...result, score: newScore})} 
                />
                <EvidenceList 
                  evidence={result.evidence} 
                  onQuoteClick={handleQuoteClick} 
                  isEditing={isEditing}
                  updateEvidence={(newEv) => setResult({...result, evidence: newEv})}
                />
                <KPIMapping kpis={result.kpiMapping} />
                <GapAnalysis gaps={result.gaps} questions={result.followUpQuestions} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;