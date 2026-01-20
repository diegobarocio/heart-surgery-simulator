import React, { useEffect, useState } from 'react';
import { useSurgery } from '../../context/SurgeryContext';

const VitalsMonitor = () => {
    const { vitals } = useSurgery();
    const [trace, setTrace] = useState([]);

    // Simulate ECG trace (visual only)
    useEffect(() => {
        const updateTrace = () => {
            setTrace(prev => {
                const newTrace = [...prev, Math.random() * 20 + 40]; // Simple noise around a baseline
                if (newTrace.length > 50) newTrace.shift();
                return newTrace;
            });
        };
        const interval = setInterval(updateTrace, 50);
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'STABLE': return 'var(--color-success)';
            case 'STRESS': return 'var(--color-warning)';
            case 'CRITICAL':
            case 'ARREST': return 'var(--color-danger)';
            default: return 'var(--color-text)';
        }
    };

    return (
        <div className="vitals-monitor" style={{
            background: '#000',
            border: '4px solid #333',
            borderRadius: '8px',
            padding: '1rem',
            fontFamily: 'monospace',
            color: getStatusColor(vitals.status),
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '1rem',
            boxShadow: '0 0 20px rgba(0,0,0,0.5)'
        }}>
            <div className="vital-group">
                <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.7 }}>HR (BPM)</label>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{Math.round(vitals.bpm)}</span>
                <div className="ecg-line" style={{
                    height: '40px',
                    background: `linear-gradient(90deg, transparent 0%, ${getStatusColor(vitals.status)} 50%, transparent 100%)`,
                    opacity: 0.5,
                    width: '100%',
                    animation: 'pulse 1s infinite'
                }}></div>
            </div>

            <div className="vital-group">
                <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.7 }}>BP (mmHg)</label>
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
                    {Math.round(vitals.bpSystolic)} / {Math.round(vitals.bpDiastolic)}
                </div>
            </div>

            <div className="vital-group">
                <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.7 }}>SpO2 (%)</label>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#38bdf8' }}>{Math.round(vitals.o2)}</span>
            </div>

            <style>{`
        @keyframes pulse {
          0% { transform: scaleX(0.8); opacity: 0.3; }
          50% { transform: scaleX(1); opacity: 0.8; }
          100% { transform: scaleX(0.8); opacity: 0.3; }
        }
      `}</style>
        </div>
    );
};

export default VitalsMonitor;
