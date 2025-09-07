import { JournalEntry, CreateJournalEntryInput } from '@/types/journal';
import { format } from 'date-fns';

const STORAGE_KEY = 'daily-journal-entries';

export const storageUtils = {
  // Get all journal entries
  getAllEntries(): JournalEntry[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  // Save all journal entries
  saveAllEntries(entries: JournalEntry[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  // Create a new journal entry
  createEntry(input: CreateJournalEntryInput): JournalEntry {
    const now = new Date().toISOString();
    const date = input.date || format(new Date(), 'yyyy-MM-dd');
    
    const newEntry: JournalEntry = {
      id: crypto.randomUUID(),
      date,
      title: input.title,
      content: input.content,
      mood: input.mood,
      tags: input.tags,
      createdAt: now,
      updatedAt: now
    };

    const entries = this.getAllEntries();
    entries.push(newEntry);
    
    // Sort entries by date (newest first)
    entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    this.saveAllEntries(entries);
    return newEntry;
  },

  // Update an existing journal entry
  updateEntry(id: string, updates: Partial<Omit<JournalEntry, 'id' | 'createdAt'>>): JournalEntry | null {
    const entries = this.getAllEntries();
    const entryIndex = entries.findIndex(entry => entry.id === id);
    
    if (entryIndex === -1) return null;
    
    const updatedEntry = {
      ...entries[entryIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    entries[entryIndex] = updatedEntry;
    this.saveAllEntries(entries);
    
    return updatedEntry;
  },

  // Delete a journal entry
  deleteEntry(id: string): boolean {
    const entries = this.getAllEntries();
    const filteredEntries = entries.filter(entry => entry.id !== id);
    
    if (filteredEntries.length === entries.length) return false;
    
    this.saveAllEntries(filteredEntries);
    return true;
  },

  // Get entry by date
  getEntryByDate(date: string): JournalEntry | null {
    const entries = this.getAllEntries();
    return entries.find(entry => entry.date === date) || null;
  },

  // Get entries for a date range
  getEntriesInRange(startDate: string, endDate: string): JournalEntry[] {
    const entries = this.getAllEntries();
    return entries.filter(entry => {
      return entry.date >= startDate && entry.date <= endDate;
    });
  }
};
