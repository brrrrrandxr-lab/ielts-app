'use client';

import { useState } from 'react';
import { synonymWords } from '@/data/vocabulary';
import SpeakerButton from '@/components/SpeakerButton';

export default function Synonyms() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [studiedIds, setStudiedIds] = useState<Set<number>>(new Set());
  const [imgError, setImgError] = useState(false);

  const word = synonymWords[currentIdx] || synonymWords[0];

  const handleCheck = () => {
    const answers = word.advanced.split(' / ').map(a => a.trim().toLowerCase().replace(/[^a-z\s]/g, ''));
    const userAns = inputVal.trim().toLowerCase().replace(/[^a-z\s]/g, '');
    const correct = answers.some(a => userAns === a);
    setIsCorrect(correct);
    setShowAnswer(true);
    if (correct) setStudiedIds((prev) => new Set(prev).add(word.id));
  };

  const nextWord = () => {
    if (currentIdx < synonymWords.length - 1) setCurrentIdx(currentIdx + 1);
    else setCurrentIdx(0);
    setInputVal(''); setShowAnswer(false); setIsCorrect(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">🔄 {currentIdx + 1} / {synonymWords.length}</span>
          <div className="w-32 bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-500" style={{ width: `${((currentIdx + 1) / synonymWords.length) * 100}%` }} />
          </div>
        </div>
        <span className="text-xs text-slate-400">⭐ 已掌握 {studiedIds.size} 个</span>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-100 p-6 md:p-8 mb-6 transition-all duration-300 hover:shadow-xl">
        {/* Real image */}
        <div className="w-full h-36 md:h-44 rounded-2xl overflow-hidden mb-4 bg-slate-50">
          {!imgError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={`https://picsum.photos/seed/${encodeURIComponent(word.basic)}/800/350`}
              alt={word.basic}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
              <span className="text-5xl">{word.emoji}</span>
            </div>
          )}
        </div>

        {/* Basic → Advanced with word audio */}
        <div className="bg-slate-50 rounded-2xl p-4 mb-4 border-2 border-slate-100 text-center">
          <span className="text-xs text-slate-400 mb-1 block">💡 基础词 → 高分替换词</span>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-xl font-bold text-slate-700">{word.basic}</span>
            <SpeakerButton text={word.basic} lang="us" size="sm" />
            <span className="text-lg text-orange-400">→</span>
            <span className={`text-xl font-bold ${showAnswer ? 'text-orange-600' : 'text-orange-300'}`}>
              {showAnswer ? word.advanced : '______'}
            </span>
            {showAnswer && <SpeakerButton text={word.advanced.split(' / ')[0]} lang="us" size="sm" />}
            <span className="text-xs text-slate-400">({word.chinese})</span>
          </div>
        </div>

        {/* Sentence - 纯文字不发音 */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-5 mb-4 border-2 border-orange-100">
          <p className="text-base text-slate-700 leading-relaxed text-center font-medium">
            {word.sentence.split('___').join('______').split('______').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className={`inline-block mx-1 px-4 py-1 rounded-lg border-b-2 min-w-[120px] text-center font-bold ${
                    showAnswer
                      ? isCorrect ? 'bg-green-100 border-green-300 text-green-700' : 'bg-red-100 border-red-300 text-red-700'
                      : 'bg-white border-orange-300 text-orange-600'
                  }`}>
                    {showAnswer ? word.advanced.split(' / ')[0] : inputVal || '______'}
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <div className="flex-1 w-full">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => { setInputVal(e.target.value); if (showAnswer) { setShowAnswer(false); setIsCorrect(null); } }}
              onKeyDown={(e) => { if (e.key === 'Enter') { if (showAnswer) nextWord(); else handleCheck(); } }}
              placeholder={`"${word.basic}"的高分替换是？`}
              className="w-full px-4 py-3 rounded-2xl border-2 border-orange-200 focus:border-orange-400 focus:outline-none text-sm transition-colors bg-white"
              disabled={showAnswer}
            />
          </div>
          <button
            onClick={showAnswer ? nextWord : handleCheck}
            className={`px-6 py-3 rounded-2xl font-medium text-sm transition-all duration-300 whitespace-nowrap ${
              showAnswer
                ? 'bg-gradient-to-r from-orange-400 to-amber-400 text-white'
                : 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:shadow-lg'
            }`}
          >
            {showAnswer ? (currentIdx < synonymWords.length - 1 ? '👉 下一个' : '🔄 再来一轮') : '✅ 检查'}
          </button>
        </div>

        {showAnswer && (
          <div className={`rounded-2xl p-4 text-center ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            {isCorrect ? (
              <p className="text-green-600 font-bold">🎉 太棒了！</p>
            ) : (
              <div>
                <p className="text-red-500 font-medium">😅 再想想～</p>
                <p className="text-slate-500 text-sm mt-1">
                  高分替换: <span className="font-bold text-orange-600">{word.advanced}</span>
                  {showAnswer && <SpeakerButton text={word.advanced.split(' / ')[0]} lang="us" size="sm" />}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Word List */}
      <details className="bg-white rounded-2xl p-4 border-2 border-slate-100 group">
        <summary className="cursor-pointer text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors flex items-center gap-2">
          <span>📖</span><span>查看全部 {synonymWords.length} 组同义替换</span>
          <span className="text-slate-300 group-open:rotate-180 transition-transform">▼</span>
        </summary>
        <div className="mt-4 grid sm:grid-cols-2 gap-2">
          {synonymWords.map((w) => (
            <div key={w.id} className={`flex items-center gap-2 p-2 rounded-xl text-sm transition-colors ${studiedIds.has(w.id) ? 'bg-green-50' : 'bg-slate-50'}`}>
              <span className="text-lg">{w.emoji}</span>
              <span className="font-medium text-slate-700">{w.basic}</span>
              <SpeakerButton text={w.basic} size="sm" />
              <span className="text-orange-500">→</span>
              <span className="text-sm text-orange-600 font-medium">{w.advanced.split(' / ')[0]}</span>
              <span className="text-xs text-slate-400 ml-auto">- {w.chinese}</span>
              {studiedIds.has(w.id) && <span className="text-green-500 text-xs">✓</span>}
            </div>
          ))}
        </div>
      </details>

      <div className="flex items-center justify-between mt-6">
        <button onClick={() => { if (currentIdx > 0) { setCurrentIdx(currentIdx - 1); setInputVal(''); setShowAnswer(false); setIsCorrect(null); } }} disabled={currentIdx === 0} className="px-4 py-2 rounded-2xl text-sm bg-white border-2 border-slate-100 text-slate-500 disabled:opacity-30 transition-all">◀ 上一个</button>
        <button onClick={() => { setCurrentIdx(Math.floor(Math.random() * synonymWords.length)); setInputVal(''); setShowAnswer(false); setIsCorrect(null); }} className="px-4 py-2 rounded-2xl text-sm bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-100 text-purple-500">🎲 随机抽</button>
        <button onClick={() => { if (currentIdx < synonymWords.length - 1) { setCurrentIdx(currentIdx + 1); setInputVal(''); setShowAnswer(false); setIsCorrect(null); } }} disabled={currentIdx >= synonymWords.length - 1} className="px-4 py-2 rounded-2xl text-sm bg-white border-2 border-slate-100 text-slate-500 disabled:opacity-30 transition-all">下一个 ▶</button>
      </div>
    </div>
  );
}
