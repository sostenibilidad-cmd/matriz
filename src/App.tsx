/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './components/DashboardView';
import MatrixView from './components/MatrixView';
import SegmentationView from './components/SegmentationView';
import AlertsView from './components/AlertsView';
import ClientsView from './components/ClientsView';
import RiskBankView from './components/RiskBankView';
import OnboardingView from './components/OnboardingView';
import CultureView from './components/CultureView';
import ContextAnalysisView from './components/ContextAnalysisView';
import SelfAssessmentView from './components/SelfAssessmentView';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOnboarded, setIsOnboarded] = useState(false);

  const handleOnboardingComplete = (data: any) => {
    console.log('Onboarding data:', data);
    setIsOnboarded(true);
  };

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'context': return <ContextAnalysisView />;
      case 'culture': return <CultureView />;
      case 'self-assessment': return <SelfAssessmentView />;
      case 'matrix': return <MatrixView />;
      case 'risk-bank': return <RiskBankView />;
      case 'segmentation': return <SegmentationView />;
      case 'alerts': return <AlertsView />;
      case 'clients': return <ClientsView />;
      default: return <DashboardView />;
    }
  };

  if (!isOnboarded) {
    return <OnboardingView onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex min-h-screen bg-brand-light font-sans selection:bg-brand-blue/20 selection:text-brand-blue">
      {/* Sidebar fixed */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto">
            {renderView()}
          </div>
        </main>
        
        <footer className="px-8 py-4 bg-white border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <p>© 2026 RiskTech 360 Colombia • v4.2.0</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-blue transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Privacidad</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Soporte Técnico</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
