"use client";

import { useState, useRef, useEffect } from "react";
import ReactPlayer from "react-player";
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipForward, SkipBack } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Film, Episode } from "@/types";
import { updateWatchHistory } from "@/lib/watchHistory";
import { getCurrentUser } from "@/data/mockUsers";

interface VideoPlayerProps {
  film: Film;
  episode?: Episode;
  onNextEpisode?: () => void;
  hasNextEpisode?: boolean;
}

export default function VideoPlayer({ film, episode, onNextEpisode, hasNextEpisode }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const playerRef = useRef<ReactPlayer>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  const videoUrl = episode?.videoUrl || film.videoUrl;

  useEffect(() => {
    if (playing) {
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, 3000);
      controlsTimeoutRef.current = timeout;
      return () => clearTimeout(timeout);
    }
  }, [playing]);

  const lastUpdateRef = useRef<number>(0);

  const handleProgress = (state: { played: number; playedSeconds: number }) => {
    if (!seeking) {
      setPlayed(state.played);
      
      // Update watch history every 10 seconds
      const user = getCurrentUser();
      const now = Math.floor(state.playedSeconds);
      if (user && now > 0 && now !== lastUpdateRef.current && now % 10 === 0) {
        const totalDuration = (episode?.duration || film.duration) * 60;
        const progress = Math.round((state.playedSeconds / totalDuration) * 100);
        updateWatchHistory(user.id, film.id, progress, episode?.id);
        lastUpdateRef.current = now;
      }
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayed(parseFloat(e.target.value));
  };

  const handleSeekMouseDown = () => {
    setSeeking(true);
  };

  const handleSeekMouseUp = (e: React.MouseEvent<HTMLInputElement>) => {
    setSeeking(false);
    if (playerRef.current) {
      playerRef.current.seekTo(parseFloat(e.currentTarget.value));
    }
  };

  const toggleFullscreen = () => {
    if (!fullscreen) {
      containerRef.current?.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black aspect-video"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (playing) {
          const timeout = setTimeout(() => setShowControls(false), 2000);
          controlsTimeoutRef.current = timeout;
        }
      }}
    >
      <ReactPlayer
        ref={playerRef}
        url={videoUrl}
        playing={playing}
        volume={volume}
        muted={muted}
        width="100%"
        height="100%"
        onProgress={handleProgress}
        onEnded={() => {
          setPlaying(false);
          if (hasNextEpisode && onNextEpisode) {
            onNextEpisode();
          }
        }}
      />

      {/* Controls Overlay */}
      {showControls && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60 flex flex-col justify-between p-4 transition-opacity duration-300 animate-fadeIn"
          role="toolbar"
          aria-label="Video player controls"
        >
          {/* Top Bar */}
          <div className="flex justify-between items-center">
            <h3 className="text-white font-semibold text-lg">
              {episode ? `${film.title} - ${episode.title}` : film.title}
            </h3>
            <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="text-white">
              {fullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
            </Button>
          </div>

          {/* Center Play Button */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (playerRef.current) {
                  playerRef.current.seekTo(Math.max(0, played - 10));
                }
              }}
              className="text-white hover:bg-white/20"
            >
              <SkipBack className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPlaying(!playing)}
              className="text-white hover:bg-white/20 h-16 w-16"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 fill-current" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (playerRef.current) {
                  playerRef.current.seekTo(Math.min(1, played + 10 / (episode?.duration || film.duration) / 60));
                }
              }}
              className="text-white hover:bg-white/20"
            >
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>

          {/* Bottom Controls */}
          <div className="space-y-2">
            {/* Progress Bar */}
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min={0}
                max={1}
                step="any"
                value={played}
                onChange={handleSeekChange}
                onMouseDown={handleSeekMouseDown}
                onMouseUp={handleSeekMouseUp}
                className="flex-1 h-2 bg-white/30 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-white text-sm min-w-[60px] text-right">
                {formatTime(played * (episode?.duration || film.duration) * 60)} /{" "}
                {formatTime((episode?.duration || film.duration) * 60)}
              </span>
            </div>

            {/* Bottom Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMuted(!muted)}
                  className="text-white hover:bg-white/20"
                >
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step="any"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-24 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {hasNextEpisode && (
                <Button
                  variant="default"
                  onClick={onNextEpisode}
                  className="bg-primary hover:bg-primary/90"
                >
                  Next Episode
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

