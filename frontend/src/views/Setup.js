import React, { useState } from 'react';
import BubbleButton from '../components/BubbleButton';
import { Plus } from 'lucide-react';

const Setup = ({ onGenerate }) => {
    const [triggers, setTriggers] = useState([]);
    const [medications, setMedications] = useState([]);
    const [comforts, setComforts] = useState([]);
    const [conditions, setConditions] = useState([]);

    const [customTrigger, setCustomTrigger] = useState('');
    const [customMedication, setCustomMedication] = useState('');
    const [customComfort, setCustomComfort] = useState('');
    const [customCondition, setCustomCondition] = useState('');

    const [showCustomTrigger, setShowCustomTrigger] = useState(false);
    const [showCustomMedication, setShowCustomMedication] = useState(false);
    const [showCustomComfort, setShowCustomComfort] = useState(false);
    const [showCustomCondition, setShowCustomCondition] = useState(false);

    const handleBubbleToggle = (label, isSelected, type) => {
        const updateState = (setter, current) => {
            if (isSelected) {
                setter([...current, label]);
            } else {
                setter(current.filter(item => item !== label));
            }
        };

        if (type === 'trigger') updateState(setTriggers, triggers);
        if (type === 'medication') updateState(setMedications, medications);
        if (type === 'comfort') updateState(setComforts, comforts);
        if (type === 'condition') updateState(setConditions, conditions);
    };

    const handleGenerate = () => {
        const allConditions = [...conditions];
        if (customCondition) allConditions.push(customCondition);

        const allTriggers = [...triggers];
        if (customTrigger) allTriggers.push(customTrigger);

        const allMedications = [...medications];
        if (customMedication) allMedications.push(customMedication);

        const allComforts = [...comforts];
        if (customComfort) allComforts.push(customComfort);

        onGenerate({
            conditions: allConditions,
            triggers: allTriggers,
            medications: allMedications,
            comforts: allComforts,
        });
    };

    return (
        <div className="p-6 space-y-6">
            <div className="text-center space-y-2 mt-4">
                <h1 className="text-2xl font-bold text-slate-900">What do you need?</h1>
                <p className="text-gray-500 text-sm">Tap bubbles or add custom details to build your ID.</p>
            </div>

            {/* Triggers */}
            <div>
                <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-3">My Triggers (Avoid)</h3>
                <div className="flex flex-wrap gap-2">
                    <BubbleButton label="🚫 No Touch" type="trigger" icon="hand-metal" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'trigger')} />
                    <BubbleButton label="🔊 Loud Noises" type="trigger" icon="volume-x" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'trigger')} />
                    <BubbleButton label="💡 Flashing Lights" type="trigger" icon="lightbulb-off" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'trigger')} />
                    <BubbleButton label="🍸 No Alcohol" type="trigger" icon="wine" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'trigger')} />
                </div>
                <div className="mt-2">
                    <button onClick={() => setShowCustomTrigger(!showCustomTrigger)} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> Add Other (e.g. Perfume)
                    </button>
                    {showCustomTrigger && (
                        <input
                            type="text"
                            value={customTrigger}
                            onChange={(e) => setCustomTrigger(e.target.value)}
                            className="w-full mt-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 placeholder-red-300"
                            placeholder="Type here (e.g. Allergic to NSAIDs)..."
                        />
                    )}
                </div>
            </div>

            {/* Medications */}
            <div>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Medical Profile</h3>
                <div className="flex flex-wrap gap-2">
                    <BubbleButton label="💊 Insulin Dependent" type="medication" icon="pill" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'medication')} />
                    <BubbleButton label="💉 Carry Epipen" type="medication" icon="syringe" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'medication')} />
                    <BubbleButton label="🚫 No Blood Thinners" type="medication" icon="alert-octagon" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'medication')} />
                    <BubbleButton label="⏰ Time Critical Meds" type="medication" icon="clock" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'medication')} />
                </div>
                <div className="mt-2">
                    <button onClick={() => setShowCustomMedication(!showCustomMedication)} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> Add Medication
                    </button>
                    {showCustomMedication && (
                        <input
                            type="text"
                            value={customMedication}
                            onChange={(e) => setCustomMedication(e.target.value)}
                            className="w-full mt-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-300"
                            placeholder="Type here (e.g. Seizure Meds)..."
                        />
                    )}
                </div>
            </div>

            {/* Comforts */}
            <div>
                <h3 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-3">My Comforts (Please Do)</h3>
                <div className="flex flex-wrap gap-2">
                    <BubbleButton label="🎧 Headphones" type="comfort" icon="headphones" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'comfort')} />
                    <BubbleButton label="🧸 Fidget Toy" type="comfort" icon="toy-brick" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'comfort')} />
                    <BubbleButton label="🚪 Quiet Room" type="comfort" icon="door-open" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'comfort')} />
                    <BubbleButton label="📱 Text Me" type="comfort" icon="message-square" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'comfort')} />
                </div>
                <div className="mt-2">
                    <button onClick={() => setShowCustomComfort(!showCustomComfort)} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> Add Other (e.g. Blanket)
                    </button>
                    {showCustomComfort && (
                        <input
                            type="text"
                            value={customComfort}
                            onChange={(e) => setCustomComfort(e.target.value)}
                            className="w-full mt-2 bg-green-50 border border-green-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-green-300"
                            placeholder="Type here (e.g. Weighted Blanket)..."
                        />
                    )}
                </div>
            </div>

            {/* Conditions */}
            <div>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Condition</h3>
                <div className="flex flex-wrap gap-2">
                    <BubbleButton label="Autism" type="condition" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'condition')} />
                    <BubbleButton label="ADHD" type="condition" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'condition')} />
                    <BubbleButton label="Dyslexia" type="condition" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'condition')} />
                    <BubbleButton label="Non-Verbal" type="condition" onToggle={(label, selected) => handleBubbleToggle(label, selected, 'condition')} />
                </div>
                <div className="mt-2">
                    <button onClick={() => setShowCustomCondition(!showCustomCondition)} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> Add Other
                    </button>
                    {showCustomCondition && (
                        <input
                            type="text"
                            value={customCondition}
                            onChange={(e) => setCustomCondition(e.target.value)}
                            className="w-full mt-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-300"
                            placeholder="Type here (e.g. Dyspraxia)..."
                        />
                    )}
                </div>
            </div>

            <div className="pt-4">
                <button
                    onClick={handleGenerate}
                    className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
                >
                    Save & Generate ID
                </button>
            </div>
        </div>
    );
};

export default Setup;
