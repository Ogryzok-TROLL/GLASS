import { useState, useEffect, useMemo, useCallback } from 'react';
import { NebulaSettings } from './useSettings';

export interface Suggestion {
  text: string;
  type: 'history' | 'alias' | 'completion';
  priority: number;
  url?: string;
}

export const useAutoComplete = (query: string, settings: NebulaSettings) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    if (!query || query.length < settings.search.autocomplete.minChars) {
      return [];
    }

    const results: Suggestion[] = [];

    // Add alias matches
    if (settings.aliases) {
      settings.aliases.forEach(alias => {
        alias.triggers.forEach(trigger => {
          if (fuzzyMatch(trigger, query) || trigger.toLowerCase().includes(query.toLowerCase())) {
            results.push({
              text: trigger,
              type: 'alias',
              priority: alias.priority || 1,
              url: alias.url
            });
          }
        });
      });
    }

    // Add history matches
    if (settings.history) {
      settings.history.forEach(historyItem => {
        if (fuzzyMatch(historyItem, query) || historyItem.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            text: historyItem,
            type: 'history',
            priority: 0.5
          });
        }
      });
    }

    // Sort by priority and relevance
    return results
      .sort((a, b) => {
        // First by type priority (aliases first)
        if (a.type !== b.type) {
          const typeOrder = { alias: 3, history: 2, completion: 1 };
          return typeOrder[b.type] - typeOrder[a.type];
        }
        
        // Then by priority
        if (a.priority !== b.priority) {
          return b.priority - a.priority;
        }
        
        // Then by string similarity
        const aScore = getSimilarityScore(a.text, query);
        const bScore = getSimilarityScore(b.text, query);
        return bScore - aScore;
      })
      .slice(0, settings.search.autocomplete.maxResults);
  }, [query, settings.aliases, settings.history, settings.search.autocomplete]);

  useEffect(() => {
    setShowSuggestions(suggestions.length > 0);
    setSelectedIndex(-1);
  }, [suggestions]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!showSuggestions) return false;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        return true;
        
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        return true;
        
      case 'Escape':
        e.preventDefault();
        setShowSuggestions(false);
        setSelectedIndex(-1);
        return true;
        
      case 'Tab':
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          e.preventDefault();
          selectSuggestion(selectedIndex);
          return true;
        }
        break;
    }
    
    return false;
  }, [showSuggestions, selectedIndex, suggestions]);

  const selectSuggestion = useCallback((index: number) => {
    const suggestion = suggestions[index];
    if (!suggestion) return;

    if (suggestion.type === 'alias' && suggestion.url) {
      window.location.href = suggestion.url;
    } else {
      // For history items, we could trigger a search or just set the query
      // This would need to be handled by the parent component
    }
    
    setShowSuggestions(false);
    setSelectedIndex(-1);
  }, [suggestions]);

  const clearSuggestions = useCallback(() => {
    setShowSuggestions(false);
    setSelectedIndex(-1);
  }, []);

  return {
    suggestions,
    selectedIndex,
    showSuggestions,
    handleKeyDown,
    selectSuggestion,
    clearSuggestions
  };
};

// Fuzzy matching algorithm
const fuzzyMatch = (str: string, pattern: string): boolean => {
  const patternLower = pattern.toLowerCase();
  const strLower = str.toLowerCase();
  
  let patternIndex = 0;
  let strIndex = 0;
  
  while (patternIndex < patternLower.length && strIndex < strLower.length) {
    if (patternLower[patternIndex] === strLower[strIndex]) {
      patternIndex++;
    }
    strIndex++;
  }
  
  return patternIndex === patternLower.length;
};

// Calculate similarity score for sorting
const getSimilarityScore = (str: string, query: string): number => {
  const strLower = str.toLowerCase();
  const queryLower = query.toLowerCase();
  
  // Exact match gets highest score
  if (strLower === queryLower) return 100;
  
  // Starts with query gets high score
  if (strLower.startsWith(queryLower)) return 80;
  
  // Contains query gets medium score
  if (strLower.includes(queryLower)) return 60;
  
  // Fuzzy match gets lower score
  if (fuzzyMatch(str, query)) return 40;
  
  return 0;
};