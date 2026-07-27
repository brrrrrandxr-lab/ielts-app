'use client';

import { useState } from 'react';
import { nounScenes } from '@/data/vocabulary';
import SpeakerButton from '@/components/SpeakerButton';

function getImgUrl(word: string, w = 300, h = 200): string {
  const key = word.split('/')[0].trim().replace(/\s+/g, '-').toLowerCase();
  return `https://picsum.photos/seed/${key}/${w}/${h}`;
}

function getSceneImg(scene: string, w = 1200, h = 500): string {
  // 用场景英文关键词作为固定seed，保证每次同一场景图不变
  const key = scene.split(' ').slice(0, 2).join('-').toLowerCase();
  return `https://picsum.photos/seed/scene-${key}/${w}/${h}`;
}

export default function NounScenes() {
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [revealedWords, setRevealedWords] = useState<Set<number>>(new Set());
  const [showChinese, setShowChinese] = useState<Set<number>>(new Set());
  const [imgFallback, setImgFallback] = useState<Set<string>>(new Set());

  const scenes = nounScenes;
  const scene = scenes[activeSceneIdx];

  const toggleReveal = (id: number) => {
    setRevealedWords((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleChinese = (id: number) => {
    setShowChinese((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const revealAll = () => {
    const allIds = scene.items.map(i => i.id);
    if (revealedWords.size === allIds.length) setRevealedWords(new Set());
    else setRevealedWords(new Set(allIds));
  };

  return (
    <div>
      {/* Scene Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {scenes.map((s, i) => (
          <button
            key={s.id}
            onClick={() => { setActiveSceneIdx(i); setRevealedWords(new Set()); setShowChinese(new Set()); }}
            className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
              activeSceneIdx === i
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg shadow-pink-200 scale-105'
                : 'bg-white text-slate-600 hover:bg-pink-50 border-2 border-pink-100 hover:border-pink-200'
            }`}
          >
            <span className="mr-1.5">{s.sceneEmoji}</span>
            {s.scene.split(' ')[0]}
          </button>
        ))}
      </div>

      <div>
        {/* Scene Hero Image */}
        <div className="relative mb-6 rounded-2xl overflow-hidden h-48 md:h-56 bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getSceneImg(scene.scene)}
            alt={scene.scene}
            className="w-full h-full object-cover"
            onError={(e) => {
              const el = e.target as HTMLImageElement;
              el.style.display = 'none';
              el.parentElement!.className = 'relative mb-6 rounded-2xl h-48 md:h-56 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex items-end p-6';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl flex items-end p-6">
            <div>
              <div className="text-3xl mb-1">{scene.sceneEmoji}</div>
              <h3 className="text-xl font-bold text-white">{scene.scene}</h3>
              <p className="text-sm text-white/80">{scene.description}</p>
            </div>
          </div>
        </div>

        {/* Items Grid */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-sm border-2 border-pink-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🖼️</span>
              <span className="font-bold text-pink-700">场景单词</span>
              <span className="text-xs text-pink-400 bg-pink-50 px-2 py-0.5 rounded-full">{scene.items.length} 个单词</span>
            </div>
            <button onClick={revealAll} className="px-3 py-1.5 text-xs font-medium bg-pink-100 text-pink-600 rounded-full hover:bg-pink-200 transition-colors">
              {revealedWords.size === scene.items.length ? '全部收起' : '全部展开'}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {scene.items.map((item) => {
              const isError = imgFallback.has(String(item.id));
              return (
                <div
                  key={item.id}
                  className={`relative group rounded-2xl text-center transition-all duration-300 cursor-pointer border-2 overflow-hidden ${
                    revealedWords.has(item.id)
                      ? 'bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200 shadow-md'
                      : 'bg-white border-slate-100 hover:border-pink-200 hover:shadow-sm'
                  }`}
                  onClick={() => toggleReveal(item.id)}
                >
                  {/* 真实图片 */}
                  {!isError ? (
                    <div className="w-full h-24 overflow-hidden bg-slate-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getImgUrl(item.word)}
                        alt={item.word}
                        className="w-full h-full object-cover"
                        onError={() => setImgFallback(prev => new Set(prev).add(String(item.id)))}
                      />
                    </div>
                  ) : (
                    <div className="w-full h-24 flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
                      <span className="text-3xl">{item.emoji}</span>
                    </div>
                  )}
                  <div className="p-2">
                    {revealedWords.has(item.id) ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-1">
                          <p className="font-bold text-pink-600 text-xs">{item.word}</p>
                          <SpeakerButton text={item.word} size="sm" />
                        </div>
                        <p className="text-[9px] text-pink-400 bg-pink-100 px-2 py-0.5 rounded-full inline-block">{item.chinese}</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-0.5 py-1">
                        <p className="text-xs text-slate-300 font-medium">点击</p>
                        <span className="text-pink-300 text-lg">?</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Word List - 只有单词发音，没有句子发音 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-sm border-2 border-pink-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">📝</span>
            <span className="font-bold text-pink-700">单词详解</span>
            <span className="text-xs text-slate-400 ml-2">🔊 点击喇叭听单词发音</span>
          </div>
          <div className="space-y-3">
            {scene.items.map((item) => (
              <div key={item.id} className={`rounded-2xl p-4 border-2 transition-all duration-300 ${revealedWords.has(item.id) ? 'border-pink-200 bg-gradient-to-r from-pink-50 to-white' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-sm w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600 flex-shrink-0 mt-0.5">{item.id}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`font-bold cursor-pointer hover:text-pink-600 transition-colors ${revealedWords.has(item.id) ? 'text-pink-600' : 'text-slate-400'}`} onClick={() => toggleReveal(item.id)}>
                        {revealedWords.has(item.id) ? item.word : '••••••'}
                      </span>
                      <SpeakerButton text={item.word} lang="us" size="sm" />
                      <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full cursor-pointer hover:bg-pink-200 transition-colors" onClick={() => toggleChinese(item.id)}>
                        {showChinese.has(item.id) ? item.chinese : '中文'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 italic mt-1">{item.sentence.replace(item.word, '______')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-6 bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-4 border-2 border-pink-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-pink-600 font-medium">🌟 学习进度</span>
            <span className="text-pink-400">{revealedWords.size} / {scene.items.length} 个已查看</span>
          </div>
          <div className="mt-2 bg-pink-100 rounded-full h-3 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-500" style={{ width: `${(revealedWords.size / scene.items.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
