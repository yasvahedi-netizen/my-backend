
import { JournalEntry, UserProfile, UserPreferences } from '../types';

const KEYS = {
  ENTRIES: 'zenjournal_entries',
  PROFILE: 'zenjournal_profile'
};

const DEFAULT_PREFS: UserPreferences = {
  defaultFont: 'serif',
  preferredFontSize: 18,
  preferredLanguage: 'en',
  preferredColor: '#1F2937'
};

const DEFAULT_PROFILE: UserProfile = {
  id: 'user_1',
  email: 'journaler@example.com',
  preferences: DEFAULT_PREFS
};

export const storage = {
  getEntries: (): JournalEntry[] => {
    const data = localStorage.getItem(KEYS.ENTRIES);
    return data ? JSON.parse(data) : [];
  },
  saveEntries: (entries: JournalEntry[]) => {
    localStorage.setItem(KEYS.ENTRIES, JSON.stringify(entries));
  },
  getProfile: (): UserProfile => {
    const data = localStorage.getItem(KEYS.PROFILE);
    return data ? JSON.parse(data) : DEFAULT_PROFILE;
  },
  saveProfile: (profile: UserProfile) => {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  }
};
