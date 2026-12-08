import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Img from './Img.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { videoFiles } from '../assets/videos/index.js';
import '../styles/site-refresh.css';
import '../styles/video-gallery.css';

/**
 * Videos for "Meet our children".
 * Real client footage from src/assets/videos.
 * `poster` is a photo key from src/assets/images; `posterAlt` describes it.
 */
export const videos = [
  {
    title: 'Life at Hibatullah',
    caption: 'A look at everyday life with the children.',
    poster: 'hero',
    posterAlt: 'Students seated together during class at Hibatullah Orphanage',
    videoUrl: videoFiles[0],
  },
  {
    title: 'In the classroom',
    caption: 'Boys learning together with their teachers.',
    poster: 'writing',
    posterAlt: 'Boys practicing writing on slates during class',
    videoUrl: videoFiles[1],
  },
  {
    title: 'Quran study',
    caption: 'Daily Quran lessons are part of life here.',
    poster: 'quran',
    posterAlt: 'Children reading the Quran on wooden book stands',
    videoUrl: videoFiles[2],
  },
  {
    title: 'With their teachers',
    caption: 'Adults stay close while the children learn.',
    poster: 'hands',
    posterAlt: 'A teacher at the blackboard with students in class',
    videoUrl: videoFiles[3],
  },
  {
    title: 'Morning lessons',
    caption: 'Books open, desks filled, the day begins.',
    poster: 'class1',
    posterAlt: 'Students in white attire seated across the classroom',
    videoUrl: videoFiles[4],
  },
  {
    title: 'Focused study',
    caption: 'Quiet concentration in the study hall.',
    poster: 'class2',
    posterAlt: 'Students focused on books while a teacher watches',
    videoUrl: videoFiles[5],
  },
  {
    title: 'Hifz circle',
    caption: 'Memorizing and reciting together.',
    poster: 'class3',
    posterAlt: 'Boys studying with a teacher at the front of the room',
    videoUrl: videoFiles[6],
  },
  {
    title: 'Growing together',
    caption: 'Seventy children share this home and its routines.',
    poster: 'dorm',
    posterAlt: 'A full classroom of students during lesson time',
    videoUrl: videoFiles[7],
  },
  {
    title: 'A day in class',
    caption: 'From desks to Quran stands, learning fills the day.',
    poster: 'class4',
    posterAlt: 'Boys reading at long desks in the main hall',
    videoUrl: videoFiles[8],
  },
  {
    title: 'Care and guidance',
    caption: 'Teachers sit close and guide each child.',
    poster: 'meal',
    posterAlt: 'A teacher guiding two students through a lesson',
    videoUrl: videoFiles[9],
  },
  {
    title: 'Our children',
    caption: 'Faces and voices from the orphanage.',
    poster: 'football',
    posterAlt: 'Children seated for Quran study facing their teacher',
    videoUrl: videoFiles[10],
  },
  {
    title: 'Shared learning',
    caption: 'Rows of students, one shared purpose.',
    poster: 'class5',
    posterAlt: 'Rows of students studying with books open',
    videoUrl: videoFiles[11],
  },
  {
    title: 'At home in Cumilla',
    caption: 'The classrooms where they live and learn.',
    poster: 'shoes',
    posterAlt: 'Students and teachers gathered in the classroom',
    videoUrl: videoFiles[12],
  },
  {
    title: 'Evening study',
    caption: 'Supervised study continues into the evening.',
    poster: 'class6',
    posterAlt: 'Children and teachers sharing the classroom space',
    videoUrl: videoFiles[13],
  },
  {
    title: 'Together each day',
    caption: 'Learning, meals and rest under one roof.',
    poster: 'hero',
    posterAlt: 'Students seated together during class at Hibatullah Orphanage',
    videoUrl: videoFiles[14],
  },
];

function mediaSource(url) {
  if (!url) return null;
  if (typeof url === 'string' && /\.(mp4|webm|ogg)(\?|#|$)/i.test(url)) {
    return { type: 'file', src: url };
  }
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
  } catch {
    return null;
  }
  return null;
}

function VideoPlayer({ item, source }) {
  if (source.type === 'file') {
    return (
      <video className="vg-media" controls playsInline preload="metadata" autoPlay>
        <source src={source.src} type="video/mp4" />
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

/**
 * Immersive cinema stage + filmstrip (not a card wall).
 * One active story fills the stage; the rest live in a scrollable strip below.
 */
export default function VideoGallery({
  title = (
    <>
      Meet our <em>children</em>
    </>
  ),
  intro = 'Everyday life at Hibatullah Orphanage — real moments from the classroom and home.',
  className = '',
}) {
  const labelId = useId();
  const stripRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stageKey, setStageKey] = useState(0);

  const active = videos[activeIndex];
  const source = mediaSource(active?.videoUrl);
  const showPlayer = playing && source;

  const selectVideo = useCallback((index) => {
    setActiveIndex(index);
    setPlaying(false);
    setStageKey((k) => k + 1);
  }, []);

  const step = useCallback(
    (delta) => {
      const next = (activeIndex + delta + videos.length) % videos.length;
      selectVideo(next);
      const strip = stripRef.current;
      if (!strip) return;
      const tile = strip.querySelector(`[data-vg-index="${next}"]`);
      tile?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    },
    [activeIndex, selectVideo],
  );

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    };
    strip.addEventListener('keydown', onKey);
    return () => strip.removeEventListener('keydown', onKey);
  }, [step]);

  return (
    <section className={`vgallery ${className}`} aria-labelledby="vgallery-title">
      <Pattern className="bg-layer bg-layer--back vgallery__pattern" opacity={0.14} variant="star" />
      <div className="wrap">
        <ScrollReveal className="vgallery__head">
          <p className="vgallery__eyebrow">Life at Hibatullah</p>
          <h2 id="vgallery-title" className="vgallery__title">
            {title}
          </h2>
          <p className="vgallery__intro">{intro}</p>
        </ScrollReveal>

        <ScrollReveal delay={80} className="vgallery__stage-wrap">
          <div className="vgallery__stage-layout">
            <article
              key={stageKey}
              className={`vg-stage${showPlayer ? ' is-playing' : ''}`}
              aria-labelledby={labelId}
            >
              {showPlayer ? (
                <VideoPlayer item={active} source={source} />
              ) : (
                <>
                  <Img
                    name={active.poster}
                    alt={active.posterAlt}
                    className="img--fill vg-stage__img"
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    priority
                  />
                  <div className="vg-stage__shade" aria-hidden="true" />
                  <button
                    type="button"
                    className="vg-play"
                    onClick={() => source && setPlaying(true)}
                    disabled={!source}
                    aria-label={source ? `Play video: ${active.title}` : `${active.title} video unavailable`}
                  >
                    <span className="vg-play__ring" aria-hidden="true" />
                    <Icon name="play" />
                  </button>
                </>
              )}
            </article>

            <div className="vgallery__meta">
              <p className="vgallery__index">
                <span className="vgallery__index-num">{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="vgallery__index-sep" aria-hidden="true" />
                <span>{String(videos.length).padStart(2, '0')}</span>
              </p>
              <h3 id={labelId} className="vgallery__meta-title">
                {active.title}
              </h3>
              <p className="vgallery__meta-caption">{active.caption}</p>
              <div className="vgallery__nav">
                <button type="button" className="vg-nav-btn" onClick={() => step(-1)} aria-label="Previous video">
                  <Icon name="chevronLeft" />
                </button>
                <button type="button" className="vg-nav-btn" onClick={() => step(1)} aria-label="Next video">
                  <Icon name="chevronRight" />
                </button>
                {source && !showPlayer && (
                  <button type="button" className="vg-watch" onClick={() => setPlaying(true)}>
                    <Icon name="play" />
                    Watch
                  </button>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={140} className="vgallery__strip-wrap">
          <div className="vgallery__strip-head">
            <p className="vgallery__strip-label">More moments</p>
            <p className="vgallery__strip-hint">Scroll or use the arrows</p>
          </div>
          <div
            ref={stripRef}
            className="vgallery__strip"
            role="listbox"
            aria-label="Choose a video"
            tabIndex={0}
          >
            {videos.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  data-vg-index={index}
                  className={`vg-tile${selected ? ' is-active' : ''}`}
                  onClick={() => selectVideo(index)}
                  style={{ '--tile-i': index }}
                >
                  <span className="vg-tile__media">
                    <Img name={item.poster} alt="" className="img--fill" sizes="180px" />
                  </span>
                  <span className="vg-tile__label">{item.title}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
