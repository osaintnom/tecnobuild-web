'use client';
import { useRef, useState } from 'react';
import { CONTACT, whatsappUrl } from '@/content/site';
import { fieldValue, formsEnabled, sendForm } from '@/lib/forms';
import { track } from '@/lib/analytics';
import { Txt } from '@/components/Txt';

const FORM = 'contacto';
import { useSelection } from '@/state/selection';
import { useI18n } from '@/i18n/I18nProvider';

/** Contacto de quiénes somos: una consulta corta. La cotización detallada se arma en el catálogo. Se envía con lib/forms. */
export function Contact({ bare = false }: { bare?: boolean }) {
  const { showToast } = useSelection();
  const { t: { contact: t, forms: f, common, home: { meeting } }, locale } = useI18n();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  const RULES: Record<string, string> = { nombre: f.errName, tel: f.errPhone };
  const val = (n: string) => (formRef.current?.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? '';
  const check = (n: string) => { const ok = val(n).length > 1; setErrors((e) => ({ ...e, [n]: ok ? undefined : RULES[n] })); return ok; };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const bad = Object.keys(RULES).filter((n) => !check(n));
    if (bad.length) { (formRef.current?.elements.namedItem(bad[0]) as HTMLElement).focus(); return; }
    const v = (n: string) => fieldValue(formRef.current, n);
    setSending(true); setSendError(false);
    try {
      await sendForm({
        tipo: 'Contacto', idioma: locale, pagina: location.href, _hp: v('_hp'),
        nombre: v('nombre'), tel: v('tel'), empresa: v('empresa'), pisos: v('pisos'), link: v('link'), msg: v('msg'),
      });
      track('generate_lead', { form: FORM });
      setSent(true);
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  }

  async function copyMail() {
    track('mail_copy', { form: FORM });
    try { await navigator.clipboard.writeText(CONTACT.email); showToast(f.mailCopied); }
    catch { showToast(f.copyMailFallback(CONTACT.email)); }
  }

  return (
    <section className="quote tone-dark" id="reunion" data-tone="dark">
      <div className={`wrap q-grid${bare ? ' q-bare' : ''}`}>
        <div className="q-side">
          {/* Después del cierre (bare) el título ya está arriba: acá va solo la bajada */}
          {!bare && <h2 className="h2 rv"><Txt>{meeting.title}</Txt></h2>}
          <p className="lead"><Txt>{meeting.lead}</Txt></p>
          <div className="q-alt">
            <span>{f.preferWrite}</span>
            <div className="row"><span className="val">{CONTACT.email}</span><button className="copy" type="button" onClick={copyMail}>{f.copyMail}</button></div>
            <div className="row"><span>{f.whatsapp}</span>{CONTACT.whatsapp
              ? <a className="val" href={whatsappUrl(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { form: FORM })}>{CONTACT.whatsapp}</a>
              : <span className="val">{f.whatsappPending}</span>}</div>
          </div>
        </div>

        <div>
          <form className="form" ref={formRef} noValidate onSubmit={onSubmit} hidden={sent}>
            <div className="f-row">
              {(['nombre', 'tel'] as const).map((n) => (
                <div className="field" key={n}>
                  <label htmlFor={`c-${n}`}>{n === 'nombre' ? f.name : f.phone}</label>
                  <input id={`c-${n}`} name={n} required type={n === 'tel' ? 'tel' : 'text'} autoComplete={n === 'tel' ? 'tel' : 'name'}
                    aria-describedby={`ce-${n}`} aria-invalid={errors[n] ? true : undefined}
                    onBlur={(e) => { if (e.target.value) check(n); }} onInput={() => { if (errors[n]) check(n); }} />
                  <p className="err" id={`ce-${n}`}>{errors[n] ?? ''}</p>
                </div>
              ))}
            </div>
            <div className="f-row">
              <div className="field">
                <label htmlFor="c-empresa">{f.company} <span className="opt">{common.optional}</span></label>
                <input id="c-empresa" name="empresa" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="c-pisos">{f.floors} <span className="opt">{common.optional}</span></label>
                <input id="c-pisos" name="pisos" placeholder={f.floorsPh} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="c-link">{f.link} <span className="opt">{common.optional}</span></label>
              <input id="c-link" name="link" type="url" inputMode="url" placeholder={f.linkPh} />
            </div>
            <input className="hp" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="field">
              <label htmlFor="c-msg">{t.project} <span className="opt">{common.optional}</span></label>
              <textarea id="c-msg" name="msg" placeholder={t.projectPh} />
            </div>
            <div className="f-send">
              <span className="send-wrap">
                <button className="btn btn-primary" type="submit" disabled={sending} aria-busy={sending}>{sending ? f.sending : <Txt>{meeting.send}</Txt>}</button>
                <span className="end-line" aria-hidden="true" />
              </span>
              {!formsEnabled && <p className="proto-note">{f.protoNote}</p>}
              {sendError && <p className="send-err" role="alert">{f.errSend(CONTACT.email)}</p>}
            </div>
          </form>
          <div className="sent" hidden={!sent}>
            <p className="eyebrow">{f.sentK}</p>
            <h3 className="h3">{f.sentTitle}</h3>
            <div><button className="btn btn-ghost" type="button" onClick={() => { formRef.current?.reset(); setSent(false); }}>{f.sendAnother}</button></div>
          </div>
        </div>
      </div>
    </section>
  );
}
