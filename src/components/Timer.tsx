'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface TimerProps {
  initialMinutes: number;
  onTimeUp?: () => void;
  autoStart?: boolean;
}

export default function Timer({ initialMinutes, onTimeUp, autoStart = false }: TimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasNotified = useRef(false);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    setIsRunning(true);
    setIsPaused(false);
    hasNotified.current = false;
  }, [clearTimer]);

  const pauseTimer = useCallback(() => {
    clearTimer();
    setIsPaused(true);
  }, [clearTimer]);

  const resetTimer = useCallback(() => {
    clearTimer();
    setSecondsLeft(initialMinutes * 60);
    setIsRunning(false);
    setIsPaused(false);
    hasNotified.current = false;
  }, [initialMinutes, clearTimer]);

  useEffect(() => {
    if (!isRunning || isPaused) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setIsRunning(false);
          if (!hasNotified.current) {
            hasNotified.current = true;
            onTimeUp?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning, isPaused, clearTimer, onTimeUp]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const totalSeconds = initialMinutes * 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  const isWarning = secondsLeft <= 300 && secondsLeft > 60;
  const isCritical = secondsLeft <= 60;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">⏱️</span>
          <span className="text-sm font-semibold text-slate-700">计时器</span>
        </div>
        <span
          className={`text-2xl font-mono font-bold tracking-wider transition-colors duration-300 ${
            isCritical
              ? 'text-red-500 animate-pulse'
              : isWarning
              ? 'text-amber-500'
              : 'text-slate-800'
          }`}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-100 rounded-full h-2 mb-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${
            isCritical
              ? 'bg-red-500'
              : isWarning
              ? 'bg-amber-500'
              : 'bg-blue-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex gap-2">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className="flex-1 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {secondsLeft < totalSeconds ? '继续' : '开始'}
          </button>
        ) : (
          <button
            onClick={pauseTimer}
            className="flex-1 px-3 py-1.5 text-sm font-medium bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
          >
            暂停
          </button>
        )}
        <button
          onClick={resetTimer}
          className="px-3 py-1.5 text-sm font-medium bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
        >
          重置
        </button>
      </div>
    </div>
  );
}
