import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import Img from './Img.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { videoFiles } from '../assets/videos/index.js';
import '../styles/site-refresh.css';
import '../styles/video-gallery.css';

/**
 * Categorized media for "Meet our children".
 * Video indices match src/assets/videos/index.js (0-based).
 */
export const childrenCategories = [
  {
    id: 'quran',
    label: 'Quran Recitation',
    blurb: 'Children reciting and memorizing the Qur’an with their teachers.',
    items: [
      {
        title: 'Qur’an on rehals',
        caption: 'Boys seated with open mushafs during daily recitation.',
        poster: 'quranClass',
        posterAlt: 'Children seated in rows with Qurans on wooden rehals',
        videoUrl: videoFiles[2],
      },
      {
        title: 'One-to-one recitation',
        caption: 'A teacher listens as a student recites from the Qur’an.',
        poster: 'meal',
        posterAlt: 'Teacher and students studying open Qurans at a low desk',
        videoUrl: videoFiles[3],
      },
      {
        title: 'Floor class',
        caption: 'Rows of students facing their teacher for Hifz class.',
        poster: 'football',
        posterAlt: 'Children seated for Quran study facing their teacher',
        videoUrl: videoFiles[6],
      },
      {
        title: 'Bright study hall',
        caption: 'Daily Qur’an learning in the residential hall.',
        poster: 'quran',
        posterAlt: 'Children reading the Quran on wooden book stands',
        videoUrl: videoFiles[4],
      },
      {
        title: 'Surah on the board',
        caption: 'A teacher guides the class through the verses.',
        poster: 'hands',
        posterAlt: 'A teacher at the blackboard with students in class',
        videoUrl: videoFiles[0],
      },
    ],
  },
  {
    id: 'meals',
    label: 'Food & Meals',
    blurb: 'Children sharing nutritious meals together every day.',
    // Client mealtime photos/videos not yet in the asset set — items stay empty until supplied.
    items: [],
    pending:
      'Mealtime photos and videos will appear here once new footage from the dining hall is added.',
  },
  {
    id: 'living',
    label: 'Comfort & Sleeping',
    blurb: 'Safe living space — trunks, rest areas and the home they share.',
    items: [
      {
        title: 'Independence Day',
        caption: 'Students and teachers celebrating Bangladesh Independence Day together.',
        poster: 'independence',
        posterAlt: 'Students and teachers celebrating Bangladesh Independence Day with flags',
        videoUrl: null,
      },
      {
        title: 'Living arrangements',
        caption: 'Boarding trunks and rest space beside the study hall.',
        poster: 'living',
        posterAlt: 'Residential living space with boarding trunks beside the study area',
        videoUrl: videoFiles[4],
      },
      {
        title: 'Our home in Cumilla',
        caption: 'The orphanage grounds where the children live and grow.',
        poster: 'reside',
        posterAlt: 'The Hibatullah home and grounds in Fenua, Barura, Cumilla',
        videoUrl: videoFiles[7],
      },
    ],
  },
  {
    id: 'eyecheck',
    label: 'Madrasa student eye check',
    blurb: 'Vision screening so every student can learn and recite with clear sight.',
    items: [
      {
        title: 'Eye examination',
        caption: 'A clinician checks a student’s eyes during a madrasa health visit.',
        poster: 'eyecheck',
        posterAlt: 'Madrasa student receiving an eye examination',
        videoUrl: videoFiles[5],
      },
    ],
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
 * Main player on the left, clickable previews on the right, filtered by life category.
 * Choosing a preview plays it in the main player.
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
  const [categoryId, setCategoryId] = useState(childrenCategories[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stageKey, setStageKey] = useState(0);

  const category = useMemo(
    () => childrenCategories.find((c) => c.id === categoryId) || childrenCategories[0],
    [categoryId],
  );
  const videos = category.items;
  const active = videos[activeIndex] || null;
  const source = mediaSource(active?.videoUrl);
  const showPlayer = playing && source;

  const selectCategory = useCallback((id) => {
    setCategoryId(id);
    setActiveIndex(0);
    setPlaying(false);
    setStageKey((k) => k + 1);
  }, []);

  const selectVideo = useCallback((index, play = false) => {
    setActiveIndex(index);
    setPlaying(play);
    setStageKey((k) => k + 1);
  }, []);

  const step = useCallback(
    (delta) => {
      if (!videos.length) return;
      const next = (activeIndex + delta + videos.length) % videos.length;
      selectVideo(next);
      const strip = stripRef.current;
      if (!strip) return;
      const tile = strip.querySelector(`[data-vg-index="${next}"]`);
      tile?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    },
    [activeIndex, selectVideo, videos.length],
  );

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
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

        <ScrollReveal delay={40} className="vgallery__cats-wrap">
          <div className="vgallery__cats" role="tablist" aria-label="Life categories">
            {childrenCategories.map((cat) => {
              const selected = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`vgallery__cat${selected ? ' is-selected' : ''}`}
                  onClick={() => selectCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="vgallery__cat-blurb">{category.blurb}</p>
        </ScrollReveal>

        {!videos.length ? (
          <ScrollReveal delay={80} className="vgallery__pending">
            <p>{category.pending || 'Media for this category is coming soon.'}</p>
          </ScrollReveal>
        ) : (
          <>
            <ScrollReveal delay={80} className="vgallery__stage-wrap">
              <div className="vgallery__stage-layout">
                <div className="vgallery__viewer">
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
                          sizes="(min-width: 1024px) 62vw, 100vw"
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
                  <h3 id={labelId} className="vgallery__viewer-title">
                    {active.title}
                  </h3>
                  <p className="vgallery__meta-caption">{active.caption}</p>
                  <div className="vgallery__nav">
                    <p className="vgallery__index">
                      <span className="vgallery__index-num">{String(activeIndex + 1).padStart(2, '0')}</span>
                      <span className="vgallery__index-sep" aria-hidden="true" />
                      <span>{String(videos.length).padStart(2, '0')}</span>
                    </p>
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

                <div className="vgallery__strip-wrap">
                  <div
                    ref={stripRef}
                    className="vgallery__strip"
                    role="listbox"
                    aria-label={`Choose a ${category.label} moment`}
                    tabIndex={0}
                  >
                    {videos.map((item, index) => {
                      const selected = index === activeIndex;
                      return (
                        <button
                          key={`${category.id}-${item.title}-${index}`}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          data-vg-index={index}
                          className={`vg-tile${selected ? ' is-active' : ''}`}
                          onClick={() => selectVideo(index, true)}
                          style={{ '--tile-i': index }}
                        >
                          <span className="vg-tile__media">
                            <Img name={item.poster} alt="" className="img--fill" sizes="160px" />
                            {item.videoUrl && (
                              <span className="vg-tile__play" aria-hidden="true">
                                <Icon name="play" />
                              </span>
                            )}
                          </span>
                          <span className="vg-tile__label">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </section>
  );
}
