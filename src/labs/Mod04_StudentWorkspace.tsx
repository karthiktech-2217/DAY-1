import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 04 — STUDENT WORKSPACE SOLUTION
// Scenario: YouTube Video List (Click Card to Play vs Like / Save / Remove)
// ============================================================================

interface VideoItem {
  id: number;
  title: string;
  channel: string;
  liked: boolean;
  saved: boolean;
}

const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 1,
    title: 'React Event Bubbling & stopPropagation Explained in 5 Mins',
    channel: 'SJBIT Dev Club',
    liked: false,
    saved: false
  },
  {
    id: 2,
    title: 'TypeScript + React Hooks Crash Course (2026)',
    channel: 'CodeWithCSE',
    liked: true,
    saved: false
  },
  {
    id: 3,
    title: 'Building Fast Vite Apps from Scratch',
    channel: 'Frontend Lab',
    liked: false,
    saved: true
  }
];

export const Mod04_StudentWorkspace: React.FC = () => {
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [nowPlaying, setNowPlaying] = useState<string>('None (Click any video card to play)');
  const [eventLog, setEventLog] = useState<string[]>([
    'Event Log: Click a video card to play, or click a button inside it...'
  ]);

  const addLog = (msg: string) => {
    setEventLog((prev) => [msg, ...prev.slice(0, 4)]);
  };

  // Parent Card Click Handler
  const handlePlayVideo = (video: VideoItem) => {
    setNowPlaying(`${video.title} (${video.channel})`);
    addLog(`▶️ PARENT CARD CLICKED: Now playing "${video.title}"`);
  };

  // Child Button 1: Like (Uses e.stopPropagation)
  const handleToggleLike = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setVideos((prev) =>
      prev.map((vid) => (vid.id === id ? { ...vid, liked: !vid.liked } : vid))
    );
    addLog('👍 CHILD CLICK (stopPropagation): Toggled Like without changing video!');
  };

  // Child Button 2: Watch Later / Save (Uses e.stopPropagation)
  const handleToggleSave = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setVideos((prev) =>
      prev.map((vid) => (vid.id === id ? { ...vid, saved: !vid.saved } : vid))
    );
    addLog('🔖 CHILD CLICK (stopPropagation): Toggled Watch Later without playing!');
  };

  // Child Button 3: Remove from Feed (Uses e.stopPropagation)
  const handleRemoveVideo = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setVideos((prev) => prev.filter((vid) => vid.id !== id));
    addLog('🗑️ CHILD CLICK (stopPropagation): Removed video cleanly!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Now Playing Banner */}
      <div
        style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '10px',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ fontSize: '14px', color: '#991b1b' }}>
          <strong>🎬 Now Playing:</strong> {nowPlaying}
        </div>
        <button
          onClick={() => {
            setVideos(INITIAL_VIDEOS);
            setNowPlaying('None (Click any video card to play)');
            setEventLog(['🔄 Video feed reset!']);
          }}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #fca5a5',
            backgroundColor: '#ffffff',
            color: '#b91c1c',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset Feed
        </button>
      </div>

      {/* Clickable Video Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {videos.map((video) => (
          <div
            key={video.id}
            onClick={() => handlePlayVideo(video)}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              cursor: 'pointer'
            }}
          >
            <div>
              <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                📺 {video.title}
              </strong>
              <div style={{ fontSize: '13px', color: '#475569' }}>
                Channel: {video.channel}
              </div>
            </div>

            {/* Child Action Buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={(e) => handleToggleLike(e, video.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: video.liked ? '#2563eb' : '#e2e8f0',
                  color: video.liked ? '#ffffff' : '#1e293b',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {video.liked ? '👍 Liked' : '👍 Like'}
              </button>

              <button
                onClick={(e) => handleToggleSave(e, video.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: video.saved ? '#16a34a' : '#e2e8f0',
                  color: video.saved ? '#ffffff' : '#1e293b',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {video.saved ? '✅ Saved' : '🔖 Watch Later'}
              </button>

              <button
                onClick={(e) => handleRemoveVideo(e, video.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                🗑️ Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Event Log */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          borderRadius: '10px',
          padding: '12px 16px',
          fontFamily: 'Consolas, monospace',
          fontSize: '12px'
        }}
      >
        {eventLog.map((line, i) => (
          <div
            key={i}
            style={{ color: line.includes('PARENT') ? '#38bdf8' : '#4ade80' }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
