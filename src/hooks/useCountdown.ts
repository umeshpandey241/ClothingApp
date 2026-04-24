'use client';

import { useState, useEffect } from 'react';
import type { TimerState } from '../types/types';

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

export function useCountdown(initialSeconds: number): TimerState {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return { hours: pad(h), minutes: pad(m), seconds: pad(s) };
}
