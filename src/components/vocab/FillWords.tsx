'use client';

import { useState, useEffect } from 'react';
import type { VerbWord, AdjWord } from '@/data/vocabulary';
import SpeakerButton from '@/components/SpeakerButton';

interface Props {
  words: (VerbWord | AdjWord)[];
  typeName: string;
  gradientFrom: string;
  gradientTo: string;
  borderColor: string;
}

export default function FillWords({ words, typeName, borderColor }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [studiedIds, setStudiedIds] = useState<Set<number>>(new Set());
  const [showChinese, setShowChinese] = useState<Set<number>>(new Set());
  const [imgError, setImgError] = useState(false);

  const word = words[currentIdx] || words[0];

  useEffect(() => {
    setImgError(false);
  }, [currentIdx]);

  const handleCheck = () => {
    const correct = inputVal.trim().toLowerCase() === word.word.toLowerCase();
    setIsCorrect(correct);
    setShowAnswer(true);
    if (correct) setStudiedIds((prev) => new Set(prev).add(word.id));
  };

  const nextWord = () => {
    if (currentIdx < words.length - 1) setCurrentIdx(currentIdx + 1);
    else setCurrentIdx(0);
    setInputVal(''); setShowAnswer(false); setIsCorrect(null);
  };

  const sentenceDisplay = word.sentence.replace(/___+/g, '______');
  const isSynonym = 'synonym' in word;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">🌸 {currentIdx + 1} / {words.length}</span>
          <div className="w-32 bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-sky-200 to-blue-400 transition-all duration-500" style={{ width: `${((currentIdx + 1) / words.length) * 100}%` }} />
          </div>
        </div>
        <span className="text-xs text-slate-400">⭐ 已掌握 {studiedIds.size} 个</span>
      </div>

      {/* Flash Card */}
      <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-100 p-6 md:p-8 mb-6 transition-all duration-300 hover:shadow-xl">
        {/* Real Image */}
        <div className="w-full h-40 md:h-48 rounded-2xl overflow-hidden mb-5 bg-slate-50">
          {!imgError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={`https://picsum.photos/seed/${encodeURIComponent(word.word)}/800/400`}
              alt={word.word}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100">
              <span className="text-5xl opacity-50">{word.emoji}</span>
            </div>
          )}
        </div>

        {/* Word Pronunciation */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-lg font-bold text-slate-700">{word.word}</span>
          <SpeakerButton text={word.word} lang="us" size="md" />
          <span className="text-xs text-slate-400">/</span>
          <SpeakerButton text={word.word} lang="uk" size="md" />
          <span className="text-xs text-slate-400">英式</span>
        </div>

        {/* Fill Sentence - 纯文字不发音 */}
        <div className="rounded-2xl p-5 mb-5 border-2" style={{ backgroundColor: `${borderColor}15`, borderColor: `${borderColor}40` }}>
          <p className="text-base md:text-lg text-slate-700 leading-relaxed text-center font-medium">
            {sentenceDisplay.split('______').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className={`inline-block mx-1 px-4 py-1 rounded-lg border-b-2 min-w-[100px] text-center font-bold ${
                    showAnswer
                      ? isCorrect ? 'bg-green-100 border-green-300 text-green-700' : 'bg-red-100 border-red-300 text-red-700'
                      : 'bg-white text-slate-600'
                  }`} style={{ borderColor: showAnswer ? undefined : borderColor }}>
                    {showAnswer ? word.word : inputVal || '______'}
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <div className="flex-1 w-full">
            <div className="relative">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => { setInputVal(e.target.value); if (showAnswer) { setShowAnswer(false); setIsCorrect(null); } }}
                onKeyDown={(e) => { if (e.key === 'Enter') { if (showAnswer) nextWord(); else handleCheck(); } }}
                placeholder={`输入${typeName}...`}
                className="w-full px-4 py-3 rounded-2xl text-sm transition-colors bg-white border-2 focus:outline-none focus:border-blue-400"
                style={{ borderColor: `${borderColor}60` }}
                disabled={showAnswer}
              />
              {'hint' in word && word.hint && !showAnswer && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-300">首字母: {word.hint}</span>
              )}
            </div>
          </div>
          <button
            onClick={showAnswer ? nextWord : handleCheck}
            className={`px-6 py-3 rounded-2xl font-medium text-sm transition-all duration-300 whitespace-nowrap text-white ${
              showAnswer ? 'bg-gradient-to-r from-blue-400 to-indigo-400' : 'bg-gradient-to-r from-pink-400 to-rose-400 hover:shadow-lg'
            }`}
          >
            {showAnswer ? (currentIdx < words.length - 1 ? '👉 下一个' : '🔄 再来一轮') : '✅ 检查答案'}
          </button>
        </div>

        {/* Feedback */}
        {showAnswer && (
          <div className={`rounded-2xl p-4 text-center ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            {isCorrect ? (
              <div>
                <p className="text-green-600 font-bold text-lg">🎉 太棒了！</p>
                {isSynonym && 'synonym' in word && <p className="text-green-500 text-sm mt-1">替换: {(word as VerbWord).synonym}</p>}
              </div>
            ) : (
              <div>
                <p className="text-red-500 font-medium">😅 再想想哦～</p>
                <p className="text-slate-500 text-sm mt-1">
                  正确答案: <span className="font-bold text-slate-700">{word.word}</span>
                  <SpeakerButton text={word.word} lang="us" size="sm" />
                </p>
                <p className="text-slate-400 text-xs mt-1">{word.chinese}</p>
              </div>
            )}
          </div>
        )}

        {/* Chinese & Opposite */}
        <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
          <button onClick={() => { setShowChinese((prev) => { const n = new Set(prev); if (n.has(word.id)) n.delete(word.id); else n.add(word.id); return n; }); }} className="text-xs text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1">
            <span>🔍</span>
            {showChinese.has(word.id) ? '隐藏中文' : '显示中文'}
          </button>
          {showChinese.has(word.id) && <span className="text-sm text-slate-600 font-medium bg-slate-50 px-3 py-1 rounded-full">{word.chinese}</span>}
          {'opposite' in word && word.opposite && showAnswer && <span className="text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full">反义词: {word.opposite}</span>}
        </div>
      </div>

      {/* Word List */}
      <details className="bg-white rounded-2xl p-4 border-2 border-slate-100 group">
        <summary className="cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors flex items-center gap-2">
          <span>📖</span><span>查看全部 {words.length} 个{typeName}</span>
          <span className="text-slate-300 group-open:rotate-180 transition-transform">▼</span>
        </summary>
        <div className="mt-4 grid sm:grid-cols-2 gap-2">
          {words.map((w) => (
            <div key={w.id} className={`flex items-center gap-2 p-2 rounded-xl text-sm transition-colors ${studiedIds.has(w.id) ? 'bg-green-50' : 'bg-slate-50 hover:bg-slate-100'}`}>
              <span className="text-lg">{w.emoji}</span>
              <span className="font-medium text-slate-700">{w.word}</span>
              <SpeakerButton text={w.word} size="sm" />
              <span className="text-xs text-slate-400">— {w.chinese}</span>
              {studiedIds.has(w.id) && <span className="ml-auto text-green-500 text-xs">✓</span>}
            </div>
          ))}
        </div>
      </details>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button onClick={() => { if (currentIdx > 0) { setCurrentIdx(currentIdx - 1); setInputVal(''); setShowAnswer(false); setIsCorrect(null); } }} disabled={currentIdx === 0} className="px-4 py-2 rounded-2xl text-sm bg-white border-2 border-slate-100 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all">◀ 上一个</button>
        <button onClick={() => { setCurrentIdx(Math.floor(Math.random() * words.length)); setInputVal(''); setShowAnswer(false); setIsCorrect(null); }} className="px-4 py-2 rounded-2xl text-sm bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-100 text-purple-500 hover:border-purple-200 transition-all">🎲 随机抽一个</button>
        <button onClick={() => { if (currentIdx < words.length - 1) { setCurrentIdx(currentIdx + 1); setInputVal(''); setShowAnswer(false); setIsCorrect(null); } }} disabled={currentIdx >= words.length - 1} className="px-4 py-2 rounded-2xl text-sm bg-white border-2 border-slate-100 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all">下一个 ▶</button>
      </div>
    </div>
  );
}
