import { useState } from 'react';
import Img from './Img.jsx';
import Icon from './Icon.jsx';
import '../styles/site-refresh.css';

export const videos = [
  { title: 'A student introduces himself', caption: 'Meet one of the children who calls Hibatullah home.', poster: 'hero', videoUrl: '' },
  { title: 'Monthly exam day', caption: 'A glimpse of the children learning and growing.', poster: 'writing', videoUrl: '' },
  { title: 'Evening Quran study', caption: 'Quran lessons are part of daily life.', poster: 'quran', videoUrl: '' },
  { title: 'Mealtime', caption: 'Three meals are shared each day.', poster: 'meal', videoUrl: '' },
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

function VideoCard({ item, featured = false }) {
  const [playing, setPlaying] = useState(false);
  const source = mediaSource(item.videoUrl);
  const className = `video-card${featured ? ' video-card--featured' : ''}`;

  return (
    <article className={className}>
      <div className="video-card__screen">
        {playing && source?.type === 'file' ? (
          <video controls playsInline preload="none" poster={undefined} autoPlay>
            <source src={source.src} />
            Your browser does not support video playback.
          </video>
        ) : playing && source?.type === 'embed' ? (
          <iframe
            src={source.src}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <Img name={item.poster} alt="" className="img--fill video-card__poster" sizes={featured ? '(min-width: 800px) 960px, 100vw' : '(min-width: 800px) 33vw, 100vw'} />
            {source ? (
              <button type="button" className="video-card__play" onClick={() => setPlaying(true)} aria-label={`Play ${item.title}`}>
                <Icon name="play" />
              </button>
            ) : (
              <span className="video-card__placeholder"><Icon name="video" />Video coming soon</span>
            )}
          </>
        )}
      </div>
      <div className="video-card__copy">
        <h3>{item.title}</h3>
        <p>{item.caption}</p>
      </div>
    </article>
  );
}

/**
 * Add client-approved video URLs to the `videos` list above. Empty videoUrl
 * values deliberately render an honest "Video coming soon" poster.
 */
export default function VideoGallery({ title = 'Meet our children', intro = 'A little of everyday life at Hibatullah Orphanage.', className = '' }) {
  return (
    <section className={`content-section video-section ${className}`}>
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">Life at Hibatullah</p>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="video-grid">
          {videos.map((item, index) => <VideoCard key={item.title} item={item} featured={index === 0} />)}
        </div>
      </div>
    </section>
  );
}
