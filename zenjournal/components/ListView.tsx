
import React from 'react';
import { JournalEntry, Language } from '../types';

interface ListViewProps {
  entries: JournalEntry[];
  onAdd: () => void;
  onSettings: () => void;
  onSelect: (entry: JournalEntry) => void;
  t: Record<string, string>;
  lang: Language;
}

const ListView: React.FC<ListViewProps> = ({ entries, onAdd, onSettings, onSelect, t, lang }) => {
  return (
    <div className="flex flex-col h-screen">
      <header className="p-6 pb-2 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-800">{t.appTitle}</h1>
        <button 
          onClick={onSettings}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-4">
        {entries.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 text-center">
            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <p>{t.noEntries}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map(entry => (
              <div 
                key={entry.id} 
                onClick={() => onSelect(entry)}
                className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98] group"
              >
                <div className="flex gap-4">
                  {entry.imageUrl && (
                    <img src={entry.imageUrl} alt="" className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  )}
                  <div className="flex-1 overflow-hidden">
                    <h3 className="text-lg font-semibold text-gray-900 truncate mb-1" style={{ color: entry.color }}>
                      {entry.title || (lang === 'en' ? 'Untitled' : 'بدون عنوان')}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                      {entry.content}
                    </p>
                    <time className="block mt-2 text-xs text-gray-400 font-mono">
                      {new Date(entry.createdAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US')}
                    </time>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <div className="p-6 sticky bottom-0">
        <button 
          onClick={onAdd}
          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-200 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
          {t.newEntry}
        </button>
      </div>
    </div>
  );
};

export default ListView;
