'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { listeningTests } from '@/data/listening';
import SpeakerButton from '@/components/SpeakerButton';
import { speakText, stopSpeaking } from '@/utils/tts';

type AnswerMap = Record<number, string>;

export default function ListeningPage() {
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [showResults, setShowResults] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [readingSpeed, setReadingSpeed] = useState(0.85);
  const [readingAccent, setReadingAccent] = useState<'uk' | 'us'>('uk');
  const [readMode, setReadMode] = useState<'once' | 'continuous'>('once');

  const test = listeningTests[selectedTestIdx];
  const section = test.sections[currentSectionIdx];

  // 生成听力脚本全文
  const getFullScript = useCallback(() => {
    return section.questions
      .filter(q => q.transcript)
      .map(q => `Question ${q.id}: ${q.transcript}`)
      .join('. ');
  }, [section]);

  // 播放听力音频（用TTS朗读脚本）
  const playListening = useCallback(() => {
    const script = getFullScript();
    if (!script.trim()) return;

    setIsReading(true);
    speakText(script, {
      rate: readingSpeed,
      lang: readingAccent,
      onEnd: () => setIsReading(false),
    });
  }, [getFullScript, readingSpeed, readingAccent]);

  // 停止朗读
  const stopListening = useCallback(() => {
    stopSpeaking();
    setIsReading(false);
  }, []);

  // 单独朗读某题
  const playQuestion = (qId: number) => {
    const q = section.questions.find(q => q.id === qId);
    if (!q?.transcript) return;
    speakText(`Question ${q.id}: ${q.transcript}`, {
      rate: readingSpeed * 0.95,
      lang: readingAccent,
    });
  };

  // 清理
  useEffect(() => {
    return () => { stopSpeaking(); };
  }, []);

  const setAnswer = (qId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const checkAnswers = () => { setShowResults(true); };

  const resetAll = () => {
    setAnswers({});
    setShowResults(false);
    setShowTranscript(false);
  };

  const getScore = () => {
    if (!showResults) return null;
    let correct = 0;
    const total = test.totalQuestions;
    test.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        const userAnswer = answers[q.id]?.trim().toLowerCase() || '';
        const correctAnswer = q.answer.trim().toLowerCase();
        if (userAnswer === correctAnswer) correct++;
      });
    });
    return { correct, total };
  };

  const score = getScore();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-blue-600 mb-1">
          <span>🎧</span>
          <span>IELTS Listening</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800">听力练习</h1>
        <p className="text-slate-500 mt-1">🎯 内置语音朗读·无需音频文件</p>
      </div>

      {/* Test Selector */}
      <div className="flex flex-wrap gap-3 mb-6">
        {listeningTests.map((t, i) => (
          <button
            key={t.id}
            onClick={() => { setSelectedTestIdx(i); setCurrentSectionIdx(0); resetAll(); }}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedTestIdx === i
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 shadow-sm'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left: Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Section Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {test.sections.map((sec, i) => (
              <button
                key={sec.id}
                onClick={() => { setCurrentSectionIdx(i); setShowTranscript(false); stopSpeaking(); setIsReading(false); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  currentSectionIdx === i
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                Section {sec.id}: {sec.title}
              </button>
            ))}
          </div>

          {/* Audio Player - Using TTS */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">🎧</span>
                <span className="font-semibold text-slate-700">
                  {isReading ? '正在播放...' : '听力音频'}
                </span>
              </div>

              {/* Speed Control */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <span>🇬🇧</span>
                  <button
                    onClick={() => setReadingAccent('uk')}
                    className={`px-2 py-0.5 rounded ${readingAccent === 'uk' ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-100'}`}
                  >
                    UK
                  </button>
                  <button
                    onClick={() => setReadingAccent('us')}
                    className={`px-2 py-0.5 rounded ${readingAccent === 'us' ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-100'}`}
                  >
                    US
                  </button>
                </div>
                <span className="text-slate-200">|</span>
                <div className="flex items-center gap-0.5 text-xs text-slate-400">
                  {[0.75, 0.85, 1.0, 1.25].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setReadingSpeed(speed)}
                      className={`px-2 py-0.5 rounded ${readingSpeed === speed ? 'bg-blue-100 text-blue-600 font-medium' : 'hover:bg-slate-100'}`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Play Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={isReading ? stopListening : playListening}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all shadow-md ${
                  isReading
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600'
                }`}
              >
                {isReading ? (
                  <>
                    <span className="inline-flex gap-0.5">
                      <span className="w-0.5 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-0.5 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="w-0.5 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </span>
                    停止播放
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    播放音频
                  </>
                )}
              </button>
              <span className="text-xs text-slate-400">
                {getFullScript().split(' ').length > 50
                  ? `约 ${Math.ceil(getFullScript().split(' ').length / 130)} 分钟`
                  : '短篇练习'}
              </span>
            </div>

            {/* Progress indicator */}
            {isReading && (
              <div className="mt-3 flex items-center gap-2 text-xs text-blue-500">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                <span>正在朗读 {section.title}...</span>
              </div>
            )}

            {/* Context description */}
            <p className="text-sm text-slate-600 mt-4 bg-blue-50 rounded-xl p-4 border border-blue-100">
              📢 {section.context}
            </p>
          </div>

          {/* Questions */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">📝 题目</h3>
              <span className="text-sm text-slate-500">
                {section.questions[0]?.id} - {section.questions[section.questions.length - 1]?.id} 题
              </span>
            </div>

            <div className="space-y-5">
              {section.questions.map((q) => (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    showResults
                      ? answers[q.id]?.trim().toLowerCase() === q.answer.trim().toLowerCase()
                        ? 'border-green-300 bg-green-50'
                        : 'border-red-300 bg-red-50'
                      : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold flex-shrink-0">
                      {q.id}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2">
                        <p className="text-sm font-medium text-slate-800 mb-2 flex-1">{q.question}</p>
                        {q.transcript && (
                          <button
                            onClick={() => playQuestion(q.id)}
                            className="flex-shrink-0 p-1.5 rounded-lg hover:bg-blue-50 text-blue-400 hover:text-blue-600 transition-colors"
                            title="单独朗读此题"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M11 5L6 9H2v6h4l5 4V5z" />
                            </svg>
                          </button>
                        )}
                      </div>

                      {q.type === 'choice' && q.options ? (
                        <div className="space-y-2">
                          {q.options.map((opt, oi) => {
                            const letter = String.fromCharCode(65 + oi);
                            const isSelected = answers[q.id] === letter;
                            const isCorrect = letter === q.answer;
                            let optionClass = 'border-slate-200 hover:border-blue-300 hover:bg-blue-50';
                            if (showResults) {
                              if (isCorrect) optionClass = 'border-green-300 bg-green-50';
                              else if (isSelected && !isCorrect) optionClass = 'border-red-300 bg-red-50';
                            } else if (isSelected) optionClass = 'border-blue-300 bg-blue-50';
                            return (
                              <button
                                key={oi}
                                onClick={() => !showResults && setAnswer(q.id, letter)}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg border text-sm text-left transition-all ${optionClass}`}
                              >
                                <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 flex-shrink-0">{letter}</span>
                                <span className="text-slate-700">{opt}</span>
                                {showResults && isCorrect && <span className="ml-auto text-green-600 text-lg">✓</span>}
                                {showResults && isSelected && !isCorrect && <span className="ml-auto text-red-500 text-lg">✗</span>}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={answers[q.id] || ''}
                          onChange={(e) => setAnswer(q.id, e.target.value)}
                          disabled={showResults}
                          placeholder="在此输入答案..."
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-500"
                        />
                      )}

                      {showResults && (
                        <div className="mt-2 flex items-center gap-2 text-sm">
                          <span className="text-slate-500">正确答案:</span>
                          <span className="font-semibold text-green-700">{q.answer}</span>
                          <SpeakerButton text={q.answer} lang="us" size="sm" />
                        </div>
                      )}

                      {showTranscript && q.transcript && (
                        <div className="mt-2 flex items-start gap-2 text-xs text-slate-400 bg-slate-50 rounded p-2 italic">
                          <span>📖</span>
                          <span className="flex-1">{q.transcript}</span>
                          <SpeakerButton text={q.transcript} lang="uk" size="sm" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-slate-100">
              {!showResults ? (
                <button onClick={checkAnswers} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20">
                  ✅ 提交答案并评分
                </button>
              ) : (
                <button onClick={resetAll} className="px-6 py-2.5 bg-slate-600 text-white rounded-xl font-medium hover:bg-slate-700 transition-all">
                  🔄 重新答题
                </button>
              )}
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className={`px-4 py-2.5 rounded-xl font-medium transition-all border ${
                  showTranscript ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                📄 {showTranscript ? '隐藏原文' : '显示原文'}
              </button>
              {showTranscript && (
                <button
                  onClick={playListening}
                  className="px-4 py-2.5 rounded-xl font-medium bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-all"
                  disabled={isReading}
                >
                  🔊 朗读原文
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-2 space-y-5">
          {/* Score Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <span>📊</span> 成绩统计
            </h3>
            {score ? (
              <div className="text-center">
                <div className="text-4xl font-extrabold text-blue-600 mb-1">{score.correct}/{score.total}</div>
                <p className="text-sm text-slate-500">正确率: {((score.correct / score.total) * 100).toFixed(1)}%</p>
                <div className="mt-3 w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700" style={{ width: `${(score.correct / score.total) * 100}%` }} />
                </div>
                <div className="mt-3 text-xs text-slate-400">IELTS听力共40题，答对30+得7.0分，35+得8.0分</div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-4xl mb-2">📝</p>
                <p className="text-sm text-slate-400">完成题目后提交查看评分</p>
              </div>
            )}
          </div>

          {/* Section Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><span>📋</span> 答题进度</h3>
            <div className="space-y-2">
              {test.sections.map((sec) => {
                const answered = sec.questions.filter((q) => answers[q.id]?.trim()).length;
                const total = sec.questions.length;
                return (
                  <div key={sec.id} className={`p-3 rounded-lg border text-sm ${currentSectionIdx === sec.id - 1 ? 'border-indigo-200 bg-indigo-50' : 'border-slate-100 bg-slate-50'}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-slate-700">Section {sec.id}</span>
                      <span className="text-xs text-slate-500">{answered}/{total}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(answered / total) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-5">
            <h3 className="text-sm font-semibold text-amber-800 mb-2 flex items-center gap-2"><span>💡</span> 听力技巧</h3>
            <ul className="space-y-1.5 text-sm text-amber-700">
              <li className="flex items-start gap-2"><span>•</span><span>利用读题时间快速浏览问题</span></li>
              <li className="flex items-start gap-2"><span>•</span><span>注意关键词和同义替换</span></li>
              <li className="flex items-start gap-2"><span>•</span><span>拼写错误也会扣分，仔细检查</span></li>
              <li className="flex items-start gap-2"><span>•</span><span>答案通常按照文章顺序出现</span></li>
              <li className="flex items-start gap-2"><span>•</span><span>💡 可调节语速(0.75x-1.25x)和口音(UK/US)</span></li>
            </ul>
          </div>

          {/* Real Resources */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><span>🔗</span> 免费真题资源</h3>
            <div className="space-y-2 text-xs text-slate-500">
              <p>以下网站提供免费雅思听力真题练习（含真实MP3音频）：</p>
              <a href="https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/listening/section-1" target="_blank" rel="noopener noreferrer" className="block p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                🏛️ British Council 官方免费模拟题
              </a>
              <a href="https://ieltssimulator.com/listening/" target="_blank" rel="noopener noreferrer" className="block p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors">
                🎧 IELTS Simulator 在线模拟+MP3下载
              </a>
              <a href="https://ielts.idp.com/mauritius/prepare/listening/free-practice-tests" target="_blank" rel="noopener noreferrer" className="block p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors">
                📝 IDP 官方免费练习测试
              </a>
              <p className="text-slate-400 mt-2 italic">💡 本站已内置语音朗读，可直接点击播放按钮开始练习！</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
