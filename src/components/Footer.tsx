'use client';
import { useI18n } from '@/i18n/I18nProvider';
import { EtgLink } from './EtgLink';

export function Footer() {
  const { t: { footer } } = useI18n();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="offices">
          {footer.offices.map((o) => (
            <div className="office" key={o.city}>
              <h3>{o.city}</h3>
              <p>{o.role}</p>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span><span className="lg">TECNO.BUILD</span>&nbsp; by <EtgLink /></span>
          <span>{footer.offices.map((o) => o.city).join(' · ')}</span>
          <span>© {new Date().getFullYear()} TECNO.BUILD</span>
        </div>
      </div>
    </footer>
  );
}
