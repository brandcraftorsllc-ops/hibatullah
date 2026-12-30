import { useState } from 'react';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import { videoFiles } from '../assets/videos/index.js';
import '../styles/education-programs.css';

/**
 * Photo, click-to-play video, or a "coming soon" placeholder when no photo exists yet.
 * To replace a placeholder, give the item an `image` name in the data file.
 */
export default function MediaSlot({ image, alt = '', video, title, icon = 'camera', sizes, className = '' }) {
  const [playing, setPlaying] = useState(false);
  const src = video == null ? null : videoFiles[video];

  if (playing) {
    return (
      <span className={`media-slot ${className}`}>
        <video src={src} controls autoPlay playsInline aria-label={title} />
      </span>
    );
  }
  if (!image) {
    return (
      <span className={`media-slot media-slot--empty ${className}`}>
        <Icon name={icon} strokeWidth={1.4} />
        Photo coming soon
      </span>
    );
  }
  return (
    <span className={`media-slot ${className}`}>
      <Img name={image} alt={alt} className="img--fill" sizes={sizes} />
      {src && (
        <button type="button" className="media-slot__play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <Icon name="play" />
        </button>
      )}
    </span>
  );
}
