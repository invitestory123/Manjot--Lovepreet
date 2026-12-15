import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, Volume2, VolumeX } from "lucide-react";
import { WEDDING_MUSIC_START_EVENT, weddingSong } from "@/lib/wedding";

type YTPlayerState = {
  PLAYING: number;
  PAUSED: number;
  ENDED: number;
  BUFFERING: number;
};

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getPlayerState: () => number;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: YTPlayerState;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function MusicPlayer() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const wantPlayRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  const startPlayback = useCallback(() => {
    wantPlayRef.current = true;
    const player = playerRef.current;
    if (!player) return;
    try {
      player.unMute();
      player.playVideo();
    } catch {
      // Browser autoplay restriction; guest can tap the floating music pill.
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    function initPlayer() {
      if (cancelled || !hostRef.current || !window.YT?.Player || playerRef.current) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        height: "1",
        width: "1",
        videoId: weddingSong.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playlist: weddingSong.youtubeId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            setReady(true);
            if (wantPlayRef.current) {
              try {
                event.target.unMute();
                event.target.playVideo();
              } catch {
                // Ignore if blocked until next tap
              }
            }
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT) return;
            const { PLAYING, BUFFERING } = window.YT.PlayerState;
            setPlaying(event.data === PLAYING || event.data === BUFFERING);
          },
        },
      });
    }

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    window.addEventListener(WEDDING_MUSIC_START_EVENT, startPlayback);
    return () => {
      cancelled = true;
      window.removeEventListener(WEDDING_MUSIC_START_EVENT, startPlayback);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [startPlayback]);

  function toggleMusic() {
    const player = playerRef.current;
    if (!player || !ready) {
      wantPlayRef.current = !wantPlayRef.current;
      return;
    }
    if (playing) {
      wantPlayRef.current = false;
      player.pauseVideo();
      setPlaying(false);
    } else {
      wantPlayRef.current = true;
      player.unMute();
      player.playVideo();
      setPlaying(true);
    }
  }

  return (
    <>
      {/* Off-screen 1x1 YouTube player (kept visible in DOM so browsers allow playback) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-10 -left-10 h-px w-px overflow-hidden opacity-0"
      >
        <div ref={hostRef} />
      </div>

      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? "Pause wedding background song" : "Play wedding background song"}
          className="press flex min-h-[44px] items-center gap-2 rounded-full border border-primary/45 bg-background/90 px-4 py-2 text-[0.62rem] uppercase tracking-[0.2em] text-foreground shadow-[0_12px_28px_-12px_rgba(92,80,68,0.45)] backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {playing ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-primary animate-pulse" />
              <span>Playing</span>
              <Pause className="h-3 w-3 text-muted-foreground" />
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5 text-primary" />
              <span>Play Song</span>
              <VolumeX className="h-3 w-3 text-muted-foreground" />
            </>
          )}
        </button>
      </div>
    </>
  );
}
