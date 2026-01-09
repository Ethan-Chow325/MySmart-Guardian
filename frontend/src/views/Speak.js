import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, BadgeHelp, ZapOff, Volume2, Mic, MessageCircle, Ear } from 'lucide-react';

const Speak = () => {
    const [aiOutput, setAiOutput] = useState('(I will speak what you select below)');
    const [aiInput, setAiInput] = useState('');
    const [ttsInput, setTtsInput] = useState('');

    const aiSpeak = (shortText, fullSentence) => {
        setAiOutput(`"${fullSentence}"`);
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(fullSentence);
            window.speechSynthesis.speak(utterance);
        } else {
            alert("AI Speaking: " + fullSentence);
        }
    };

    const speakInput = () => {
        if (ttsInput) {
            aiSpeak('Custom', ttsInput);
            setTtsInput('');
        }
    };

    const simulateListening = () => {
        setAiInput('Listening...');
        setTimeout(() => {
            setAiInput(`"Are you okay?"`);
        }, 1500);
    };

    return (
        <div className="h-full flex flex-col bg-white">
            {/* TOP HALF: OUTSIDER */}
            <div className="h-1/2 bg-slate-900 text-white p-6 flex flex-col justify-between rounded-b-[2rem] shadow-lg z-10">
                <div className="flex justify-between items-start opacity-50">
                    <span className="text-xs font-bold uppercase tracking-widest">Responder (Their Voice)</span>
                    <Ear className="w-5 h-5" />
                </div>
                <div className="text-xl font-medium text-center leading-snug text-blue-100">
                    {aiOutput}
                </div>
                <div className="flex justify-center mt-4">
                    <button onClick={simulateListening} className="bg-blue-600 text-white w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold active:scale-95 transition-transform shadow-lg border-2 border-slate-700">
                        <Mic className="w-6 h-6" />
                        <span>Tap & Speak to Me</span>
                    </button>
                </div>
            </div>

            {/* BOTTOM HALF: USER */}
            <div className="h-1/2 bg-white p-4 flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4">
                    {aiInput ? (
                        <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200 text-center chat-bubble w-full">
                            <div className="flex justify-center mb-2">
                                <div className="bg-white p-2 rounded-full text-blue-600 shadow-sm">
                                    <MessageCircle className="w-6 h-6" />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800">{aiInput}</h3>
                            {aiInput === '"Are you okay?"' && <p className="text-sm text-gray-500 mt-1">They are asking if you are fine.</p>}
                        </div>
                    ) : (
                        <p className="text-gray-300 text-sm text-center italic">Their response will appear here...</p>
                    )}
                </div>

                <div className="mb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">My Voice (Tap to Speak)</div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                    <button onClick={() => aiSpeak('Good', 'I am good. I understand.')} className="bg-green-50 p-3 rounded-xl border border-green-100 flex items-center gap-3 active:scale-95 transition-transform text-left">
                        <div className="bg-white p-2 rounded-full shadow-sm text-green-500 shrink-0"><ThumbsUp className="w-5 h-5" /></div>
                        <span className="font-bold text-sm text-slate-700">Good</span>
                    </button>
                    <button onClick={() => aiSpeak('No', 'No. I am not comfortable with that.')} className="bg-gray-100 p-3 rounded-xl border border-gray-200 flex items-center gap-3 active:scale-95 transition-transform text-left">
                        <div className="bg-white p-2 rounded-full shadow-sm text-gray-500 shrink-0"><ThumbsDown className="w-5 h-5" /></div>
                        <span className="font-bold text-sm text-slate-700">No</span>
                    </button>
                    <button onClick={() => aiSpeak('Help', 'I need help. Please contact my caregiver.')} className="bg-red-50 p-3 rounded-xl border border-red-100 flex items-center gap-3 active:scale-95 transition-transform text-left">
                        <div className="bg-white p-2 rounded-full shadow-sm text-red-500 shrink-0"><BadgeHelp className="w-5 h-5" /></div>
                        <span className="font-bold text-sm text-slate-700">Need Help</span>
                    </button>
                    <button onClick={() => aiSpeak('Overwhelmed', 'I am overwhelmed. Please give me some space and time.')} className="bg-orange-50 p-3 rounded-xl border border-orange-100 flex items-center gap-3 active:scale-95 transition-transform text-left">
                        <div className="bg-white p-2 rounded-full shadow-sm text-orange-500 shrink-0"><ZapOff className="w-5 h-5" /></div>
                        <span className="font-bold text-sm text-slate-700">Overwhelmed</span>
                    </button>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={ttsInput}
                        onChange={(e) => setTtsInput(e.target.value)}
                        placeholder="Type request..."
                        className="flex-1 bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm"
                    />
                    <button onClick={speakInput} className="bg-slate-900 text-white rounded-xl px-4 flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                        <Volume2 className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Speak;
