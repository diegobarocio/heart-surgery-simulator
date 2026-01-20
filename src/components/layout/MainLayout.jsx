import React from 'react';
import VitalsMonitor from '../ui/VitalsMonitor';
import ToolsTray from '../ui/ToolsTray';
import PatientView from '../simulation/PatientView';

const MainLayout = () => {
    return (
        <div className="main-layout" style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            width: '100vw',
            background: 'var(--color-background)'
        }}>
            {/* Header / Vitals Header */}
            <header style={{
                padding: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'var(--color-surface)',
                borderBottom: '1px solid var(--color-surface-hover)'
            }}>
                <h1 style={{ fontSize: '1.2rem', color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Simulador Quirúrgico Cardíaco v1.0
                </h1>
                <div style={{ width: '400px' }}>
                    <VitalsMonitor />
                </div>
            </header>

            {/* Main Surgical Field */}
            <main style={{
                flex: 1,
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden'
            }}>
                <PatientView />
            </main>

            {/* Footer / Tools */}
            <footer style={{
                width: '100%',
                zIndex: 10
            }}>
                <ToolsTray />
            </footer>
        </div>
    );
};

export default MainLayout;
