'use client';

import { useState } from 'react';
import { vocabCategories, verbWords, adjWords, advWords } from '@/data/vocabulary';
import NounScenes from '@/components/vocab/NounScenes';
import FillWords from '@/components/vocab/FillWords';
import Synonyms from '@/components/vocab/Synonyms';

type CategoryId = 'noun' | 'verb' | 'adj' | 'adv' | 'synonym';

const catColors: Record<CategoryId, string> = {
  noun: 'from-pink-400 to-rose-400',
  verb: 'from-sky-400 to-blue-400',
  adj: 'from-emerald-400 to-teal-400',
  adv: 'from-purple-400 to-violet-400',
  synonym: 'from-orange-400 to-amber-400',
};

const catBorders: Record<CategoryId, string> = {
  noun: '#f9a8d4',
  verb: '#60a5fa',
  adj: '#34d399',
  adv: '#a78bfa',
  synonym: '#fb923c',
};

const catGradients: Record<CategoryId, { from: string; to: string }> = {
  noun: { from: 'from-pink-100', to: 'to-rose-100' },
  verb: { from: 'from-sky-100', to: 'to-blue-100' },
  adj: { from: 'from-emerald-100', to: 'to-teal-100' },
  adv: { from: 'from-purple-100', to: 'to-violet-100' },
  synonym: { from: 'from-orange-100', to: 'to-amber-100' },
};

export default function VocabularyPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('noun');
  const [showFullDesc, setShowFullDesc] = useState(false);

  const renderContent = () => {
    switch (activeCategory) {
      case 'noun':
        return <NounScenes />;
      case 'verb':
        return <FillWords words={verbWords} typeName="学术动词" gradientFrom="from-sky-100" gradientTo="to-blue-100" borderColor="#60a5fa" />;
      case 'adj':
        return <FillWords words={adjWords} typeName="核心形容词" gradientFrom="from-emerald-100" gradientTo="to-teal-100" borderColor="#34d399" />;
      case 'adv':
        return <FillWords words={advWords} typeName="高频副词" gradientFrom="from-purple-100" gradientTo="to-violet-100" borderColor="#a78bfa" />;
      case 'synonym':
        return <Synonyms />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-pink-100 via-purple-100 to-sky-100 rounded-full text-sm font-medium text-purple-600 mb-4 shadow-sm">
          <span>📚</span>
          <span>IELTS Vocabulary · 雅思词汇</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
            可爱单词本
          </span>
          <span className="text-slate-700"> 🎀</span>
        </h1>
        <p className="text-slate-500">
          基于雅思Academic Word List学术词表 + 1200高频词，学的都是真正要考的！
        </p>
        <div className="flex justify-center gap-3 mt-3 text-lg">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>🌸</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>⭐</span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🦋</span>
          <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🌈</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {vocabCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as CategoryId);
                setShowFullDesc(false);
              }}
              className={`px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                isActive
                  ? `bg-gradient-to-r ${cat.color} text-white shadow-lg scale-105`
                  : 'bg-white text-slate-500 hover:text-slate-700 border-2 border-slate-100 hover:border-slate-200'
              }`}
              title={cat.desc}
            >
              <span className="mr-1.5">{cat.emoji}</span>
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Category Description */}
      <div className="text-center mb-6">
        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs text-slate-400 hover:text-slate-600 bg-white border border-slate-200 hover:border-slate-300 transition-all"
        >
          <span>{vocabCategories.find(c => c.id === activeCategory)?.desc}</span>
          <span className="text-slate-300">({vocabCategories.find(c => c.id === activeCategory)?.count}个主题)</span>
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {renderContent()}
      </div>

      {/* Footer */}
      <div className="text-center mt-12 text-slate-300 text-sm">
        <p>✨ 每天学习一点点，进步一大步 ✨</p>
        <div className="flex justify-center gap-1 mt-1 text-xs">
          <span>🎯</span><span>💪</span><span>🌟</span><span>🎉</span><span>📚</span>
        </div>
      </div>
    </div>
  );
}
