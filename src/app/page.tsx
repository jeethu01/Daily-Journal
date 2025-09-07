'use client';

import { useState, useEffect } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import JournalEntryForm from '@/components/JournalEntryForm';
import JournalEntryList from '@/components/JournalEntryList';
import JournalFiltersComponent from '@/components/JournalFilters';
import { 
  JournalEntry, 
  CreateJournalEntryInput, 
  JournalFilters 
} from '@/types/journal';
import { storageUtils } from '@/lib/storage';

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [filters, setFilters] = useState<JournalFilters>({});
  const [filteredEntries, setFilteredEntries] = useState<JournalEntry[]>([]);

  // Load entries from localStorage on component mount
  useEffect(() => {
    const loadedEntries = storageUtils.getAllEntries();
    setEntries(loadedEntries);
    setFilteredEntries(loadedEntries);
  }, []);

  // Apply filters whenever entries or filters change
  useEffect(() => {
    let result = entries;

    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      result = result.filter(entry => 
        entry.title.toLowerCase().includes(searchLower) ||
        entry.content.toLowerCase().includes(searchLower) ||
        entry.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Mood filter
    if (filters.mood) {
      result = result.filter(entry => entry.mood === filters.mood);
    }

    // Date range filter
    if (filters.dateFrom) {
      result = result.filter(entry => entry.date >= filters.dateFrom!);
    }
    if (filters.dateTo) {
      result = result.filter(entry => entry.date <= filters.dateTo!);
    }

    setFilteredEntries(result);
  }, [entries, filters]);

  const handleCreateEntry = (input: CreateJournalEntryInput) => {
    const newEntry = storageUtils.createEntry(input);
    setEntries(storageUtils.getAllEntries());
    setShowForm(false);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleUpdateEntry = (input: CreateJournalEntryInput) => {
    if (editingEntry) {
      storageUtils.updateEntry(editingEntry.id, {
        title: input.title,
        content: input.content,
        mood: input.mood,
        tags: input.tags,
        date: input.date
      });
      setEntries(storageUtils.getAllEntries());
      setEditingEntry(null);
      setShowForm(false);
    }
  };

  const handleDeleteEntry = (id: string) => {
    storageUtils.deleteEntry(id);
    setEntries(storageUtils.getAllEntries());
  };

  return (
    <div className="bg-gradient-to-r from-[#C8A2C8] via-[#EE82EE] via-[#87CEEB] to-[#4682B4]">
      {/* Header */}
      <div className="bg-[#000000] shadow-sm border-b border-blue-100">
        <div className="mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white gap-3">
              📝 Daily Journal
            </h1>
            
            <button
              onClick={() => {
                setEditingEntry(null);
                setShowForm(!showForm);
              }}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md"
            >
              {showForm ? (
                <>
                  📋 View Entries
                  <BookOpen size={18} />
                </>
              ) : (
                <>
                  New Entry
                  <Plus size={18} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen max-w-4xl mx-auto px-6 py-8">
        {showForm ? (
          <JournalEntryForm
            onSubmit={editingEntry ? handleUpdateEntry : handleCreateEntry}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
            initialData={editingEntry ? {
              title: editingEntry.title,
              content: editingEntry.content,
              mood: editingEntry.mood,
              tags: editingEntry.tags,
              date: editingEntry.date
            } : undefined}
          />
        ) : (
          <>
            <JournalFiltersComponent
              filters={filters}
              onFiltersChange={setFilters}
            />
            
            <JournalEntryList
              entries={filteredEntries}
              onEdit={handleEditEntry}
              onDelete={handleDeleteEntry}
            />
          </>
        )}
      </div>

      {/* Footer */}
      {/* <div className="bg-white border-t border-blue-100 mt-12">
        <div className="max-w-4xl mx-auto px-6 py-4 text-center text-gray-500 text-sm">
          🌟 Made with ❤️ for tracking your daily journey 🌟
        </div>
      </div> */}
{/* <div className="bg-black border-t border-blue-100 mt-12">
  <div className="max-w-4xl mx-auto px-6 py-6 text-center text-white text-sm flex flex-col gap-2">
    <span>🌟 Made with <span className="text-pink-500">❤️</span> for tracking your daily journey 🌟</span>
    <span>&copy; {new Date().getFullYear()} Daily Journal. All rights reserved.</span>
    <a
      href="https://github.com/jeethu01"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      GitHub
    </a>
  </div>
</div> */}
{/* Footer */}
<div className="bg-black border-t border-blue-100 mt-12">
  <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between text-white text-sm">
    {/* Center and right content */}
    <div className="flex flex-col items-center flex-1">
      <span>🌟 Made with <span className="text-pink-500">❤️</span> for tracking your daily journey 🌟 by Jeethu singh</span>
      <span>&copy; {new Date().getFullYear()} Daily Journal. All rights reserved.</span>
    </div>
    {/* GitHub icon and link on the left */}
    <a
      href="https://github.com/jeethu01"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-blue-400 hover:underline"
      aria-label="GitHub"
    >
      {/* GitHub SVG icon */}
      <svg width="24" height="24" fill="currentColor" className="inline-block" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.804 5.624-5.475 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    </a>
  </div>
</div>

</div>
  );
}
