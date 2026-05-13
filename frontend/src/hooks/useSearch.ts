'use client';

import { useState, useCallback, useMemo } from 'react';

export interface SearchResult {
  id: string;
  type: 'job' | 'company' | 'contact' | 'event' | 'note';
  title: string;
  subtitle: string;
  description?: string;
  url: string;
  timestamp?: Date;
  relevanceScore?: number;
}

// Mock data - in a real app, this would come from your API/database
const mockSearchData: SearchResult[] = [
  {
    id: '1',
    type: 'job',
    title: 'Senior Software Engineer',
    subtitle: 'TechCorp Inc.',
    description: 'Full-time remote position with React and Node.js',
    url: '/jobs/1',
    timestamp: new Date('2024-01-15')
  },
  {
    id: '2',
    type: 'company',
    title: 'Google',
    subtitle: 'Technology Company',
    description: '3 active applications',
    url: '/jobs?company=google'
  },
  {
    id: '3',
    type: 'job',
    title: 'Product Manager',
    subtitle: 'StartupXYZ',
    description: 'Leading product development for mobile apps',
    url: '/jobs/3',
    timestamp: new Date('2024-01-20')
  },
  {
    id: '4',
    type: 'event',
    title: 'Technical Interview',
    subtitle: 'DataCorp - Tomorrow 2:00 PM',
    description: 'System design and coding interview',
    url: '/calendar/4',
    timestamp: new Date('2024-01-25')
  },
  {
    id: '5',
    type: 'contact',
    title: 'Sarah Johnson',
    subtitle: 'HR Manager at CloudTech',
    description: 'sarah.johnson@cloudtech.com',
    url: '/contacts/5'
  },
  {
    id: '6',
    type: 'job',
    title: 'Frontend Developer',
    subtitle: 'DesignCo',
    description: 'React, TypeScript, Tailwind CSS',
    url: '/jobs/6',
    timestamp: new Date('2024-01-18')
  },
  {
    id: '7',
    type: 'note',
    title: 'Interview Notes - TechCorp',
    subtitle: 'Technical Interview Round',
    description: 'Questions about React hooks and performance optimization',
    url: '/notes/7'
  },
  {
    id: '8',
    type: 'job',
    title: 'DevOps Engineer',
    subtitle: 'CloudFirst Solutions',
    description: 'AWS, Docker, Kubernetes experience required',
    url: '/jobs/8',
    timestamp: new Date('2024-01-22')
  },
  {
    id: '9',
    type: 'company',
    title: 'Microsoft',
    subtitle: 'Technology Company',
    description: '1 pending application',
    url: '/jobs?company=microsoft'
  },
  {
    id: '10',
    type: 'event',
    title: 'Phone Screen',
    subtitle: 'TechCorp - Friday 10:00 AM',
    description: 'Initial screening call with recruiter',
    url: '/calendar/10',
    timestamp: new Date('2024-01-26')
  }
];

export function useSearch() {
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Google Software Engineer',
    'Remote Frontend',
    'Interview prep',
    'TechCorp'
  ]);

  const calculateRelevanceScore = useCallback((item: SearchResult, query: string): number => {
    const queryLower = query.toLowerCase();
    let score = 0;

    // Title match (highest weight)
    if (item.title.toLowerCase().includes(queryLower)) {
      score += 100;
      if (item.title.toLowerCase().startsWith(queryLower)) {
        score += 50; // Bonus for starting match
      }
    }

    // Subtitle match
    if (item.subtitle.toLowerCase().includes(queryLower)) {
      score += 50;
    }

    // Description match
    if (item.description?.toLowerCase().includes(queryLower)) {
      score += 25;
    }

    // Exact word matches get bonus
    const queryWords = queryLower.split(' ');
    const titleWords = item.title.toLowerCase().split(' ');
    const exactMatches = queryWords.filter(word => titleWords.includes(word)).length;
    score += exactMatches * 20;

    // Recent items get slight bonus
    if (item.timestamp) {
      const daysSinceCreated = (Date.now() - item.timestamp.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSinceCreated < 7) {
        score += 10; // Recent items get bonus
      }
    }

    return score;
  }, []);

  const search = useCallback(async (
    query: string,
    filters: {
      type?: 'all' | 'jobs' | 'companies' | 'events' | 'contacts' | 'notes';
      limit?: number;
    } = {}
  ): Promise<SearchResult[]> => {
    if (!query.trim()) {
      return [];
    }

    setIsSearching(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));

      let results = mockSearchData.filter(item => {
        // Text matching
        const matchesQuery = 
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          item.description?.toLowerCase().includes(query.toLowerCase());

        // Type filtering
        const matchesFilter = filters.type === 'all' || !filters.type ||
          (filters.type === 'jobs' && item.type === 'job') ||
          (filters.type === 'companies' && item.type === 'company') ||
          (filters.type === 'events' && item.type === 'event') ||
          (filters.type === 'contacts' && item.type === 'contact') ||
          (filters.type === 'notes' && item.type === 'note');

        return matchesQuery && matchesFilter;
      });

      // Calculate relevance scores and sort
      results = results
        .map(item => ({
          ...item,
          relevanceScore: calculateRelevanceScore(item, query)
        }))
        .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));

      // Apply limit
      if (filters.limit) {
        results = results.slice(0, filters.limit);
      }

      return results;

    } catch (error) {
      console.error('Search error:', error);
      return [];
    } finally {
      setIsSearching(false);
    }
  }, [calculateRelevanceScore]);

  const addToRecentSearches = useCallback((query: string) => {
    if (!query.trim()) return;
    
    setRecentSearches(prev => {
      const filtered = prev.filter(search => search !== query);
      return [query, ...filtered].slice(0, 10); // Keep last 10 searches
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const getPopularSearches = useMemo(() => [
    'Remote Software Engineer',
    'Frontend Developer',
    'Product Manager',
    'Data Scientist',
    'DevOps Engineer',
    'UX Designer',
    'Backend Developer',
    'Full Stack Developer'
  ], []);

  return {
    search,
    isSearching,
    recentSearches,
    addToRecentSearches,
    clearRecentSearches,
    getPopularSearches
  };
}