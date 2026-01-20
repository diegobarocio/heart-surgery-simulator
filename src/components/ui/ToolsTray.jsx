import React from 'react';
import { useSurgery, TOOLS } from '../../context/SurgeryContext';

const ToolsTray = () => {
    const { activeTool, selectTool } = useSurgery();

    const tools = [
        { id: TOOLS.ANTISEPTIC, label: 'Esponja (Antiséptico)', icon: '🧽' },
        { id: TOOLS.SCALPEL, label: 'Bisturí #10', icon: '🔪' },
        { id: TOOLS.SAW, label: 'Sierra Esternal', icon: '⚡' },
        { id: TOOLS.RETRACTOR, label: 'Separador Finochietto', icon: '🔧' },
        { id: TOOLS.FORCEPS, label: 'Pinzas/Tijeras', icon: '✂️' },
        { id: TOOLS.SUTURES, label: 'Sutura', icon: '🧵' },
    ];

    return (
        <div className="tools-tray" style={{
            background: 'var(--color-surface)',
            padding: '1rem',
            borderRadius: '12px 12px 0 0',
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            borderTop: '1px solid var(--color-surface-hover)',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.3)'
        }}>
            {tools.map((tool) => (
                <button
                    key={tool.id}
                    onClick={() => selectTool(tool.id)}
                    className={`tool-btn ${activeTool === tool.id ? 'active' : ''}`}
                    style={{
                        padding: '0.8rem 1.2rem',
                        borderRadius: '8px',
                        background: activeTool === tool.id ? 'var(--color-primary)' : 'var(--color-surface-hover)',
                        color: activeTool === tool.id ? '#0f172a' : 'var(--color-text)',
                        border: activeTool === tool.id ? '2px solid transparent' : '2px solid transparent',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                        minWidth: '100px',
                        transition: 'all 0.2s ease',
                        transform: activeTool === tool.id ? 'translateY(-5px)' : 'none'
                    }}
                >
                    <span style={{ fontSize: '1.5rem' }}>{tool.icon}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{tool.label}</span>
                </button>
            ))}
        </div>
    );
};

export default ToolsTray;
