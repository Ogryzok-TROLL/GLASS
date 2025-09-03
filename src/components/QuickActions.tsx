import React from 'react';
import { ExternalLink, Star, Globe, Github, Mail, Settings } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

export const QuickActions = () => {
  const { settings, updateSettings } = useSettings();

  const defaultChips = [
    { label: 'GitHub', url: 'https://github.com', icon: Github, openIn: '_blank' },
    { label: 'Gmail', url: 'https://gmail.com', icon: Mail, openIn: '_blank' },
    { label: 'YouTube', url: 'https://youtube.com', icon: Star, openIn: '_blank' },
    { label: 'Google', url: 'https://google.com', icon: Globe, openIn: '_blank' }
  ];

  const chips = settings.quickActions?.chips || defaultChips;

  const handleChipClick = (chip: any) => {
    window.open(chip.url, chip.openIn || '_self');
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {chips.map((chip, index) => {
          const IconComponent = chip.icon || ExternalLink;
          
          return (
            <button
              key={index}
              onClick={() => handleChipClick(chip)}
              className="glass px-4 py-3 rounded-glass transition-all duration-300 hover:glow-subtle hover:scale-105 focus-accent group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              aria-label={`Quick link to ${chip.label}`}
            >
              <div className="flex items-center space-x-2">
                <IconComponent className="w-4 h-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                <span className="text-text font-medium">{chip.label}</span>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-text-muted text-xs">
          Quick access to your favorite sites
        </p>
      </div>
    </div>
  );
};