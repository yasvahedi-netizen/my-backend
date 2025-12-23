
import React from 'react';
import { JournalEntry } from '../types';

interface DetailViewProps {
  entry: JournalEntry;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  t: Record<string, string>;
}

const DetailView: React.FC<DetailViewProps> = ({ entry, onBack, onEdit, onDelete, t }) => {
  const confirmDelete = () => {
    if (window.confirm('Are you sure you want to delete this memory?')) {
      onDelete();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <header className="p-4 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10 border-b border-gray-50">
        <button onClick={onBack} className="flex items-center text-gray-500">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t.back}
        </button>
        <div className="flex gap-2">
          <button onClick={confirmDelete} className="p-2 text-red-400 hover:bg-red-50 rounded-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button onClick={onEdit} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-8">
        {entry.imageUrl && (
          <img src={entry.imageUrl} alt="" className="w-full h-64 object-cover rounded-3xl mb-8 shadow-sm" />
        )}
        
        <time className="text-gray-400 text-sm font-mono block mb-4">
          {new Date(entry.createdAt).toLocaleDateString(undefined, { dateStyle: 'full' })}
        </time>
        
        <h2 
          className={`text-3xl font-bold mb-6 font-${entry.font}`} 
          style={{ color: entry.color }}
        >
          {entry.title}
        </h2>
        
        <div 
          className={`leading-relaxed font-${entry.font} whitespace-pre-wrap`}
          style={{ fontSize: `${entry.fontSize}px`, color: entry.color }}
        >
          {entry.content}
        </div>
      </main>
    </div>
  );
};

export default DetailView;
