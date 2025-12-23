
export type Language = 'en' | 'fa';

export type FontType = 'sans' | 'serif' | 'mono' | 'vazir';

export interface UserPreferences {
  defaultFont: FontType;
  preferredFontSize: number;
  preferredLanguage: Language;
  preferredColor: string;
}

export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  font: FontType;
  fontSize: number;
  color: string;
}

export interface UserProfile {
  id: string;
  email: string;
  preferences: UserPreferences;
}

export type View = 'list' | 'editor' | 'settings' | 'detail';
