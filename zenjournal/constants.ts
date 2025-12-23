
import { Language } from './types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    appTitle: 'ZenJournal',
    newEntry: 'New Entry',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    settings: 'Settings',
    language: 'Language',
    font: 'Font',
    fontSize: 'Font Size',
    color: 'Text Color',
    titlePlaceholder: 'Title...',
    contentPlaceholder: 'What is on your mind?',
    noEntries: 'No entries yet. Start writing your story.',
    back: 'Back',
    edit: 'Edit',
    personalization: 'Personalization',
    uploadImage: 'Add Image',
    reflect: 'Gemini Reflection',
    reflecting: 'Reflecting...',
    profile: 'Profile',
    logout: 'Logout'
  },
  fa: {
    appTitle: 'ذِن ژورنال',
    newEntry: 'یادداشت جدید',
    save: 'ذخیره',
    cancel: 'لغو',
    delete: 'حذف',
    settings: 'تنظیمات',
    language: 'زبان',
    font: 'قلم',
    fontSize: 'اندازه قلم',
    color: 'رنگ متن',
    titlePlaceholder: 'عنوان...',
    contentPlaceholder: 'چه در ذهن دارید؟',
    noEntries: 'هنوز مطلبی وجود ندارد. داستان خود را شروع کنید.',
    back: 'بازگشت',
    edit: 'ویرایش',
    personalization: 'شخصی‌سازی',
    uploadImage: 'افزودن تصویر',
    reflect: 'تأمل با جمینای',
    reflecting: 'در حال تأمل...',
    profile: 'پروفایل',
    logout: 'خروج'
  }
};

export const FONTS = [
  { id: 'sans', name: 'Modern Sans' },
  { id: 'serif', name: 'Classic Serif' },
  { id: 'mono', name: 'Minimal Mono' },
  { id: 'vazir', name: 'Vazir (Persian)' }
];

export const COLORS = [
  '#1F2937', // Default
  '#4B5563', // Grey
  '#059669', // Emerald
  '#2563EB', // Blue
  '#7C3AED', // Violet
  '#DB2777', // Pink
  '#D97706', // Amber
];
