import React from 'react';
import type { Video } from '@site/src/data/videos';
import { youtubeWatchUrl, youtubeThumbUrl } from '@site/src/data/videos';

type Props = {
  video: Video;
  colClasses?: string;     // grid control
  showDescription?: boolean;
  className?: string;
};

export default function VideoCard({
  video,
  colClasses = 'col col--4',
  showDescription = false,
  className = '',
}: Props): JSX.Element {
  const href = youtubeWatchUrl(video.youtubeId);
  const thumb = youtubeThumbUrl(video.youtubeId);

  return (
    <div className={`${colClasses} ${className}`.trim()}>
      <div className="video-card">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${video.title} (YouTube)`}
          title="YouTube-ல் பார்க்க"
          className="video-link"
        >
          <div className="video-thumb-wrap">
            <img className="video-thumb" src={thumb} alt={video.title} loading="lazy" />
            <span className="video-play" aria-hidden>▶</span>
          </div>
        </a>

        <h3 className="video-title">{video.title}</h3>
        {showDescription && video.description && (
          <p className="video-desc">{video.description}</p>
        )}

        <div className="video-actions">
          <a
            className="button button--primary button--sm"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube-ல் பார்க்க
          </a>
        </div>
      </div>
    </div>
  );
}
