import { useEffect } from 'react';

interface HotkeyHandlers {
  [key: string]: () => void | boolean;
}

export const useHotkeys = (handlers: HotkeyHandlers) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Build key combination string
      const parts: string[] = [];
      
      if (event.ctrlKey) parts.push('ctrl');
      if (event.metaKey) parts.push('cmd');
      if (event.altKey) parts.push('alt');
      if (event.shiftKey) parts.push('shift');
      
      // Add the key
      const key = event.key.toLowerCase();
      if (!['control', 'meta', 'alt', 'shift'].includes(key)) {
        parts.push(key);
      }
      
      const keyCombo = parts.join('+');
      
      // Check if we have a handler for this combination
      const handler = handlers[keyCombo];
      if (handler) {
        const result = handler();
        if (result !== false) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlers]);
};

export const parseKeyCombo = (combo: string): string => {
  // Normalize key combination format
  return combo
    .toLowerCase()
    .split('+')
    .map(k => k.trim())
    .sort((a, b) => {
      const order = ['ctrl', 'cmd', 'alt', 'shift'];
      const aIndex = order.indexOf(a);
      const bIndex = order.indexOf(b);
      
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      
      return a.localeCompare(b);
    })
    .join('+');
};