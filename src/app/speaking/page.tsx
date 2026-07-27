'use client';

import { useState, useRef, useCallback } from 'react';
import { speakingTests } from '@/data/speaking';
import Timer from '@/components/Timer';
import SpeakerButton from '@/components/SpeakerButton';
import { speakText, stopSpeaking } from '@/utils/tts';

type PartTab = 'part1' | 'part2' | 'part3';

export default function SpeakingPage() {
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);
  const [activePart, setActivePart] = useState<PartTab>('part1');
  const [currentTopicIdx, setCurrentTopicIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState<Record<string, Blob>>({});
  const [expandedPart3, setExpandedPart3] = useState<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const test = speakingTests[selectedTestIdx];

  const startRecording = useCallback(async (key: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordings((prev) => ({ ...prev, [key]: blob }));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert('无法访问麦克风，请确保已授予麦克风权限。');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, []);

  const playRecording = (key: string) => {
    const blob = recordings[key];
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.play();
  };

  const deleteRecording = (key: string) => {
    setRecordings((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const partTabs: { key: PartTab; label: string; desc: string }[] = [
    { key: 'part1', label: 'Part 1', desc: '问答 (4-5min)' },
    { key: 'part2', label: 'Part 2', desc: '个人陈述 (3-4min)' },
    { key: 'part3', label: 'Part 3', desc: '深度讨论 (4-5min)' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-violet-600 mb-1">
          <span>🎤</span>
          <span>IELTS Speaking</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800">口语练习</h1>
        <p className="text-slate-500 mt-1">模拟真实口语考试，练习发音与流利度</p>
      </div>

      {/* Test Selector */}
      <div className="flex flex-wrap gap-3 mb-6">
        {speakingTests.map((t, i) => (
          <button
            key={t.id}
            onClick={() => {
              setSelectedTestIdx(i);
              setCurrentTopicIdx(0);
              setExpandedPart3(null);
            }}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedTestIdx === i
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 shadow-sm'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Part Tabs */}
      <div className="flex gap-2 mb-6">
        {partTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActivePart(tab.key)}
            className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
              activePart === tab.key
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <div>{tab.label}</div>
            <div className="text-xs opacity-75 mt-0.5">{tab.desc}</div>
          </button>
        ))}
      </div>

      {/* Part 1: Q&A */}
      {activePart === 'part1' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800">
                🗣️ Part 1: 介绍与问答
              </h2>
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                建议时间: 4-5分钟
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              考官会询问一些关于你个人生活的话题。每个问题回答2-3句话即可。
            </p>

            <Timer initialMinutes={4} />

            <div className="mt-6 space-y-6">
              {test.part1.map((topic) => (
                <div key={topic.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-50 to-purple-50 px-5 py-3 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800">{topic.topic}</h3>
                  </div>
                  <div className="p-5 space-y-4">
                    {topic.questions.map((q, qi) => {
                      const key = `p1-${topic.id}-${qi}`;
                      return (
                        <div key={qi} className="flex items-start gap-3">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-xs font-bold flex-shrink-0 mt-0.5">
                            {qi + 1}
                          </span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <p className="text-sm text-slate-800">{q}</p>
                              <SpeakerButton text={q} lang="us" size="sm" />
                              <SpeakerButton text={q} lang="uk" size="sm" />
                            </div>
                            <div className="flex gap-2">
                              {!isRecording ? (
                                <button
                                  onClick={() => startRecording(key)}
                                  className="px-3 py-1.5 text-xs font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                >
                                  🔴 录音
                                </button>
                              ) : (
                                <button
                                  onClick={stopRecording}
                                  className="px-3 py-1.5 text-xs font-medium bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                                >
                                  ⏹️ 停止
                                </button>
                              )}
                              {recordings[key] && (
                                <>
                                  <button
                                    onClick={() => playRecording(key)}
                                    className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-lg hover:bg-green-700"
                                  >
                                    ▶️ 播放
                                  </button>
                                  <button
                                    onClick={() => deleteRecording(key)}
                                    className="px-3 py-1.5 text-xs font-medium bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"
                                  >
                                    🗑️ 删除
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Part 2: Individual Long Turn */}
      {activePart === 'part2' && (
        <div className="space-y-6">
          {/* Topic Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {test.part2.map((topic, i) => (
              <button
                key={topic.id}
                onClick={() => setCurrentTopicIdx(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  currentTopicIdx === i
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {topic.title}
              </button>
            ))}
          </div>

          {test.part2.length > 0 && (() => {
            const topic = test.part2[currentTopicIdx];
            const recKey = `p2-${topic.id}`;
            return (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-800">
                    🗣️ Part 2: 个人陈述
                  </h2>
                  <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                    准备1分钟 + 陈述2分钟
                  </span>
                </div>

                {/* Cue Card */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 mb-6">
                  <div className="text-center mb-4">
                    <span className="text-3xl">📇</span>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <h3 className="text-xl font-bold text-slate-800">{topic.title}</h3>
                      <SpeakerButton text={topic.title} lang="us" size="sm" />
                    </div>
                    <p className="text-slate-600 mt-1">{topic.description}</p>
                  </div>
                  <div className="border-t border-amber-200 pt-4">
                    <p className="text-sm font-semibold text-amber-800 mb-3 text-center">
                      You should say:
                    </p>
                    <ul className="space-y-2">
                      {topic.prompts.map((prompt, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <span className="text-amber-500 font-bold mt-0.5">{'→'}</span>
                          <span className="flex-1">{prompt}</span>
                          <SpeakerButton text={prompt} lang="us" size="sm" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <Timer initialMinutes={1} />
                  <Timer initialMinutes={2} />
                </div>

                {/* Recording */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-slate-700 mb-3">🎙️ 录音记录</h4>
                  <div className="flex gap-2 mb-3">
                    {!isRecording ? (
                      <button
                        onClick={() => startRecording(recKey)}
                        className="px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        🔴 开始录音
                      </button>
                    ) : (
                      <button
                        onClick={stopRecording}
                        className="px-4 py-2 text-sm font-medium bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                      >
                        ⏹️ 停止录音
                      </button>
                    )}
                  </div>
                  {recordings[recKey] && (
                    <div className="flex items-center gap-3 text-sm text-slate-600 bg-white rounded-lg p-3 border border-slate-200">
                      <span>✅ 已录制 ({formatBlobSize(recordings[recKey].size)})</span>
                      <button
                        onClick={() => playRecording(recKey)}
                        className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700"
                      >
                        ▶️ 播放
                      </button>
                      <button
                        onClick={() => deleteRecording(recKey)}
                        className="px-3 py-1 bg-slate-200 text-slate-600 rounded-lg text-xs hover:bg-slate-300"
                      >
                        删除
                      </button>
                    </div>
                  )}
                </div>

                {topic.followUp && (
                  <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <p className="text-xs text-indigo-500 font-semibold mb-1">👤 考官追问:</p>
                    <p className="text-sm text-slate-700">{topic.followUp}</p>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Part 3: Discussion */}
      {activePart === 'part3' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800">
                🗣️ Part 3: 双向讨论
              </h2>
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                建议时间: 4-5分钟
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              考官会就Part 2的话题进行更深入的提问。回答应该更详细、更抽象，展示你的分析能力。
            </p>

            <Timer initialMinutes={5} />

            <div className="mt-6 space-y-4">
              {test.part3.map((category) => (
                <div key={category.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedPart3(expandedPart3 === category.id ? null : category.id)}
                    className="w-full flex items-center justify-between px-5 py-3 bg-gradient-to-r from-slate-50 to-blue-50 hover:from-blue-50 hover:to-indigo-50 transition-colors"
                  >
                    <span className="font-semibold text-slate-800">{category.category}</span>
                    <span className="text-slate-400">{expandedPart3 === category.id ? '▲' : '▼'}</span>
                  </button>
                  {expandedPart3 === category.id && (
                    <div className="p-5 space-y-4">
                      {category.questions.map((q, qi) => {
                        const key = `p3-${category.id}-${qi}`;
                        return (
                          <div key={qi} className="flex items-start gap-3">
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex-shrink-0 mt-0.5">
                              {qi + 1}
                            </span>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <p className="text-sm text-slate-800">{q}</p>
                                <SpeakerButton text={q} lang="us" size="sm" />
                                <SpeakerButton text={q} lang="uk" size="sm" />
                              </div>
                              <div className="flex gap-2">
                                {!isRecording ? (
                                  <button
                                    onClick={() => startRecording(key)}
                                    className="px-3 py-1.5 text-xs font-medium bg-red-500 text-white rounded-lg hover:bg-red-600"
                                  >
                                    🔴 录音
                                  </button>
                                ) : (
                                  <button
                                    onClick={stopRecording}
                                    className="px-3 py-1.5 text-xs font-medium bg-slate-600 text-white rounded-lg hover:bg-slate-700"
                                  >
                                    ⏹️ 停止
                                  </button>
                                )}
                                {recordings[key] && (
                                  <>
                                    <button
                                      onClick={() => playRecording(key)}
                                      className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                      ▶️ 播放
                                    </button>
                                    <button
                                      onClick={() => deleteRecording(key)}
                                      className="px-3 py-1.5 text-xs font-medium bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"
                                    >
                                      🗑️ 删除
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function formatBlobSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
