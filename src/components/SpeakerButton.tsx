'use client';

import { useCallback, useRef } from 'react';
import { speakText } from '@/utils/tts';

interface SpeakerButtonProps {
  text: string;
  lang?: 'us' | 'uk';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export default function SpeakerButton({ text, lang = 'us', size = 'sm' }: SpeakerButtonProps) {
  const playingRef = useRef(false);

  const handleClick = useCallback(() => {
    if (playingRef.current) return;
    playingRef.current = true;

    speakText(text, {
      lang,
      rate: 0.85,
      onEnd: () => {
        playingRef.current = false;
      },
    });

    // 保险：5秒后重置
    setTimeout(() => { playingRef.current = false; }, 5000);
  }, [text, lang]);

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} inline-flex items-center justify-center rounded-full transition-all duration-150 flex-shrink-0 ${
        'bg-blue-50 text-blue-500 hover:bg-blue-100 hover:text-blue-600 active:scale-90'
      }`}
      title={`朗读: ${text}`}
      aria-label={`朗读: ${text}`}
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M11 5L6 9H2v6h4l5 4V5z" />
      </svg>
    </button>
  );
}
