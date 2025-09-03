import React, { useState, useRef, useEffect } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { useAutoComplete } from '@/hooks/useAutoComplete';


export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { settings } = useSettings();
  const { 
    suggestions, 
    selectedIndex, 
    showSuggestions,
    handleKeyDown,
    selectSuggestion,
    clearSuggestions
  } = useAutoComplete(query, settings);


  const handleSearch = () => {
    if (!query.trim()) return;

    // Check for quick routes (aliases)
    const alias = settings.aliases?.find(a => 
      a.triggers.some(trigger => 
        trigger.toLowerCase().includes(query.toLowerCase()) ||
        fuzzyMatch(trigger, query)
      )
    );

    if (alias) {
      window.location.href = alias.url;
      return;
    }

    // Regular search
    const searchEngine = settings.search.engines[settings.search.engine];
    const searchUrl = searchEngine.replace('{q}', encodeURIComponent(query));
    window.location.href = searchUrl;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (handleKeyDown(e)) {
      return; // handled by autocomplete
    }

    if (e.key === 'Enter') {
      if (selectedIndex >= 0 && suggestions.length > 0) {
        selectSuggestion(selectedIndex);
      } else {
        handleSearch();
      }
    }
  };

  // Fuzzy matching function
  const fuzzyMatch = (str: string, pattern: string) => {
    const patternLower = pattern.toLowerCase();
    const strLower = str.toLowerCase();
    let i = 0;
    let j = 0;
    
    while (i < patternLower.length && j < strLower.length) {
      if (patternLower[i] === strLower[j]) {
        i++;
      }
      j++;
    }
    
    return i === patternLower.length;
  };

  return (
    <div className="relative w-full">
      {/* Search input */}
      <div className={`glass-elevated rounded-glass transition-all duration-300 ${
        isSearchFocused ? 'glow scale-[1.02]' : 'hover:glow-subtle'
      }`}>
        <div className="flex items-center p-4">
          <Search className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => {
              setIsSearchFocused(false);
              setTimeout(clearSuggestions, 150); // delay for click handling
            }}
            placeholder="Search the cosmos or enter a quick command..."
            className="flex-1 bg-transparent text-text text-lg placeholder-text-muted outline-none"
            aria-label="Search input"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            onClick={handleSearch}
            className="ml-4 p-2 rounded-lg bg-gradient-accent text-white transition-all duration-200 hover:scale-105 focus-accent"
            aria-label="Search"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Autocomplete dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full mt-2 w-full glass-elevated rounded-glass overflow-hidden z-50 animate-slide-up">
          <div className="max-h-64 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => selectSuggestion(index)}
                className={`w-full px-4 py-3 text-left transition-all duration-150 hover:bg-accent/10 focus:bg-accent/10 ${
                  index === selectedIndex ? 'bg-accent/20 text-accent' : 'text-text'
                } border-b border-glass-surface/20 last:border-b-0`}
              >
                <div className="flex items-center justify-between">
                  <span className="truncate">{suggestion.text}</span>
                  {suggestion.type === 'alias' && (
                    <span className="text-xs text-accent bg-accent/20 px-2 py-1 rounded-full ml-2">
                      Quick
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};