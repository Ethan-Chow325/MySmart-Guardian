import React, { useState } from 'react';

const BubbleButton = ({ label, type, icon, onToggle }) => {
    const [selected, setSelected] = useState(false);

    const handleClick = () => {
        setSelected(!selected);
        onToggle(label, !selected);
    };

    return (
        <button
            className={`bubble-select border border-gray-200 bg-white px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-gray-50 ${selected ? 'selected' : ''}`}
            onClick={handleClick}
            data-type={type}
            data-icon={icon}
        >
            {label}
        </button>
    );
};

export default BubbleButton;
