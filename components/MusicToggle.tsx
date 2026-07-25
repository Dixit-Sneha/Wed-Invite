'use client';

import { useRef, useState } from 'react';
import { Music, Volume2 } from 'lucide-react';
import weddingData from '@/data/weddingData.json';

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        /* autoplay may be blocked until user gesture — this click is the gesture */
      });
    }
    setPlaying(!playing);
  }

  return (
    <div className="fixed top-6 right-6 z-[500]">
      <audio ref={audioRef} src={weddingData.music.src} loop />
      <button
        onClick={toggle}
        aria-label={weddingData.music.label}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-white/50 text-gold backdrop-blur-md transition-transform hover:scale-105"
      >
        {playing ? <Volume2 size={18} /> : <Music size={18} />}
      </button>
    </div>
  );
}
