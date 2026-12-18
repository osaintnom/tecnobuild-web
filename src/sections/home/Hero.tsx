'use client';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';

/** Desde 701 px y con movimiento corre el video; en mobile (por los datos) o con «reducir movimiento», solo el póster. */
const MQ_VIDEO = '(min-width: 701px) and (prefers-reduced-motion: no-preference)';
const FUNDIDO = 0.7; // s antes del final en que el video se funde con el póster (el primer cuadro): el bucle no salta

/**
 * 1 · ¿Qué hacen? Video de obra de fondo (Pexels, ver docs/diseno-paginas.md), título, frase y el único llamado: agendar una reunión.
 * El póster va siempre debajo como imagen (también sin JS); el video se monta encima solo cuando corresponde, se pausa fuera de pantalla
 * y, al final de cada vuelta, se funde con el póster para que el salto del último cuadro al primero no se vea.
 */
export function Hero() {
  const { t: { hero, home: t } } = useI18n();
  const [video, setVideo] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = matchMedia(MQ_VIDEO);
    const sync = () => setVideo(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!video || !v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    const fundir = () => v.classList.toggle('is-fading', v.duration - v.currentTime < FUNDIDO);
    v.addEventListener('timeupdate', fundir);
    return () => { io.disconnect(); v.removeEventListener('timeupdate', fundir); };
  }, [video]);

  return (
    <section className="sec-hero tone-dark" id="top" data-tone="dark">
      <img className="sh-bg" src={publicUrl('/video/hero-obra-poster.jpg')} alt={t.heroAlt} fetchPriority="high" decoding="async" />
      {video && (
        <video className="sh-bg sh-video" ref={ref} src={publicUrl('/video/hero-obra.mp4')} poster={publicUrl('/video/hero-obra-poster.jpg')}
          autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      )}
      <div className="sh-shade" aria-hidden="true" />
      <div className="wrap sh-in">
        <h1 className="sh-title">{hero.title.join(' ')}</h1>
        <div className="sh-line" aria-hidden="true" />
        <p className="sh-lead"><Txt>{hero.lead}</Txt></p>
        <div className="sh-cta"><a className="btn btn-primary" href="#reunion"><Txt>{t.meeting.send}</Txt></a></div>
      </div>
    </section>
  );
}
