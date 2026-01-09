import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

const Track = () => {
    const [locations, setLocations] = useState([]);

    const fetchLocations = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/locations/');
            const data = await response.json();
            setLocations(data);
        } catch (error) {
            console.error('Error fetching locations:', error);
        }
    };

    const deleteLocation = async (locationId) => {
        try {
            await fetch(`http://127.0.0.1:8000/locations/${locationId}`, {
                method: 'DELETE',
            });
            fetchLocations(); // Refresh the list
        } catch (error) {
            console.error('Error deleting location:', error);
        }
    };

    useEffect(() => {
        fetchLocations();
    }, []);

    return (
        <div className="h-full flex flex-col relative">
            <div className="z-10 flex flex-col h-full p-6">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Safety Tracker</h1>

                <div className="space-y-2">
                    {locations.map(location => (
                        <div key={location.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-3">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${location.name}`} alt="Profile" className="w-10 h-10 rounded-full bg-gray-200" />
                                <div>
                                    <p className="text-sm font-bold text-slate-800">{location.name}</p>
                                    <p className="text-xs text-gray-500">{location.latitude}, {location.longitude}</p>
                                </div>
                            </div>
                            <button onClick={() => deleteLocation(location.id)} className="text-red-500 hover:text-red-700">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Track;
