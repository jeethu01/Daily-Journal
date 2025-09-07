'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';
import { Plus, Save, X } from 'lucide-react';
import { 
  CreateJournalEntryInput, 
  Mood, 
  MOOD_EMOJIS, 
  MOOD_LABELS, 
  ACTIVITY_EMOJIS 
} from '@/types/journal';

interface JournalEntryFormProps {
  onSubmit: (entry: CreateJournalEntryInput) => void;
  onCancel?: () => void;
  initialData?: Partial<CreateJournalEntryInput>;
}

export default function JournalEntryForm({ 
  onSubmit, 
  onCancel, 
  initialData 
}: JournalEntryFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [mood, setMood] = useState<Mood>(initialData?.mood || 'neutral');
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [newTag, setNewTag] = useState('');
  const [date, setDate] = useState(
    initialData?.date || format(new Date(), 'yyyy-MM-dd')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('📝 Please fill in both title and content!');
      return;
    }

    onSubmit({
      title: title.trim(),
      content: content.trim(),
      mood,
      tags,
      date
    });

    // Reset form
    setTitle('');
    setContent('');
    setMood('neutral');
    setTags([]);
    setDate(format(new Date(), 'yyyy-MM-dd'));
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const insertEmoji = (emoji: string) => {
    const textarea = document.getElementById('content') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent = content.slice(0, start) + emoji + content.slice(end);
      setContent(newContent);
      
      // Focus back to textarea and set cursor position
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + emoji.length, start + emoji.length);
      }, 0);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        📝 New Journal Entry
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date Input */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            📅 Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Title Input */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            📌 Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What did you do today?"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        {/* Mood Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            😊 How are you feeling?
          </label>
          <div className="flex gap-2 flex-wrap">
            {(Object.keys(MOOD_EMOJIS) as Mood[]).map((moodOption) => (
              <button
                key={moodOption}
                type="button"
                onClick={() => setMood(moodOption)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                  mood === moodOption
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <span className="text-xl">{MOOD_EMOJIS[moodOption]}</span>
                <span className="text-sm font-medium">{MOOD_LABELS[moodOption]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Emoji Picker */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🎭 Quick Emojis (click to add to content)
          </label>
          <div className="flex gap-1 flex-wrap">
            {ACTIVITY_EMOJIS.map((emoji, index) => (
              <button
                key={index}
                type="button"
                onClick={() => insertEmoji(emoji)}
                className="text-xl p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title={`Add ${emoji} to your entry`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Content Textarea */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
            📖 Your Daily Story
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tell me about your day... What happened? How did you feel? What did you learn?"
            rows={6}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical"
            required
          />
        </div>

        {/* Tags Input */}
        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
            🏷️ Tags
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              placeholder="Add a tag..."
              className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="button"
              onClick={addTag}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-1"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
          
          {tags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  🏷️ {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <Save size={18} />
            💾 Save Entry
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
