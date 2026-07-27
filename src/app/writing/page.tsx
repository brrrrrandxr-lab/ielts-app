'use client';

import { useState, useEffect, useCallback } from 'react';
import { writingTests, getWritingTips } from '@/data/writing';

export default function WritingPage() {
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);
  const [activeTask, setActiveTask] = useState<'task1' | 'task2'>('task1');
  const [content, setContent] = useState('');
  const [showTips, setShowTips] = useState(false);
  const [savedVersions, setSavedVersions] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const test = writingTests[selectedTestIdx];
  const currentTask = activeTask === 'task1' ? test.task1 : test.task2;

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const characterCount = content.replace(/\s/g, '').length;

  useEffect(() => {
    setContent('');
    setSavedVersions([]);
    setShowTips(false);
    setTimeLeft(60 * 60);
    setTimerRunning(false);
  }, [selectedTestIdx]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const startTimer = () => setTimerRunning(true);
  const pauseTimer = () => setTimerRunning(false);
  const resetTimer = () => {
    setTimerRunning(false);
    setTimeLeft(60 * 60);
  };

  const saveVersion = useCallback(() => {
    if (content.trim()) {
      setSavedVersions((prev) => [...prev, content]);
    }
  }, [content]);

  const loadVersion = (idx: number) => {
    setContent(savedVersions[idx]);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const timerProgress = ((3600 - timeLeft) / 3600) * 100;
  const isWarning = timeLeft <= 600 && timeLeft > 120;
  const isCritical = timeLeft <= 120;

  const minutesLeft = Math.floor(timeLeft / 60);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-amber-600 mb-1">
          <span>✍️</span>
          <span>IELTS Writing</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800">写作练习</h1>
        <p className="text-slate-500 mt-1">练习Task 1图表描述和Task 2议论文写作</p>
      </div>

      {/* Test Selector */}
      <div className="flex flex-wrap gap-3 mb-6">
        {writingTests.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setSelectedTestIdx(i)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedTestIdx === i
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/25'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 shadow-sm'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Main writing area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Task Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTask('task1');
                setShowTips(false);
              }}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTask === 'task1'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              Task 1: 图表描述 (20分钟 / ≥150词)
            </button>
            <button
              onClick={() => {
                setActiveTask('task2');
                setShowTips(false);
              }}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTask === 'task2'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              Task 2: 议论文 (40分钟 / ≥250词)
            </button>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800">
                📌 {currentTask.title}
              </h2>
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                建议时间: {currentTask.timeMinutes}分钟 | 字数要求: ≥{currentTask.wordLimit}词
              </span>
            </div>

            {/* Question content */}
            <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-line leading-relaxed mb-4">
              {currentTask.question}
            </div>

            {/* Chart Data Visualization (Task 1) */}
            {'chart' in currentTask && currentTask.chart && currentTask.chart.type !== 'process' && (
              <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-200">
                <p className="text-sm font-semibold text-slate-700 mb-3">
                  📊 {currentTask.title}
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        {currentTask.chart.data && currentTask.chart.data.length > 0 &&
                          Object.keys(currentTask.chart.data[0]).map((key) => (
                            <th key={key} className="px-3 py-2 text-left font-medium text-slate-600">
                              {key}
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentTask.chart.data?.map((row, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="px-3 py-2 text-slate-700">
                              {val as string}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Process Chart (Task 1) */}
            {'chart' in currentTask && currentTask.chart && currentTask.chart.type === 'process' && (
              <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-200">
                <p className="text-sm font-semibold text-slate-700 mb-3">
                  🔄 {currentTask.chart.title}
                </p>
                <div className="flex flex-wrap gap-3">
                  {currentTask.chart.data?.map((step, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 shadow-sm">
                        {step.process}
                      </div>
                      {i < (currentTask.chart.data?.length || 0) - 1 && (
                        <span className="text-slate-400 text-lg">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Structure tips for Task 2 */}
            {activeTask === 'task2' && 'structure' in currentTask && currentTask.structure && (
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <p className="text-sm font-semibold text-blue-700 mb-2">📋 建议结构</p>
                <ol className="list-decimal list-inside space-y-1">
                  {currentTask.structure.map((s, i) => (
                    <li key={i} className="text-sm text-slate-700">{s}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Writing Area */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-4 text-sm">
                <span className="font-semibold text-slate-700">✏️ 答题区域</span>
                <span className={`font-mono font-bold ${
                  wordCount < currentTask.wordLimit
                    ? 'text-amber-500'
                    : 'text-green-600'
                }`}>
                  {wordCount} 词
                </span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-500">{characterCount} 字符</span>
                {wordCount < currentTask.wordLimit && (
                  <span className="text-xs text-amber-500">
                    还差 {currentTask.wordLimit - wordCount} 词
                  </span>
                )}
              </div>
              <div className="flex gap-1">
                <button
                  onClick={saveVersion}
                  className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  💾 保存草稿
                </button>
              </div>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="在此处开始写作..."
              className="w-full min-h-[400px] p-4 text-sm leading-relaxed text-slate-800 bg-white resize-y focus:outline-none"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif', lineHeight: '1.8' }}
            />
          </div>

          {/* Saved Versions */}
          {savedVersions.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">📂 保存的草稿 ({savedVersions.length})</h3>
              <div className="flex flex-wrap gap-2">
                {savedVersions.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => loadVersion(i)}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 border border-slate-200"
                  >
                    版本 #{i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          {/* Timer */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <span>⏱️</span>
              <span className="text-sm font-semibold text-slate-700">总计时 (60分钟)</span>
            </div>
            <div className={`text-3xl font-mono font-bold tracking-wider text-center mb-3 ${
              isCritical ? 'text-red-500 animate-pulse' : isWarning ? 'text-amber-500' : 'text-slate-800'
            }`}>
              {formatTime(timeLeft)}
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mb-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-blue-500'
                }`}
                style={{ width: `${timerProgress}%` }}
              />
            </div>
            <div className="text-xs text-slate-400 text-center mb-3">
              已用: {formatTime(3600 - timeLeft)} |
              Task 1: ~20分钟 ({minutesLeft >= 40 ? '未超时' : minutesLeft >= 0 ? '建议进入Task 2' : '超时!'})
            </div>
            <div className="flex gap-2">
              {!timerRunning ? (
                <button onClick={startTimer} className="flex-1 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  {timeLeft === 3600 ? '开始答题' : '继续'}
                </button>
              ) : (
                <button onClick={pauseTimer} className="flex-1 px-3 py-1.5 text-sm font-medium bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors">
                  暂停
                </button>
              )}
              <button onClick={resetTimer} className="px-3 py-1.5 text-sm font-medium bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors">
                重置
              </button>
            </div>
          </div>

          {/* Word Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <span>📝</span> 字数进度
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Task 1</span>
                  <span className={activeTask === 'task1' && wordCount >= 150 ? 'text-green-600 font-medium' : 'text-slate-400'}>
                    {activeTask === 'task1' ? wordCount : '-'}/150
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className={`h-full rounded-full transition-all ${
                      activeTask === 'task1' ? (wordCount >= 150 ? 'bg-green-500' : 'bg-amber-500') : 'bg-slate-200'
                    }`}
                    style={{ width: `${activeTask === 'task1' ? Math.min(100, (wordCount / 150) * 100) : 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Task 2</span>
                  <span className={activeTask === 'task2' && wordCount >= 250 ? 'text-green-600 font-medium' : 'text-slate-400'}>
                    {activeTask === 'task2' ? wordCount : '-'}/250
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className={`h-full rounded-full transition-all ${
                      activeTask === 'task2' ? (wordCount >= 250 ? 'bg-green-500' : 'bg-amber-500') : 'bg-slate-200'
                    }`}
                    style={{ width: `${activeTask === 'task2' ? Math.min(100, (wordCount / 250) * 100) : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Writing Tips */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <button
              onClick={() => setShowTips(!showTips)}
              className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors"
            >
              <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <span>💡</span> 写作技巧
              </h3>
              <span className="text-slate-400">{showTips ? '▲' : '▼'}</span>
            </button>
            {showTips && (
              <div className="px-5 pb-5">
                <ul className="space-y-2">
                  {getWritingTips().map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Quick reference */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 p-5">
            <h3 className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
              <span>🎯</span> 评分标准
            </h3>
            <ul className="space-y-1.5 text-sm text-green-700">
              <li className="flex items-start gap-2">
                <span>•</span>
                <span><strong>任务完成度</strong> — 是否全面回答了问题</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span><strong>连贯与衔接</strong> — 段落组织和连接词使用</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span><strong>词汇资源</strong> — 词汇多样性和准确性</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span><strong>语法范围与准确性</strong> — 句式多样和语法正确</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
