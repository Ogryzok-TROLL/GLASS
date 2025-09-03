import React from 'react';
import { useSettings } from '@/hooks/useSettings';
import { ColorPicker } from './ColorPicker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

export const SettingsPanel = () => {
  const { settings, updateSettings } = useSettings();

  const updateThemeColor = (colorKey: string, value: string) => {
    updateSettings({
      theme: {
        ...settings.theme,
        colors: {
          ...settings.theme.colors,
          [colorKey]: value
        }
      }
    });
  };

  const updateGlassSetting = (key: string, value: number) => {
    updateSettings({
      theme: {
        ...settings.theme,
        glass: {
          ...settings.theme.glass,
          [key]: value
        }
      }
    });
  };

  return (
    <div className="p-6 space-y-6 max-h-full overflow-y-auto">
      <h3 className="text-lg font-semibold text-text">Настройки</h3>
      
      {/* Colors Section */}
      <div className="glass p-4 rounded-glass space-y-4">
        <h4 className="text-md font-medium text-text mb-4">Цвета</h4>
        
        <ColorPicker
          label="Фон"
          value={settings.theme.colors.bg}
          onChange={(value) => updateThemeColor('bg', value)}
        />
        
        <ColorPicker
          label="Поверхность"
          value={settings.theme.colors.surface}
          onChange={(value) => updateThemeColor('surface', value)}
        />
        
        <ColorPicker
          label="Акцент"
          value={settings.theme.colors.accent}
          onChange={(value) => updateThemeColor('accent', value)}
        />
        
        <ColorPicker
          label="Текст"
          value={settings.theme.colors.text}
          onChange={(value) => updateThemeColor('text', value)}
        />
      </div>

      {/* Glass Effects Section */}
      <div className="glass p-4 rounded-glass space-y-4">
        <h4 className="text-md font-medium text-text mb-4">Стеклянные эффекты</h4>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Прозрачность: {settings.theme.glass.opacity}</Label>
          <Slider
            value={[settings.theme.glass.opacity]}
            onValueChange={([value]) => updateGlassSetting('opacity', value)}
            min={0.05}
            max={0.5}
            step={0.01}
            className="w-full"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Размытие: {settings.theme.glass.blur}</Label>
          <Slider
            value={[settings.theme.glass.blur]}
            onValueChange={([value]) => updateGlassSetting('blur', value)}
            min={5}
            max={30}
            step={1}
            className="w-full"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Радиус: {settings.theme.glass.radius}</Label>
          <Slider
            value={[settings.theme.glass.radius]}
            onValueChange={([value]) => updateGlassSetting('radius', value)}
            min={5}
            max={40}
            step={1}
            className="w-full"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Тень: {settings.theme.glass.shadow}</Label>
          <Slider
            value={[settings.theme.glass.shadow]}
            onValueChange={([value]) => updateGlassSetting('shadow', value)}
            min={0}
            max={50}
            step={1}
            className="w-full"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Шум: {settings.theme.glass.noise}</Label>
          <Slider
            value={[settings.theme.glass.noise]}
            onValueChange={([value]) => updateGlassSetting('noise', value)}
            min={0}
            max={0.2}
            step={0.01}
            className="w-full"
          />
        </div>
      </div>

      {/* Autocomplete Settings */}
      <div className="glass p-4 rounded-glass space-y-4">
        <h4 className="text-md font-medium text-text mb-4">Автодополнение</h4>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Минимум символов</Label>
          <Input
            type="number"
            value={settings.search.autocomplete.minChars}
            onChange={(e) => updateSettings({
              search: {
                ...settings.search,
                autocomplete: {
                  ...settings.search.autocomplete,
                  minChars: parseInt(e.target.value) || 2
                }
              }
            })}
            className="glass border-glass-surface/20 text-text"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-sm text-text">Максимум результатов</Label>
          <Input
            type="number"
            value={settings.search.autocomplete.maxResults}
            onChange={(e) => updateSettings({
              search: {
                ...settings.search,
                autocomplete: {
                  ...settings.search.autocomplete,
                  maxResults: parseInt(e.target.value) || 8
                }
              }
            })}
            className="glass border-glass-surface/20 text-text"
          />
        </div>
      </div>
    </div>
  );
};