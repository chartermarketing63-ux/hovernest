'use client';
import { useRef, useState } from 'react';
import { INTERNSHIP_VIDEO } from '@/lib/site';
import { IconPlay } from './Icons';

export default function VideoBlock() {
  const { src, poster } = INTERNSHIP_VIDEO;
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const isEmbed = /youtube|youtu\.be|vimeo|loom/.test(src);

  if (src && isEmbed) {
    return (
      <div className="video">
        <iframe src={src} title="Hovernest internship" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
      </div>
    );
  }
  return (
    <div className="video">
      {src ? (
        <video
          ref={ref}
          src={src}
          poster={poster}
          playsInline
          controls={playing}
          preload="metadata"
          onPlay={() => setPlaying(true)}
        />
      ) : (
        <img src={poster} alt="" className="video-poster" />
      )}
      {!playing && (
        <button
          className="video-play"
          onClick={() => ref.current?.play()}
          disabled={!src}
          aria-label={src ? 'Play the internship video' : 'Video coming soon'}
        >
          <span className="video-play-btn"><IconPlay /></span>
          <span className="video-play-txt">{src ? 'Watch: what you will build' : 'Program video coming soon'}</span>
        </button>
      )}
    </div>
  );
}
