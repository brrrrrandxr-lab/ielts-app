'use client';

// 浏览器语音合成工具 - 修复重复播放bug
// 关键：每次播放前强制cancel，用唯一ID追踪最后一次播放

let _speakingTimer: ReturnType<typeof setTimeout> | null = null;
let _lastUtteranceId = 0;

const VOICE_MAP: Record<string, string> = {
  us: 'en-US',
  uk: 'en-GB',
};

/**
 * 朗读文本（带防重复机制）
 * - 自动取消上一次朗读
 * - 短时间内的重复调用只执行最后一次
 * - 返回是否成功启动播放
 */
export function speakText(
  text: string,
  options: {
    rate?: number;
    pitch?: number;
    lang?: 'us' | 'uk';
    onEnd?: () => void;
  } = {}
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve();
      return;
    }

    // 立即取消当前所有朗读
    window.speechSynthesis.cancel();

    // 生成唯一ID，防止旧回调执行
    const myId = ++_lastUtteranceId;

    // 清除之前的超时
    if (_speakingTimer) clearTimeout(_speakingTimer);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = VOICE_MAP[options.lang || 'us'];
    utterance.rate = options.rate ?? 0.85;
    utterance.pitch = options.pitch ?? 1.0;

    // 找到合适的语音
    const voices = window.speechSynthesis.getVoices();
    const targetLang = utterance.lang;
    let voice = voices.find((v) => v.lang === targetLang);
    if (!voice) {
      const prefix = targetLang.split('-')[0];
      voice = voices.find((v) => v.lang.startsWith(prefix));
    }
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (myId !== _lastUtteranceId) return; // 被更新的播放取代
      if (_speakingTimer) clearTimeout(_speakingTimer);
      _speakingTimer = null;
      options.onEnd?.();
      resolve();
    };

    utterance.onerror = () => {
      if (myId !== _lastUtteranceId) return;
      if (_speakingTimer) clearTimeout(_speakingTimer);
      _speakingTimer = null;
      resolve();
    };

    // 保险：最多10秒后自动结束
    const maxDuration = Math.max(3000, text.length * 60);
    _speakingTimer = setTimeout(() => {
      if (myId !== _lastUtteranceId) return;
      window.speechSynthesis.cancel();
      _speakingTimer = null;
      options.onEnd?.();
      resolve();
    }, maxDuration);

    window.speechSynthesis.speak(utterance);
  });
}

/** 停止所有朗读 */
export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  if (_speakingTimer) {
    clearTimeout(_speakingTimer);
    _speakingTimer = null;
  }
  _lastUtteranceId++; // 让所有pending的回调失效
}

/** 预加载语音 */
export function initTTS() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    if (speechSynthesis.getVoices().length > 0) return;
    speechSynthesis.addEventListener(
      'voiceschanged',
      () => {
        // 语音已加载
      },
      { once: true }
    );
  }
}
