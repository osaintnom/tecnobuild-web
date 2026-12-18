'use client';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Txt } from '@/components/Txt';
import { publicUrl } from '@/content/catalog';
import { MQ_REDUCED } from '@/lib/motion';

/** Teléfono en vertical: video y póster recortados a 9:16 (720×1280, 1,7 MB). En el resto, el 16:9 de 1080p. */
const MQ_MOVIL = '(max-width: 700px) and (orientation: portrait)';
const VIDEO = { movil: '/video/hero-obra-m.mp4', ancho: '/video/hero-obra.mp4' };
const POSTER = { movil: '/video/hero-obra-m-poster.jpg', ancho: '/video/hero-obra-poster.jpg' };
const FUNDIDO = 0.7; // s antes del final en que el video se funde con el póster (el primer cuadro): el bucle no salta

/** Sin video con «reducir movimiento», con ahorro de datos o en una red 2G: queda el póster. */
function videoQueCorresponde(): string | null {
  if (matchMedia(MQ_REDUCED).matches) return null;
  const red = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (red?.saveData || /2g$/.test(red?.effectiveType ?? '')) return null;
  return matchMedia(MQ_MOVIL).matches ? VIDEO.movil : VIDEO.ancho;
}

/**
 * 1 · ¿Qué hacen? Video de obra de fondo (Pexels, ver docs/diseno-paginas.md), título, frase y el único llamado: agendar una reunión.
 * El póster va siempre debajo como imagen (también sin JS). El video se monta encima, invisible, y aparece recién cuando de verdad
 * reproduce: si el teléfono no lo deja arrancar (modo bajo consumo de iOS, autoplay bloqueado), se sigue viendo el póster, sin botón
 * de play ni cuadro negro. Se pausa fuera de pantalla y, al final de cada vuelta, se funde con el póster para que el salto no se vea.
 */
export function Hero() {
  const { t: { hero, home: t } } = useI18n();
  const [video, setVideo] = useState<string | null>(null);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mqs = [matchMedia(MQ_REDUCED), matchMedia(MQ_MOVIL)];
    const sync = () => setVideo(videoQueCorresponde());
    sync();
    mqs.forEach((m) => m.addEventListener('change', sync));
    return () => mqs.forEach((m) => m.removeEventListener('change', sync));
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!video || !v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    const mostrar = () => v.classList.add('is-on');
    const fundir = () => v.classList.toggle('is-fading', v.duration - v.currentTime < FUNDIDO);
    v.addEventListener('playing', mostrar);
    v.addEventListener('timeupdate', fundir);
    return () => { io.disconnect(); v.removeEventListener('playing', mostrar); v.removeEventListener('timeupdate', fundir); };
  }, [video]);

  return (
    <section className="sec-hero tone-dark" id="top" data-tone="dark">
      {/* .sh-media: póster y video juntos, así el asentado de la entrada (SiteMotion) los mueve a los dos por igual */}
      <div className="sh-media">
        <picture>
          <source media={MQ_MOVIL} srcSet={publicUrl(POSTER.movil)} />
          <img className="sh-bg" src={publicUrl(POSTER.ancho)} alt={t.heroAlt} fetchPriority="high" decoding="async" />
        </picture>
        {video && (
          <video key={video} className="sh-bg sh-video" ref={ref} src={publicUrl(video)}
            autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
        )}
      </div>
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
