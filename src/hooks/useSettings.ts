import { useState, useEffect } from 'react';

export interface NebulaSettings {
  version: string;
  theme: {
    name: string;
    colors: {
      bg: string;
      surface: string;
      accent: string;
      text: string;
    };
    glass: {
      opacity: number;
      blur: number;
      radius: number;
      shadow: number;
      noise: number;
    };
  };
  search: {
    engine: string;
    engines: Record<string, string>;
    autocomplete: {
      minChars: number;
      maxResults: number;
      debounce: number;
      fuzzy: boolean;
    };
  };
  aliases: Array<{
    triggers: string[];
    url: string;
    priority: number;
  }>;
  quickActions: {
    chips: Array<{
      label: string;
      url: string;
      icon?: any;
      openIn: string;
    }>;
  };
  history: string[];
}

const defaultSettings: NebulaSettings = {
  version: '1.0.0',
  theme: {
    name: 'Nebula',
    colors: {
      bg: '#0a0810',
      surface: '#0f0b1a',
      accent: '#8a2be2',
      text: '#e9e6f5'
    },
    glass: {
      opacity: 0.16,
      blur: 14,
      radius: 20,
      shadow: 28,
      noise: 0.05
    }
  },
  search: {
    engine: 'google',
    engines: {
      google: 'https://www.google.com/search?q={q}',
      duckduckgo: 'https://duckduckgo.com/?q={q}',
      yandex: 'https://yandex.ru/search/?text={q}'
    },
    autocomplete: {
      minChars: 2,
      maxResults: 8,
      debounce: 150,
      fuzzy: true
    }
  },
  aliases: [
    { triggers: ['youtube', 'yt', 'ютуб'], url: 'https://youtube.com', priority: 1 },
    { triggers: ['github', 'gh'], url: 'https://github.com', priority: 1 },
    { triggers: ['gmail', 'mail'], url: 'https://gmail.com', priority: 1 },
  ],
  quickActions: {
    chips: []
  },
  history: []
};

const STORAGE_KEY = 'nebula_settings';

export const useSettings = () => {
  const [settings, setSettings] = useState<NebulaSettings>(defaultSettings);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const saveSettings = (newSettings: Partial<NebulaSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const updateSettings = (updates: Partial<NebulaSettings>) => {
    saveSettings(updates);
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportSettings = () => {
    return JSON.stringify(settings, null, 2);
  };

  const importSettings = (importedSettings: Partial<NebulaSettings>) => {
    const merged = { ...defaultSettings, ...importedSettings };
    saveSettings(merged);
  };

  const addToHistory = (query: string) => {
    if (!query.trim()) return;
    
    const newHistory = [query, ...settings.history.filter(h => h !== query)].slice(0, 100);
    updateSettings({ history: newHistory });
  };

  return {
    settings,
    updateSettings,
    resetSettings,
    exportSettings,
    importSettings,
    addToHistory,
    loadSettings,
    saveSettings
  };
};