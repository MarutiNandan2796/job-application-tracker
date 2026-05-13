'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, Briefcase, Calendar, FileText, Filter, User } from 'lucide-react';
import { useSearch, SearchResult } from '../hooks/useSearch';

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchDropdown({ isOpen, onClose }: SearchDropdownProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'jobs' | 'companies' | 'events'>('all');
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const { search, isSearching, recentSearches, addToRecentSearches, getPopularSearches } = useSearch();

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const performSearch = async () => {
      try {
        const searchResults = await search(query, { 
          type: selectedFilter,
          limit: 10 
        });
        setResults(searchResults);
      } catch (error) {
        console.error('Search failed:', error);
        setResults([]);
      }
    };

    performSearch();
  }, [query, selectedFilter, search]);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'job':
        return <Briefcase className="h-4 w-4 text-blue-500" />;
      case 'company':
        return <Briefcase className="h-4 w-4 text-purple-500" />;
      case 'event':
        return <Calendar className="h-4 w-4 text-green-500" />;
      case 'contact':
        return <User className="h-4 w-4 text-orange-500" />;
      case 'note':
        return <FileText className="h-4 w-4 text-gray-500" />;
      default:
        return <Search className="h-4 w-4 text-gray-400" />;
    }
  };

  const handleResultClick = (result: SearchResult) => {
    addToRecentSearches(query);
    onClose();
    // Navigate to the result URL
    window.location.href = result.url;
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Search Panel */}
      <div className="absolute right-0 mt-2 w-96 max-w-lg bg-white rounded-lg shadow-xl border z-50 max-h-96 overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search jobs, companies, events..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="h-4 w-4 text-gray-400" />
              </button>
            )}
          </div>
          
          {/* Filter Tabs */}
          <div className="flex space-x-1 mt-3">
            {[
              { key: 'all', label: 'All', icon: Search },
              { key: 'jobs', label: 'Jobs', icon: Briefcase },
              { key: 'companies', label: 'Companies', icon: Briefcase },
              { key: 'events', label: 'Events', icon: Calendar }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSelectedFilter(key as any)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedFilter === key
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        <div className="max-h-80 overflow-y-auto">
          {isSearching ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-2 text-sm text-gray-500">Searching...</p>
            </div>
          ) : !query.trim() ? (
            <div className="p-6">
              <div className="text-center mb-6">
                <Search className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">Start typing to search...</p>
              </div>
              
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-2 flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    Recent searches:
                  </p>
                  <div className="space-y-1">
                    {recentSearches.slice(0, 3).map((search, index) => (
                      <button
                        key={index}
                        onClick={() => setQuery(search)}
                        className="w-full text-left px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <p className="text-xs text-gray-400 mb-2">Popular searches:</p>
                <div className="flex flex-wrap gap-2">
                  {getPopularSearches.slice(0, 4).map(term => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-xs text-gray-600 rounded transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No results found for "{query}"</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {results.map((result) => (
                <div
                  key={result.id}
                  onClick={() => handleResultClick(result)}
                  className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getResultIcon(result.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {result.title}
                        </p>
                        <span className="text-xs text-gray-400 capitalize bg-gray-100 px-2 py-1 rounded-full">
                          {result.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {result.subtitle}
                      </p>
                      {result.description && (
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {result.description}
                        </p>
                      )}
                      {result.timestamp && (
                        <p className="text-xs text-gray-400 mt-1">
                          {result.timestamp.toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          {results.length > 0 && (
            <p className="text-xs text-gray-500 text-center mb-3">
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </p>
          )}
          <button 
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm flex items-center justify-center space-x-2"
            onClick={() => {
              onClose();
              window.location.href = '/search' + (query ? `?q=${encodeURIComponent(query)}` : '');
            }}
          >
            <Search className="h-4 w-4" />
            <span>Open Full Search</span>
          </button>
        </div>
      </div>
    </>
  );
}