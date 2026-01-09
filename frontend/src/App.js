import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import Setup from './views/Setup';
import ID from './views/ID';
import Track from './views/Track';
import Speak from './views/Speak';

function App() {
  const [activeView, setActiveView] = useState('view-setup');
  const [idData, setIdData] = useState({});

  const handleGenerate = (data) => {
    const locationData = {
      name: "Mei Ling",
      latitude: 3.1390,
      longitude: 101.6869
    };

    fetch('http://127.0.0.1:8000/locations/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(locationData),
    })
    .then(response => response.json())
    .then(savedLocation => {
      console.log('Success:', savedLocation);
      setIdData(data);
      setActiveView('view-id');
    })
    .catch((error) => {
      console.error('Error:', error);
    });
  };

  return (
    <div className="w-full max-w-sm bg-gray-50 h-[800px] rounded-[2.5rem] shadow-2xl overflow-hidden border-[8px] border-slate-900 relative flex flex-col">
      <div className="bg-white px-6 pt-4 pb-2 flex justify-between items-center text-xs font-medium text-gray-500 z-20">
        <span>9:41</span>
        <div className="flex gap-1">
          {/* You can use lucide-react icons here if you want */}
          <span>Signal</span>
          <span>WiFi</span>
          <span>Battery</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar relative bg-white">
        {activeView === 'view-setup' && <Setup onGenerate={handleGenerate} />}
        {activeView === 'view-id' && <ID idData={idData} />}
        {activeView === 'view-track' && <Track />}
        {activeView === 'view-speak' && <Speak />}
      </div>

      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
}

export default App;