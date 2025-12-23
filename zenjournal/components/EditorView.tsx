
import React, { useState, useRef } from 'react';
import { JournalEntry, UserProfile, FontType } from '../types';
import { FONTS, COLORS } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface EditorViewProps {
  entry: JournalEntry | null;
  profile: UserProfile;
  onSave: (entry: JournalEntry) => void;
  onCancel: () => void;
  t: Record<string, string>;
}

const EditorView: React.FC<EditorViewProps> = ({ entry, profile, onSave, onCancel, t }) => {
  const [title, setTitle] = useState(entry?.title || '');
  const [content, setContent] = useState(entry?.content || '');
  const [imageUrl, setImageUrl] = useState(entry?.imageUrl || '');
  const [font, setFont] = useState<FontType>(entry?.font || profile.preferences.defaultFont);
  const [fontSize, setFontSize] = useState(entry?.fontSize || profile.preferences.preferredFontSize);
  const [color, setColor] = useState(entry?.color || profile.preferences.preferredColor);
  const [isReflecting, setIsReflecting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const newEntry: JournalEntry = {
      id: entry?.id || Date.now().toString(),
      userId: profile.id,
      title,
      content,
      imageUrl,
      createdAt: entry?.createdAt || new Date().toISOString(),
      font,
      fontSize,
      color
    };
    onSave(newEntry);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGeminiReflect = async () => {
    if (!content.trim()) return;
    setIsReflecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I wrote a journal entry: "${title}\n\n${content}". Give me one short, thoughtful reflection question to help me go deeper into this thought. Answer in ${profile.preferences.preferredLanguage === 'fa' ? 'Persian' : 'English'}.`,
        config: { systemInstruction: "You are a gentle journaling coach." }
      });
      if (response.text) {
        setContent(prev => prev + "\n\n--- Reflection ---\n" + response.text);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsReflecting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      <header className="p-4 flex justify-between items-center border-b border-gray-100">
        <button onClick={onCancel} className="text-gray-500 hover:text-gray-700 px-3 py-1 rounded-lg">
          {t.cancel}
        </button>
        <button 
          onClick={handleSave} 
          disabled={!content.trim()}
          className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-medium shadow-sm disabled:opacity-50 disabled:bg-gray-400"
        >
          {t.save}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4">
        {/* Media */}
        {imageUrl && (
          <div className="relative mb-6 rounded-2xl overflow-hidden group">
            <img src={imageUrl} alt="" className="w-full h-48 object-cover" />
            <button 
              onClick={() => setImageUrl('')}
              className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Inputs */}
        <input 
          type="text" 
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder={t.titlePlaceholder}
          className={`w-full text-2xl font-bold border-none focus:ring-0 placeholder-gray-300 font-${font}`}
          style={{ color }}
        />
        <textarea 
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder={t.contentPlaceholder}
          className={`w-full mt-4 border-none focus:ring-0 placeholder-gray-300 resize-none font-${font}`}
          style={{ fontSize: `${fontSize}px`, color, minHeight: '300px' }}
        />
      </div>

      {/* Toolbar */}
      <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-4">
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex-shrink-0 flex items-center gap-1 text-sm text-gray-600 bg-white border px-3 py-1.5 rounded-lg active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {t.uploadImage}
          </button>

          <button 
            onClick={handleGeminiReflect}
            disabled={isReflecting || !content}
            className={`flex-shrink-0 flex items-center gap-1 text-sm ${isReflecting ? 'bg-indigo-100 text-indigo-400' : 'bg-indigo-50 text-indigo-600'} border-indigo-100 border px-3 py-1.5 rounded-lg active:scale-95`}
          >
            <svg className={`w-4 h-4 ${isReflecting ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {isReflecting ? t.reflecting : t.reflect}
          </button>
        </div>

        <div className="flex justify-between items-center gap-4">
          {/* Font Selection */}
          <select 
            value={font} 
            onChange={e => setFont(e.target.value as FontType)}
            className="text-xs bg-white border border-gray-200 rounded-md px-2 py-1"
          >
            {FONTS.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>

          {/* Color Swatches */}
          <div className="flex items-center gap-2">
            {COLORS.map(c => (
              <button 
                key={c}
                onClick={() => setColor(c)}
                className={`w-5 h-5 rounded-full border-2 ${color === c ? 'border-gray-800 scale-125' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          {/* Font Size Selector */}
          <div className="flex items-center gap-2">
            <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="p-1 bg-gray-200 rounded text-xs">-</button>
            <span className="text-xs w-6 text-center">{fontSize}</span>
            <button onClick={() => setFontSize(Math.min(48, fontSize + 2))} className="p-1 bg-gray-200 rounded text-xs">+</button>
          </div>
        </div>
      </div>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};

export default EditorView;
