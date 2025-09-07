'use client';

import React from 'react';
import { format, parseISO } from 'date-fns';
import { Edit, Trash2, Calendar, Clock } from 'lucide-react';
import { JournalEntry, MOOD_EMOJIS, MOOD_LABELS } from '@/types/journal';

interface JournalEntryListProps {
  entries: JournalEntry[];
  onEdit?: (entry: JournalEntry) => void;
  onDelete?: (id: string) => void;
}

export default function JournalEntryList({ 
  entries, 
  onEdit, 
  onDelete 
}: JournalEntryListProps) {
  const formatDate = (dateString: string) => {
    try {
      return format(parseISO(dateString), 'EEEE, MMMM do, yyyy');
    } catch {
      return dateString;
    }
  };

  const formatTime = (timestamp: string) => {
    try {
      return format(parseISO(timestamp), 'h:mm a');
    } catch {
      return '';
    }
  };

  const truncateContent = (content: string, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No Journal Entries Yet</h3>
        <p className="text-gray-600">Start documenting your daily activities by creating your first entry!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        📚 Your Journal Entries ({entries.length})
      </h2>
      
      {entries.map((entry) => (
        <div key={entry.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 border-b border-blue-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{MOOD_EMOJIS[entry.mood]}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    📌 {entry.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {formatDate(entry.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {formatTime(entry.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      {MOOD_EMOJIS[entry.mood]} {MOOD_LABELS[entry.mood]}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                {onEdit && (
                  <button
                    onClick={() => onEdit(entry)}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Edit entry"
                  >
                    <Edit size={16} />
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => {
                      if (confirm('🗑️ Are you sure you want to delete this journal entry?')) {
                        onDelete(entry.id);
                      }
                    }}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete entry"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4">
            <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap mb-4">
              {truncateContent(entry.content)}
            </div>
            
            {/* Tags */}
            {entry.tags.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {entry.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    🏷️ {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
