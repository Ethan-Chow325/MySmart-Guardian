import React from 'react';
import { AlertTriangle, FileHeart, CheckCircle2, ShieldAlert } from 'lucide-react';

const ID = ({ idData }) => {
    const { conditions, triggers, medications, comforts } = idData;

    return (
        <div className="relative h-full">
            {/* Header */}
            <div className="bg-slate-900 text-white px-6 pb-8 pt-4 rounded-b-[2rem] shadow-md z-10 relative">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-300 border-2 border-white overflow-hidden shrink-0">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=MeiLing" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">Mei Ling</h1>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                            {conditions && conditions.length > 0 ? (
                                conditions.map((condition, index) => (
                                    <span key={index} className="bg-blue-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                                        {condition}
                                    </span>
                                ))
                            ) : (
                                <span className="bg-gray-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase text-gray-300">
                                    No Conditions Set
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="px-5 py-6 space-y-6 pb-32">
                {/* Red Zone */}
                <div className="space-y-3">
                    <h2 className="text-red-600 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" /> Critical Warnings
                    </h2>
                    <div className="space-y-2">
                        {triggers && triggers.length > 0 ? (
                            triggers.map((trigger, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                                    <AlertTriangle className="w-6 h-6 text-red-600" />
                                    <div>
                                        <h3 className="text-red-700 font-bold text-base uppercase">{trigger}</h3>
                                        <p className="text-red-700 text-xs">Do Not / Warning</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400 italic pl-2">None selected.</p>
                        )}
                    </div>
                </div>

                {/* Blue Zone (Medical Info) */}
                <div className="space-y-3">
                    <h2 className="text-blue-600 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2">
                        <FileHeart className="w-3 h-3" /> Medical Information
                    </h2>
                    <div className="space-y-2">
                        {medications && medications.length > 0 ? (
                            medications.map((medication, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                                    <FileHeart className="w-6 h-6 text-blue-600" />
                                    <div>
                                        <h3 className="text-blue-800 font-bold text-base uppercase">{medication}</h3>
                                        <p className="text-blue-700 text-xs">Medical Profile</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400 italic pl-2">No medication info.</p>
                        )}
                    </div>
                </div>

                {/* Green Zone */}
                <div className="space-y-3">
                    <h2 className="text-green-600 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3" /> Safe Actions
                    </h2>
                    <div className="space-y-2">
                        {comforts && comforts.length > 0 ? (
                            comforts.map((comfort, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                                    <div>
                                        <h3 className="text-green-800 font-bold text-base uppercase">{comfort}</h3>
                                        <p className="text-green-700 text-xs">Recommended Action</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400 italic pl-2">None selected.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* SOS Button */}
            <div className="absolute bottom-4 left-4 right-4">
                <button className="w-full bg-red-600 text-white rounded-full px-6 py-3 font-bold flex items-center justify-center gap-2 shadow-xl sos-pulse active:scale-95 transition-transform">
                    <ShieldAlert className="w-5 h-5" />
                    PANIC / HELP ME
                </button>
            </div>
        </div>
    );
};

export default ID;
