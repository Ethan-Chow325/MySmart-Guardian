import React from 'react';
import { Settings2, QrCode, Map, MessageSquareDot } from 'lucide-react';

const BottomNav = ({ activeView, setActiveView }) => {
    const navItems = [
        { id: 'view-setup', icon: Settings2, label: 'Setup' },
        { id: 'view-id', icon: QrCode, label: 'My ID' },
        { id: 'view-track', icon: Map, label: 'Track' },
        { id: 'view-speak', icon: MessageSquareDot, label: 'Speak' },
    ];

    return (
        <div className="bg-white border-t border-gray-200 px-4 py-3 flex justify-between items-center z-20">
            {navItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`nav-btn flex flex-col items-center gap-1 ${activeView === item.id ? 'text-blue-600' : 'text-gray-400'} hover:text-blue-600 transition-colors w-1/4`}
                >
                    <item.icon className="w-6 h-6" />
                    <span className="text-[10px] font-bold">{item.label}</span>
                </button>
            ))}
        </div>
    );
};

export default BottomNav;
