
import React from 'react';
import { UserProfile, FontType, Language } from '../types';
import { FONTS, COLORS } from '../constants';

interface SettingsViewProps {
  profile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
  onBack: () => void;
  t: Record<string, string>;
}

const SettingsView: React.FC<SettingsViewProps> = ({ profile, onUpdate, onBack, t }) => {
  const updatePref = (key: keyof UserProfile['preferences'], value: any) => {
    onUpdate({
      ...profile,
      preferences: {
        ...profile.preferences,
        [key]: value
      }
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="p-4 flex items-center bg-white border-b border-gray-100">
        <button onClick={onBack} className="p-2 text-gray-500 rounded-lg mr-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">{t.settings}</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Profile Card */}
        <section className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold text-xl">
              {profile.email[0].toUpperCase()}
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">{t.profile}</h2>
              <p className="text-gray-500 text-sm">{profile.email}</p>
            </div>
          </div>
        </section>

        {/* Localization */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">{t.language}</h3>
          <div className="bg-white rounded-3xl overflow-hidden divide-y divide-gray-50 shadow-sm">
            <button 
              onClick={() => updatePref('preferredLanguage', 'en')}
              className="w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span>English</span>
              {profile.preferences.preferredLanguage === 'en' && (
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </button>
            <button 
              onClick={() => updatePref('preferredLanguage', 'fa')}
              className="w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span>فارسی (Persian)</span>
              {profile.preferences.preferredLanguage === 'fa' && (
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
        </section>

        {/* Defaults */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">{t.personalization}</h3>
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-6">
            <div className="space-y-3">
              <label className="text-sm text-gray-600 block">{t.font}</label>
              <div className="grid grid-cols-2 gap-2">
                {FONTS.map(f => (
                  <button
                    key={f.id}
                    onClick={() => updatePref('defaultFont', f.id)}
                    className={`p-3 text-sm rounded-xl border-2 transition-all font-${f.id} ${profile.preferences.defaultFont === f.id ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-100 bg-gray-50'}`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm text-gray-600 block">{t.fontSize} ({profile.preferences.preferredFontSize}px)</label>
              <input 
                type="range" 
                min="12" 
                max="32" 
                step="2"
                value={profile.preferences.preferredFontSize}
                onChange={e => updatePref('preferredFontSize', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm text-gray-600 block">{t.color}</label>
              <div className="flex flex-wrap gap-3">
                {COLORS.map(c => (
                  <button 
                    key={c}
                    onClick={() => updatePref('preferredColor', c)}
                    className={`w-8 h-8 rounded-full border-2 ${profile.preferences.preferredColor === c ? 'border-gray-800 scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <button 
          className="w-full p-4 bg-white text-red-500 rounded-3xl font-semibold shadow-sm hover:bg-red-50 transition-colors"
        >
          {t.logout}
        </button>
      </main>
    </div>
  );
};

export default SettingsView;
