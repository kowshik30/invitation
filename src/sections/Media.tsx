import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import { wedding } from '../config/wedding.config'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../utils/helpers'
import { Reveal } from '../animations/Reveal'
import { Divider } from '../components/Ornaments'
import { Modal } from '../components/Modal'
export function Film({ onPlaying }: { onPlaying: (value: boolean) => void }) {
  const { t } = useLanguage()
  const ref = useRef<HTMLVideoElement>(null)
  const [load, setLoad] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  useEffect(() => () => onPlaying(false), [onPlaying])
  return (
    <section className="section film-section" id="film">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{t.filmEyebrow}</p>
          <h2>{t.filmHeading}</h2>
          <Divider />
        </div>
        {failed ? (
          <p role="status">{t.videoError}</p>
        ) : (
          <video
            ref={ref}
            controls
            playsInline
            preload="none"
            poster={asset(wedding.media.videoPoster || 'images/social-preview.svg')}
            src={load ? asset(wedding.media.video) : undefined}
            onPlay={() => onPlaying(true)}
            onPause={() => onPlaying(false)}
            onEnded={() => onPlaying(false)}
            onError={() => {
              setFailed(true)
              onPlaying(false)
            }}
            aria-label={t.film}
          />
        )}
      </Reveal>
    </section>
  )
}
function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className="image-error">{t.imageError}</span>
  ) : (
    <img src={asset(src)} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  )
}
export function Gallery() {
  const { t, lang } = useLanguage()
  const [index, setIndex] = useState<number | null>(null)
  const touch = useRef<number | null>(null)
  const photos = wedding.media.gallery
  useEffect(() => {
    if (index === null) return
    const key = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft')
        setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
      if (event.key === 'ArrowRight') setIndex((i) => (i === null ? null : (i + 1) % photos.length))
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [index, photos.length])
  function move(direction: number) {
    setIndex((i) => (i === null ? null : (i + direction + photos.length) % photos.length))
  }
  return (
    <section className="section" id="gallery">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{t.galleryEyebrow}</p>
          <h2>{t.galleryHeading}</h2>
          <Divider />
        </div>
        <div className="gallery-grid">
          {photos.map((photo, i) => (
            <button
              className="gallery-item"
              key={photo.src}
              onClick={() => setIndex(i)}
              aria-label={photo.alt[lang]}
            >
              <GalleryImage src={photo.src} alt={photo.alt[lang]} />
              <Expand aria-hidden="true" size={20} />
            </button>
          ))}
        </div>
      </Reveal>
      {index !== null && (
        <Modal label={t.gallery} onClose={() => setIndex(null)} className="lightbox">
          <button
            className="icon-button lightbox-close"
            aria-label={t.close}
            onClick={() => setIndex(null)}
          >
            <X aria-hidden="true" />
          </button>
          <div
            className="lightbox-image"
            onTouchStart={(event) => (touch.current = event.changedTouches[0].clientX)}
            onTouchEnd={(event) => {
              if (touch.current === null) return
              const delta = event.changedTouches[0].clientX - touch.current
              if (Math.abs(delta) > 45) move(delta > 0 ? -1 : 1)
              touch.current = null
            }}
          >
            <GalleryImage
              key={photos[index].src}
              src={photos[index].src}
              alt={photos[index].alt[lang]}
            />
          </div>
          <div className="lightbox-controls">
            <button className="icon-button" aria-label={t.previous} onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <p>
              {index + 1} / {photos.length} · {photos[index].alt[lang]}
            </p>
            <button className="icon-button" aria-label={t.next} onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
