import React, { useState } from 'react';
import { useSurgery, STAGES, TOOLS } from '../../context/SurgeryContext';

const PatientView = () => {
    const { stage, activeTool, advanceStage, message } = useSurgery();
    const [layers, setLayers] = useState({
        skinOpen: false,
        sternumDivided: false,
        retracted: false,
        pericardiumOpen: false,
        bypassDone: false,
        closed: false
    });

    // Simplified SVG paths (abstract representation)
    const paths = {
        chest: "M100,100 Q250,50 400,100 T700,100 L700,600 Q400,650 100,600 Z",
        incisionLine: "M400,150 L400,550",
        sternum: "M380,150 L380,550 L420,550 L420,150 Z",
        heart: "M400,300 C300,200 200,350 400,500 C600,350 500,200 400,300 Z"
    };

    const handleInteraction = (target) => {
        switch (stage) {
            case STAGES.PREP:
                if (activeTool === TOOLS.ANTISEPTIC && target === 'skin') {
                    advanceStage();
                }
                break;
            case STAGES.INCISION:
                if (activeTool === TOOLS.SCALPEL && target === 'incision-zone') {
                    setLayers(prev => ({ ...prev, skinOpen: true }));
                    advanceStage();
                }
                break;
            case STAGES.STERNOTOMY:
                if (activeTool === TOOLS.SAW && target === 'sternum') {
                    setLayers(prev => ({ ...prev, sternumDivided: true }));
                    advanceStage();
                }
                break;
            case STAGES.RETRACTION:
                if (activeTool === TOOLS.RETRACTOR && target === 'chest-cavity') {
                    setLayers(prev => ({ ...prev, retracted: true }));
                    advanceStage();
                }
                break;
            case STAGES.PERICARDIOTOMY:
                if ((activeTool === TOOLS.FORCEPS || activeTool === TOOLS.SCALPEL) && target === 'pericardium') {
                    setLayers(prev => ({ ...prev, pericardiumOpen: true }));
                    advanceStage();
                }
                break;
            case STAGES.BYPASS:
                if (activeTool === TOOLS.SUTURES && target === 'heart') {
                    setLayers(prev => ({ ...prev, bypassDone: true }));
                    advanceStage();
                }
                break;
            case STAGES.CLOSURE:
                if (activeTool === TOOLS.SUTURES && target === 'chest-cavity') {
                    setLayers({
                        skinOpen: false,
                        sternumDivided: false,
                        retracted: false,
                        pericardiumOpen: false,
                        bypassDone: true,
                        closed: true
                    });
                    advanceStage();
                }
                break;
            default:
                break;
        }
    };

    return (
        <div className="patient-view" style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: '#334155', // Surgical drape color
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
        }}>

            {/* Surgical Drape Hole */}
            <div style={{
                width: '600px',
                height: '600px',
                background: '#e2e8f0', // Skin tone
                borderRadius: '50% 50% 40% 40%',
                position: 'relative',
                boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)',
                cursor: activeTool !== TOOLS.NONE ? 'crosshair' : 'default'
            }}
                onClick={() => handleInteraction('skin')}
            >
                <svg viewBox="0 0 800 800" style={{ width: '100%', height: '100%' }}>

                    {/* Skin / Chest Surface */}
                    {!layers.retracted && !layers.skinOpen && (
                        <rect x="0" y="0" width="800" height="800" fill="transparent" onClick={(e) => {
                            e.stopPropagation();
                            handleInteraction('skin');
                        }} />
                    )}

                    {/* Incision Line Guide (visible in Incision Stage) */}
                    {stage === STAGES.INCISION && (
                        <line
                            x1="400" y1="150" x2="400" y2="550"
                            stroke="red" strokeWidth="5" strokeDasharray="10,5"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleInteraction('incision-zone');
                            }}
                            style={{ cursor: 'pointer' }}
                        />
                    )}

                    {/* Open Chest Cavity */}
                    {layers.skinOpen && (
                        <g>
                            {/* Underlying Tissue/Sternum */}
                            <path d={paths.chest} fill="#d1d5db" />
                            {!layers.sternumDivided && (
                                <rect x="380" y="150" width="40" height="400" fill="#fcd34d" rx="10"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleInteraction('sternum');
                                    }} />
                            )}

                            {/* Divided Sternum */}
                            {layers.sternumDivided && !layers.retracted && (
                                <g onClick={(e) => { e.stopPropagation(); handleInteraction('chest-cavity'); }}>
                                    <rect x="360" y="150" width="30" height="400" fill="#fcd34d" rx="5" />
                                    <rect x="410" y="150" width="30" height="400" fill="#fcd34d" rx="5" />
                                </g>
                            )}
                        </g>
                    )}

                    {/* Retracted Chest - Deep View */}
                    {layers.retracted && (
                        <g>
                            {/* Ribcage spread */}
                            <ellipse cx="400" cy="350" rx="200" ry="250" fill="#7f1d1d" />

                            {/* Pericardium (Sac) */}
                            {!layers.pericardiumOpen && (
                                <ellipse cx="400" cy="350" rx="120" ry="150" fill="#cbd5e1" opacity="0.8"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleInteraction('pericardium');
                                    }} />
                            )}

                            {/* Exposed Heart */}
                            {layers.pericardiumOpen && (
                                <g className="heart-group" onClick={(e) => { e.stopPropagation(); handleInteraction('heart'); }}>
                                    <path d={paths.heart} fill="#ef4444" className="beating-heart" style={{
                                        animation: stage === STAGES.BYPASS || stage === STAGES.CLOSURE ? 'none' : 'beat 1s infinite'
                                    }} />
                                    {layers.bypassDone && (
                                        <path d="M350,250 Q450,250 420,400" fill="none" stroke="white" strokeWidth="8" />
                                    )}
                                </g>
                            )}
                        </g>
                    )}

                    {/* Retractor (Visual only) */}
                    {layers.retracted && !layers.closed && (
                        <rect x="150" y="300" width="50" height="100" fill="#94a3b8" />
                    )}
                    {layers.retracted && !layers.closed && (
                        <rect x="600" y="300" width="50" height="100" fill="#94a3b8" />
                    )}

                    {/* Suture Lines (Closure) */}
                    {layers.closed && (
                        <line x1="400" y1="150" x2="400" y2="550" stroke="#000" strokeWidth="3" />
                    )}

                </svg>

                {/* CSS Animations */}
                <style>{`
            @keyframes beat {
                0% { transform: scale(1); }
                15% { transform: scale(1.02); }
                30% { transform: scale(1); }
                45% { transform: scale(1.02); }
                60% { transform: scale(1); }
            }
            .beating-heart {
                transform-origin: center;
            }
        `}</style>
            </div>

            {/* Selection/Action Feedback */}
            <div style={{
                position: 'absolute',
                top: '20px',
                background: 'rgba(0,0,0,0.7)',
                padding: '10px 20px',
                borderRadius: '20px',
                color: '#fff',
                pointerEvents: 'none'
            }}>
                {message}
            </div>
        </div>
    );
};

export default PatientView;
