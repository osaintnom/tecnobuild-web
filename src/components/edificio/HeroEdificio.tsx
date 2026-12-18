'use client';
import { useRef } from 'react';
import { useGSAP, gsap, ScrollTrigger, MQ_ANIM } from '@/lib/motion';
import { GAP } from './geometria';
import { Edificio } from './Edificio';
import './hero-edificio.css';

/**
 * Edificio del hero: aparece armándose, piso por piso (las capas bajan y encastran), y después solo se animan y resaltan,
 * en naranja, las ventanas, los balcones de vidrio y las barandas (lo que traemos); el resto queda quieto. Es decorativo
 * (sin rótulos). Sin movimiento o sin JS queda terminado, con esas piezas resaltadas a media intensidad. El bucle se pausa
 * fuera de pantalla. Solo transform y opacity.
 */
export function HeroEdificio() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ_ANIM, () => {
      const root = ref.current!;
      const q = (s: string) => gsap.utils.toArray<SVGElement>(s, root);
      const capas = q('.eg-lay');
      const piezas = q('.eg-pc-w, .eg-pc-bl, .eg-pc-r');

      gsap.set(capas, { opacity: 0, y: (i: number) => -GAP * 1.4 - i * 4 });
      gsap.set(q('.eg-shadow, .eg-ground'), { opacity: 0 });
      gsap.set(piezas, { opacity: 0 });
      gsap.set(root, { visibility: 'visible' });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to(q('.eg-ground, .eg-shadow'), { opacity: 1, duration: 0.8 }, 0.1)
        .to(capas, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.2);

      // Después del armado: ola de resaltado, de abajo hacia arriba, solo en las aberturas, los balcones de vidrio y las barandas
      const ola = gsap.to(piezas, {
        opacity: 1, duration: 0.7, ease: 'sine.inOut', paused: true,
        stagger: { each: 0.09, repeat: -1, yoyo: true, repeatDelay: 1.4 },
      });
      let armado = false, visible = true;
      const sync = () => (armado && visible ? ola.play() : ola.pause());
      tl.add(() => { armado = true; sync(); }, '+=0.1');
      const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (self) => { visible = self.isActive; sync(); } });
      return () => { st.kill(); tl.kill(); ola.kill(); gsap.set([...capas, ...piezas, ...q('.eg-shadow, .eg-ground')], { clearProps: 'transform,opacity' }); gsap.set(root, { clearProps: 'visibility' }); };
    });
    return () => mm.revert();
  }, { scope: ref });

  return <div className="he" ref={ref}><Edificio /></div>;
}
