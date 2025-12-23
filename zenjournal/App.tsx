
import React, { useState, useEffect, useMemo } from 'react';
import { View, JournalEntry, UserProfile, Language } from './types';
import { TRANSLATIONS } from './constants';
import { storage } from './services/storage';
import ListView from './components/ListView';
import EditorView from './components/EditorView';
import SettingsView from './components/SettingsView';
import DetailView from './components/DetailView';

const App: React.FC = () => {
  const [view, setView] = useState<View>('list');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [profile, setProfile] = useState<UserProfile>(storage.getProfile());
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    setEntries(storage.getEntries());
  }, []);

  useEffect(() => {
    const dir = profile.preferences.preferredLanguage === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = profile.preferences.preferredLanguage;
  }, [profile.preferences.preferredLanguage]);

  const t = useMemo(() => TRANSLATIONS[profile.preferences.preferredLanguage], [profile.preferences.preferredLanguage]);

  const handleSaveEntry = (entry: JournalEntry) => {
    const exists = entries.find(e => e.id === entry.id);
    let newEntries;
    if (exists) {
      newEntries = entries.map(e => e.id === entry.id ? entry : e);
    } else {
      newEntries = [entry, ...entries];
    }
    setEntries(newEntries);
    storage.saveEntries(newEntries);
    setView('list');
  };

  const handleDeleteEntry = (id: string) => {
    const newEntries = entries.filter(e => e.id !== id);
    setEntries(newEntries);
    storage.saveEntries(newEntries);
    setView('list');
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    storage.saveProfile(newProfile);
  };

  const navigateToEditor = (entry?: JournalEntry) => {
    setCurrentEntry(entry || null);
    setView('editor');
  };

  const navigateToDetail = (entry: JournalEntry) => {
    setCurrentEntry(entry);
    setView('detail');
  };

  return (
    <div className={`min-h-screen max-w-md mx-auto bg-white shadow-xl transition-all duration-300 font-${profile.preferences.defaultFont}`}>
      {view === 'list' && (
        <ListView 
          entries={entries} 
          onAdd={() => navigateToEditor()} 
          onSettings={() => setView('settings')} 
          onSelect={navigateToDetail}
          t={t}
          lang={profile.preferences.preferredLanguage}
        />
      )}
      {view === 'editor' && (
        <EditorView 
          entry={currentEntry} 
          profile={profile}
          onSave={handleSaveEntry} 
          onCancel={() => setView('list')} 
          t={t}
        />
      )}
      {view === 'detail' && currentEntry && (
        <DetailView 
          entry={currentEntry} 
          onBack={() => setView('list')} 
          onEdit={() => setView('editor')}
          onDelete={() => handleDeleteEntry(currentEntry.id)}
          t={t}
        />
      )}
      {view === 'settings' && (
        <SettingsView 
          profile={profile} 
          onUpdate={handleUpdateProfile} 
          onBack={() => setView('list')} 
          t={t}
        />
      )}
    </div>
  );
};

export default App;
