import React from 'react';
import { SurgeryProvider } from './context/SurgeryContext';
import MainLayout from './components/layout/MainLayout';

function App() {
  return (
    <SurgeryProvider>
      <MainLayout />
    </SurgeryProvider>
  );
}

export default App;
