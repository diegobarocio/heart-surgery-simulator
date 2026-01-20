import React, { createContext, useContext, useState, useEffect } from 'react';

const SurgeryContext = createContext();

export const STAGES = {
    PREP: 'PREPARATION',
    INCISION: 'INCISION',
    STERNOTOMY: 'STERNOTOMY',
    RETRACTION: 'RETRACTION',
    PERICARDIOTOMY: 'PERICARDIOTOMY',
    BYPASS: 'BYPASS_GRAFTING',
    CLOSURE: 'CLOSURE',
    COMPLETED: 'COMPLETED'
};

export const TOOLS = {
    NONE: 'none',
    SCALPEL: 'scalpel',
    SAW: 'sternal_saw',
    RETRACTOR: 'retractor',
    FORCEPS: 'forceps',
    SUTURES: 'sutures',
    ANTISEPTIC: 'antiseptic_sponge'
};

export const SurgeryProvider = ({ children }) => {
    const [stage, setStage] = useState(STAGES.PREP);
    const [activeTool, setActiveTool] = useState(TOOLS.NONE);
    const [vitals, setVitals] = useState({
        bpm: 75,
        bpSystolic: 120,
        bpDiastolic: 80,
        o2: 98,
        status: 'STABLE' // STABLE, CRITICAL, ARREST
    });
    const [progress, setProgress] = useState(0); // 0-100 progress within current stage
    const [message, setMessage] = useState("Bienvenido. Prepare al paciente desinfectando el área torácica.");

    // Effect to manage vitals based on stage
    useEffect(() => {
        const intervals = [];

        // Slight randomization for realism
        const bpmInterval = setInterval(() => {
            setVitals(v => ({
                ...v,
                bpm: v.status === 'ARREST' ? 0 : Math.max(40, Math.min(180, v.bpm + (Math.random() - 0.5) * 4))
            }));
        }, 2000);
        intervals.push(bpmInterval);

        return () => intervals.forEach(clearInterval);
    }, []);

    const advanceStage = () => {
        const stageOrder = Object.values(STAGES);
        const currentIndex = stageOrder.indexOf(stage);
        if (currentIndex < stageOrder.length - 1) {
            const nextStage = stageOrder[currentIndex + 1];
            setStage(nextStage);
            setProgress(0);
            updateMessageForStage(nextStage);
        }
    };

    const updateMessageForStage = (newStage) => {
        switch (newStage) {
            case STAGES.INCISION:
                setMessage("Área estéril. Use el BISTURÍ para realizar la incisión media.");
                break;
            case STAGES.STERNOTOMY:
                setMessage("Dermis abierta. Use la SIERRA OSCILANTE para dividir el esternón.");
                break;
            case STAGES.RETRACTION:
                setMessage("Esternón dividido. Use el SEPARADOR para exponer el corazón.");
                break;
            case STAGES.PERICARDIOTOMY:
                setMessage("Tórax abierto. Abra el pericardio con las PINZAS/TIJERAS.");
                break;
            case STAGES.BYPASS:
                setMessage("Corazón expuesto. Realice el injerto de bypass.");
                // Simulate a stress event
                setVitals(prev => ({ ...prev, bpm: 110, bpSystolic: 140, status: 'STRESS' }));
                break;
            case STAGES.CLOSURE:
                setMessage("Procedimiento exitoso. Cierre las incisiones.");
                setVitals(prev => ({ ...prev, bpm: 80, bpSystolic: 120, status: 'STABLE' }));
                break;
            case STAGES.COMPLETED:
                setMessage("¡Cirugía completada con éxito!");
                break;
            default:
                setMessage("Proceda con cuidado.");
        }
    };

    const selectTool = (tool) => {
        setActiveTool(tool);
        // Logic to give feedback if wrong tool is selected could go here
    };

    return (
        <SurgeryContext.Provider value={{
            stage,
            activeTool,
            selectTool,
            vitals,
            setVitals,
            progress,
            setProgress,
            advanceStage,
            message,
            setMessage
        }}>
            {children}
        </SurgeryContext.Provider>
    );
};

export const useSurgery = () => useContext(SurgeryContext);
