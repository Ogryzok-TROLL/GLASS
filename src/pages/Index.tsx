import React, { useState, useEffect, useCallback } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { QuickActions } from '@/components/QuickActions';
import { SidePanel } from '@/components/SidePanel';
import { MenuIcon } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

import logo from '@/assets/logo.png';

const Index = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const { settings } = useSettings();
  
  const togglePanel = useCallback(() => {
    setIsPanelOpen(prev => !prev);
  }, []);


  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Header with burger menu */}
      <header className="absolute top-4 right-4 z-50">
        <button
          onClick={togglePanel}
          className="glass p-3 rounded-glass transition-all duration-300 hover:glow-subtle focus-accent group"
          aria-label="Open settings panel"
        >
          <MenuIcon className="w-5 h-5 text-text transition-transform duration-300 group-hover:scale-110" />
        </button>
      </header>

      {/* Main content */}
      <main className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* Logo */}
        <div className="mb-12 animate-fade-in">
          <img 
            src={logo} 
            alt="Nebula Search" 
            className="h-24 w-auto drop-shadow-2xl animate-glow"
          />
        </div>

        {/* Search section */}
        <div className="w-full max-w-2xl space-y-6 animate-scale-in">
          <SearchBar />
          <QuickActions />
        </div>

      </main>

      {/* Side Panel */}
      <SidePanel isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} />
    </div>
  );
};

export default Index;