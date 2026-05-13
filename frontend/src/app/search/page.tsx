'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  Filter, 
  Clock, 
  Briefcase, 
  Calendar, 
  FileText, 
  User,
  TrendingUp,
  History,
  X
} from 'lucide-react';
import { useSearch, SearchResult } from '../../hooks/useSearch';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'jobs' | 'companies' | 'events' | 'contacts' | 'notes'>('all');
  const [isLoading, setIsLoading] = useState(false);
  
  const { search, isSearching, recentSearches, addToRecentSearches, clearRecentSearches, getPopularSearches } = useSearch();

  // Initialize query from URL params
  useEffect(() => {
    const urlQuery = searchParams?.get('q');
    if (urlQuery) {
      setQuery(urlQuery);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const performSearch = async () => {
      setIsLoading(true);
      try {
        const searchResults = await search(query, { 
          type: selectedFilter,
          limit: 50 
        });
        setResults(searchResults);
      } catch (error) {
        console.error('Search failed:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      performSearch();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query, selectedFilter, search]);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'job':
        return <Briefcase className="h-5 w-5 text-blue-500" />;
      case 'company':
        return <Briefcase className="h-5 w-5 text-purple-500" />;
      case 'event':
        return <Calendar className="h-5 w-5 text-green-500" />;
      case 'contact':
        return <User className="h-5 w-5 text-orange-500" />;
      case 'note':
        return <FileText className="h-5 w-5 text-gray-500" />;
      default:
        return <Search className="h-5 w-5 text-gray-400" />;
    }
  };

  const handleResultClick = (result: SearchResult) => {
    addToRecentSearches(query);
    // Navigate to the result URL
    window.location.href = result.url;
  };

  const handleQuickSearch = (searchTerm: string) => {
    setQuery(searchTerm);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
  };

  const filterOptions = [
    { key: 'all', label: 'All', count: results.length },
    { key: 'jobs', label: 'Jobs', count: results.filter(r => r.type === 'job').length },
    { key: 'companies', label: 'Companies', count: results.filter(r => r.type === 'company').length },
    { key: 'events', label: 'Events', count: results.filter(r => r.type === 'event').length },
    { key: 'contacts', label: 'Contacts', count: results.filter(r => r.type === 'contact').length },
    { key: 'notes', label: 'Notes', count: results.filter(r => r.type === 'note').length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center mb-4">
            <Search className="h-8 w-8 mr-3 text-blue-600" />
            Search
          </h1>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, events, contacts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              autoFocus
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            )}
          </div>

          {/* Search Stats */}
          {query && (
            <div className="mt-4 text-sm text-gray-600">
              {isLoading || isSearching ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                  Searching...
                </div>
              ) : (
                <div>
                  {results.length > 0 ? (
                    `Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
                  ) : query.trim() ? (
                    `No results found for "${query}"`
                  ) : null}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h3>
              <div className="space-y-2">
                {filterOptions.map(({ key, label, count }) => (
                  <button
                    key={key}
                    onClick={() => setSelectedFilter(key as any)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedFilter === key
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span>{label}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      selectedFilter === key
                        ? 'bg-blue-200 text-blue-800'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <History className="h-5 w-5 mr-2" />
                    Recent
                  </h3>
                  <button
                    onClick={clearRecentSearches}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSearches.slice(0, 5).map((searchTerm, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickSearch(searchTerm)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center"
                    >
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      {searchTerm}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Popular
              </h3>
              <div className="space-y-2">
                {getPopularSearches.map((searchTerm, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSearch(searchTerm)}
                    className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {searchTerm}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {!query.trim() ? (
              <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Start searching</h3>
                <p className="text-gray-600 mb-6">
                  Search across your jobs, companies, events, contacts, and notes
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {getPopularSearches.slice(0, 4).map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickSearch(term)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((result) => (
                  <div
                    key={result.id}
                    onClick={() => handleResultClick(result)}
                    className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {getResultIcon(result.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 truncate">
                            {result.title}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                            result.type === 'job' ? 'bg-blue-100 text-blue-800' :
                            result.type === 'company' ? 'bg-purple-100 text-purple-800' :
                            result.type === 'event' ? 'bg-green-100 text-green-800' :
                            result.type === 'contact' ? 'bg-orange-100 text-orange-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {result.type}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-2">{result.subtitle}</p>
                        {result.description && (
                          <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                            {result.description}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          {result.timestamp && (
                            <p className="text-xs text-gray-400">
                              {result.timestamp.toLocaleDateString()}
                            </p>
                          )}
                          <span className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                            View →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {results.length === 0 && query.trim() && !isLoading && !isSearching && (
                  <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                    <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
                    <p className="text-gray-600 mb-6">
                      Try adjusting your search terms or filters
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {getPopularSearches.slice(0, 3).map((term, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickSearch(term)}
                          className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                        >
                          Try "{term}"
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}