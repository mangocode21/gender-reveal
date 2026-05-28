"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const MUSIC_ENABLED_KEY = "baby-sunlight-music-enabled";

type MusicTrack = {
  src: string;
  loop: boolean;
  volume: number;
};

const HOME_TRACK: MusicTrack = {
  src: "/music/baby-sunlight-home-loop.mp3",
  loop: true,
  volume: 0.32
};

const REVEAL_TRACK: MusicTrack = {
  src: "/music/baby-sunlight-reveal-celebration.mp3",
  loop: false,
  volume: 0.46
};

function getTrackForPath(pathname: string): MusicTrack {
  return pathname.startsWith("/results") ? REVEAL_TRACK : HOME_TRACK;
}

export default function MusicControl() {
  const pathname = usePathname();
  const track = getTrackForPath(pathname);
  const audioRef = useRef<HTMLAudioElement>(null);
  const previousTrackRef = useRef(track.src);
  const [musicEnabled, setMusicEnabled] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(MUSIC_ENABLED_KEY) === "true";
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  const playSelectedTrack = useCallback(
    async ({ restart = false }: { restart?: boolean } = {}) => {
      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      audio.loop = track.loop;
      audio.volume = track.volume;

      if (audio.getAttribute("src") !== track.src) {
        audio.src = track.src;
      }

      if (restart) {
        audio.currentTime = 0;
      }

      try {
        await audio.play();
        setIsPlaying(true);
        setPlaybackBlocked(false);
      } catch {
        setIsPlaying(false);
        setPlaybackBlocked(true);
      }
    },
    [track.loop, track.src, track.volume]
  );

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const trackChanged = previousTrackRef.current !== track.src;
    audio.loop = track.loop;
    audio.volume = track.volume;

    if (trackChanged) {
      audio.currentTime = 0;
      previousTrackRef.current = track.src;
      setIsPlaying(false);

      if (!musicEnabled) {
        audio.removeAttribute("src");
        audio.load();
      }
    }

    if (musicEnabled) {
      void playSelectedTrack({ restart: trackChanged });
    } else {
      audio.pause();
      setIsPlaying(false);
      setPlaybackBlocked(false);
    }
  }, [musicEnabled, playSelectedTrack, track.loop, track.src, track.volume]);

  async function handleToggleMusic() {
    const audio = audioRef.current;

    if (isPlaying) {
      audio?.pause();
      setIsPlaying(false);
      setMusicEnabled(false);
      window.localStorage.setItem(MUSIC_ENABLED_KEY, "false");
      return;
    }

    setMusicEnabled(true);
    window.localStorage.setItem(MUSIC_ENABLED_KEY, "true");
    await playSelectedTrack({ restart: playbackBlocked });
  }

  const buttonLabel = isPlaying
    ? "Pause music"
    : playbackBlocked
      ? "Start music"
      : "Play music";

  return (
    <div className="music-control">
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          if (!track.loop) {
            setIsPlaying(false);
          }
        }}
      />
      <button
        type="button"
        className="music-control-button"
        data-playing={isPlaying}
        onClick={handleToggleMusic}
        aria-label={buttonLabel}
        title={buttonLabel}
      >
        <span className="music-control-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="music-control-label">Music</span>
      </button>
    </div>
  );
}
