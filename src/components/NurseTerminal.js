import React, { useState } from 'react';

const NurseTerminal = () => {
  const [vitals, setVitals] = useState({ hr: '', spo2: '', notes: '' });
  const [status, setStatus] = useState('idle'); // idle, analyzing, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('analyzing');

    // Simulating the AI processing delay
    setTimeout(() => {
      console.log("Data sent to Vigilance AI:", vitals);
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setVitals({ hr: '', spo2: '', notes: '' });
      }, 2000);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-[#112240] rounded-2xl border border-[#00F2FF]/20 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-[#00F2FF] font-bold tracking-widest text-xl">VIGILANCE TERMINAL</h2>
        <div className="h-2 w-2 rounded-full bg-[#00F2FF] animate-ping"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-gray-400 text-xs mb-2 uppercase">Heart Rate</label>
            <input 
              type="number" 
              required
              value={vitals.hr}
              onChange={(e) => setVitals({...vitals, hr: e.target.value})}
              className="bg-[#0A192F] border border-gray-700 rounded-lg p-3 text-[#00F2FF] text-2xl focus:border-[#00F2FF] outline-none"
              placeholder="BPM"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-400 text-xs mb-2 uppercase">SpO2</label>
            <input 
              type="number" 
              required
              value={vitals.spo2}
              onChange={(e) => setVitals({...vitals, spo2: e.target.value})}
              className="bg-[#0A192F] border border-gray-700 rounded-lg p-3 text-[#00F2FF] text-2xl focus:border-[#00F2FF] outline-none"
              placeholder="%"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-gray-400 text-xs mb-2 uppercase">Clinical Observation (Multilingual)</label>
          <textarea 
            value={vitals.notes}
            onChange={(e) => setVitals({...vitals, notes: e.target.value})}
            className="bg-[#0A192F] border border-gray-700 rounded-lg p-3 text-white h-28 focus:border-[#00F2FF] outline-none resize-none"
            placeholder="Enter notes in any language..."
          />
        </div>

        <button 
          type="submit"
          disabled={status !== 'idle'}
          className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg ${
            status === 'success' ? 'bg-green-500 text-white' : 'bg-[#00F2FF] text-[#0A192F]'
          }`}
        >
          {status === 'idle' && 'TRANSMIT TO AI'}
          {status === 'analyzing' && 'AI ANALYZING...'}
          {status === 'success' && '✓ SYNCHRONIZED'}
        </button>
      </form>
    </div>
  );
};

export default NurseTerminal;