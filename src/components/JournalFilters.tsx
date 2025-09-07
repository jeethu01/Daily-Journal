'use client';

import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { 
  JournalFilters, 
  Mood, 
  MOOD_EMOJIS, 
  MOOD_LABELS 
} from '@/types/journal';

interface JournalFiltersProps {
  filters: JournalFilters;
  onFiltersChange: (filters: JournalFilters) => void;
}

export default function JournalFiltersComponent({ 
  filters, 
  onFiltersChange 
}: JournalFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilters = (updates: Partial<JournalFilters>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  const clearFilters = () => {
    onFiltersChange({});
    setIsExpanded(false);
  };

  const hasActiveFilters = Boolean(
    filters.searchTerm || 
    filters.mood || 
    filters.dateFrom || 
    filters.dateTo || 
    (filters.tags && filters.tags.length > 0)
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      {/* Search Bar */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="🔍 Search your journal entries..."
          value={filters.searchTerm || ''}
          onChange={(e) => updateFilters({ searchTerm: e.target.value })}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Filter size={18} />
          <span>🎯 Advanced Filters</span>
          {hasActiveFilters && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              Active
            </span>
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X size={14} />
            Clear All
          </button>
        )}
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
          {/* Mood Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              😊 Filter by Mood
            </label>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => updateFilters({ mood: undefined })}
                className={`px-3 py-2 rounded-lg border transition-colors ${
                  !filters.mood
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                🌟 All Moods
              </button>
              {(Object.keys(MOOD_EMOJIS) as Mood[]).map((moodOption) => (
                <button
                  key={moodOption}
                  onClick={() => updateFilters({ mood: moodOption })}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg border transition-colors ${
                    filters.mood === moodOption
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <span>{MOOD_EMOJIS[moodOption]}</span>
                  <span className="text-sm">{MOOD_LABELS[moodOption]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Date Range Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📅 Date Range
            </label>
            <div className="flex gap-3 items-center">
              <div>
                <label className="block text-xs text-gray-500 mb-1">From</label>
                <input
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => updateFilters({ dateFrom: e.target.value || undefined })}
                  className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="pt-5 text-gray-400">→</div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">To</label>
                <input
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => updateFilters({ dateTo: e.target.value || undefined })}
                  className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
