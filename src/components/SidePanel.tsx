import React, { useState } from 'react';
import { X, Settings, Info, Download, Upload, Copy, RotateCcw, Palette } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { SettingsPanel } from './SettingsPanel';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SidePanel = ({ isOpen, onClose }: SidePanelProps) => {
  const [activeTab, setActiveTab] = useState<'quick' | 'settings' | 'about'>('quick');
  const { settings, updateSettings, exportSettings, importSettings, resetSettings } = useSettings();

  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nebula-settings.json';
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const imported = JSON.parse(e.target?.result as string);
            importSettings(imported);
          } catch (error) {
            alert('Invalid settings file');
          }
        };
        reader.readAsText(file);
      }
    };
    
    input.click();
  };

  const handleCopySettings = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(settings, null, 2));
      // Could add toast notification here
    } catch (error) {
      console.error('Failed to copy settings');
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-96 glass-elevated border-r border-glass-surface/20 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-glass-surface/20">
          <h2 className="text-xl font-bold text-text">Nebula Control</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-glass-surface/20 transition-colors focus-accent"
            aria-label="Close panel"
          >
            <X className="w-5 h-5 text-text" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === 'quick' && (
            <div className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
              
              <button
                onClick={handleCopySettings}
                className="w-full glass p-3 rounded-glass transition-all duration-200 hover:glow-subtle focus-accent flex items-center space-x-3"
              >
                <Copy className="w-5 h-5 text-accent" />
                <span className="text-text">Copy Settings</span>
              </button>

              <button
                onClick={handleExport}
                className="w-full glass p-3 rounded-glass transition-all duration-200 hover:glow-subtle focus-accent flex items-center space-x-3"
              >
                <Download className="w-5 h-5 text-accent" />
                <span className="text-text">Export Settings</span>
              </button>

              <button
                onClick={handleImport}
                className="w-full glass p-3 rounded-glass transition-all duration-200 hover:glow-subtle focus-accent flex items-center space-x-3"
              >
                <Upload className="w-5 h-5 text-accent" />
                <span className="text-text">Import Settings</span>
              </button>

              <button
                onClick={() => {
                  if (confirm('Reset all settings to default?')) {
                    resetSettings();
                  }
                }}
                className="w-full glass p-3 rounded-glass transition-all duration-200 hover:glow-subtle focus-accent flex items-center space-x-3"
              >
                <RotateCcw className="w-5 h-5 text-accent" />
                <span className="text-text">Reset to Default</span>
              </button>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="flex-1 overflow-y-auto">
              <SettingsPanel />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text mb-4">About Nebula</h3>
              <div className="space-y-4 text-text-muted">
                <p>
                  Nebula is a beautiful, customizable search interface with liquid glass aesthetics 
                  and powerful features like fuzzy search, quick aliases, and full customization.
                </p>
                <div className="glass p-4 rounded-glass">
                  <h4 className="text-text font-medium mb-2">Features:</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Fuzzy autocomplete search</li>
                    <li>• Customizable quick actions</li>
                    <li>• Multiple search engines</li>
                    <li>• Keyboard shortcuts</li>
                    <li>• Import/Export settings</li>
                    <li>• Liquid glass design</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="border-t border-glass-surface/20 p-4">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full p-3 rounded-glass transition-all duration-200 flex items-center space-x-3 ${
                activeTab === 'settings' 
                  ? 'bg-accent/20 text-accent glow-subtle' 
                  : 'glass hover:glow-subtle text-text'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`w-full p-3 rounded-glass transition-all duration-200 flex items-center space-x-3 ${
                activeTab === 'about' 
                  ? 'bg-accent/20 text-accent glow-subtle' 
                  : 'glass hover:glow-subtle text-text'
              }`}
            >
              <Info className="w-5 h-5" />
              <span>About</span>
            </button>
          </nav>
        </div>
      </div>
    </>
  );
};