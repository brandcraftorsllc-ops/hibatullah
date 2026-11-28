import { useState } from 'react';
import Img from './Img.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import '../styles/site-refresh.css';
import '../styles/video-gallery.css';

/**
 * Videos for "Meet our children".
 * CLIENT VIDEOS: paste a consent-cleared link into `videoUrl` (MP4 file URL,
 * YouTube or Vimeo). While `videoUrl` is empty the card honestly shows
 * "Video coming soon" and cannot be played.
 * `poster` is a photo key from src/assets/images; `posterAlt` describes it.
 */
export const videos = [
  {
    title: 'A student introduces himself',
    caption: 'Meet one of the children who calls Hibatullah home.',
    poster: 'football',
    posterAlt: 'Children playing football together in the yard at sunset',
    videoUrl: '',
  },
  {
    title: 'Monthly exam day',
    caption: 'A glimpse of the children learning and growing.',
    poster: 'writing',
    posterAlt: "A child's hands writing in a notebook at a wooden desk",
    videoUrl: '',
  },
  {
    title: 'Evening Quran study',
    caption: 'Quran lessons are part of daily life.',
    poster: 'quran',
    posterAlt: "A child's hands resting on an open Quran",
    videoUrl: '',
  },
  {
    title: 'Mealtime',
    caption: 'Three meals are shared each day.',
    poster: 'meal',
    posterAlt: 'Children sharing a meal together, seen from behind',
    videoUrl: '',
  },
];

function mediaSource(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be' || parsed.hostname.endsWith('youtube.com')) {
      const id = parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v') || parsed.pathname.split('/').pop();
      return id ? { type: 'embed', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1` } : null;
    }
    if (parsed.hostname.endsWith('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      return id ? { type: 'embed', src: `https://player.vimeo.com/video/${encodeURIComponent(id)}?autoplay=1` } : null;
    }
    if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) return { type: 'file', src: url };
  } catch {
    return null;
  }
  return null;
}

/** Small status pill over a poster: playable videos get a Play button, others say "coming soon". */
function VideoStatus({ item, source, onPlay }) {
  if (source) {
    return (
      <button type="button" className="vg-status vg-status--play" onClick={onPlay} aria-label={`Play video: ${item.title}`}>
        <Icon name="play" />
        Play video
      </button>
    );
  }
  return (
    <span className="vg-status">
      <Icon name="video" />
      Video coming soon
    </span>
  );
}

function VideoPlayer({ item, source }) {
  if (source.type === 'file') {
    return (
      <video className="vg-media" controls playsInline preload="none" autoPlay>
        <source src={source.src} />
        Your browser does not support video playback.
      </video>
    );
  }
  return (
    <iframe
      className="vg-media"
      src={source.src}
      title={item.title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

function FeaturedVideo({ item }) {
  const [playing, setPlaying] = useState(false);
  const source = mediaSource(item.videoUrl);
  const showPlayer = playing && source;
  return (
    <article className={`vg-featured${showPlayer ? ' is-playing' : ''}`}>
      {showPlayer ? (
        <VideoPlayer item={item} source={source} />
      ) : (
        <>
          <Img name={item.poster} alt={item.posterAlt} className="img--fill vg-featured__img" sizes="(min-width: 1024px) 760px, 100vw" />
          <div className="vg-featured__shade" aria-hidden="true" />
          <div className="vg-featured__copy">
            <div>
              <h3 className="vg-featured__title">{item.title}</h3>
              <p className="vg-featured__caption">{item.caption}</p>
            </div>
            <VideoStatus item={item} source={source} onPlay={() => setPlaying(true)} />
          </div>
        </>
      )}
      {showPlayer && <h3 className="sr-only">{item.title}</h3>}
    </article>
  );
}

function StoryVideo({ item }) {
  const [playing, setPlaying] = useState(false);
  const source = mediaSource(item.videoUrl);
  return (
    <article className="vg-story">
      <div className="vg-story__thumb">
        {playing && source ? (
          <VideoPlayer item={item} source={source} />
        ) : (
          <>
            <Img name={item.poster} alt={item.posterAlt} className="img--fill" sizes="(min-width: 1024px) 220px, 40vw" />
            <VideoStatus item={item} source={source} onPlay={() => setPlaying(true)} />
          </>
        )}
      </div>
      <div className="vg-story__copy">
        <h3 className="vg-story__title">{item.title}</h3>
        <p className="vg-story__caption">{item.caption}</p>
      </div>
    </article>
  );
}

/**
 * "Meet our children": one large featured video and three story previews.
 * Used on the Home and Our Children pages.
 */
export default function VideoGallery({
  title = (
    <>
      Meet our <em>children</em>
    </>
  ),
  intro = 'A little of everyday life at Hibatullah Orphanage.',
  className = '',
}) {
  const [featured, ...stories] = videos;
  return (
    <section className={`vgallery ${className}`} aria-labelledby="vgallery-title">
      <Pattern className="bg-layer bg-layer--back vgallery__pattern" opacity={0.2} variant="star" />
      <div className="wrap">
        <header className="vgallery__head">
          <p className="vgallery__eyebrow">Life at Hibatullah</p>
          <h2 id="vgallery-title" className="vgallery__title">
            {title}
          </h2>
          <p className="vgallery__intro">{intro}</p>
        </header>
        <div className="vgallery__grid">
          <FeaturedVideo item={featured} />
          <div className="vgallery__stories">
            {stories.map((item) => (
              <StoryVideo key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
