import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

// Isolated Timer component - completely self-contained to prevent affecting parent re-renders
// Uses React.memo and internal state to ensure no parent re-renders
export const Timer = React.memo(() => {
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const secondsRef = useRef(0);
  const isMountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  // Timer interval logic - completely isolated
  useEffect(() => {
    if (timerRunning && isMountedRef.current) {
      intervalRef.current = setInterval(() => {
        if (isMountedRef.current) {
          secondsRef.current += 1;
          setTimerSeconds(secondsRef.current);
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timerRunning]);

  const formatTime = useCallback((seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const handleTimerToggle = useCallback(() => {
    setTimerRunning(prev => !prev);
  }, []);

  const handleTimerReset = useCallback(() => {
    setTimerRunning(false);
    secondsRef.current = 0;
    setTimerSeconds(0);
  }, []);

  return (
    <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/10">
      <button
        onClick={handleTimerToggle}
        className="p-1 text-white/90 hover:text-white transition-colors"
        title={timerRunning ? "Pause timer" : "Start timer"}
      >
        {timerRunning ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <span className="text-white/90 text-xs font-mono min-w-[3rem] text-center">
        {formatTime(timerSeconds)}
      </span>
      <button
        onClick={handleTimerReset}
        className="p-1 text-white/90 hover:text-white transition-colors"
        title="Reset timer"
      >
        <RotateCcw size={14} />
      </button>
    </div>
  );
});

Timer.displayName = 'Timer';

