'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AMBIENTES, type AmbId } from '@/content/catalog';
import { FEATURED } from '@/content/destacados';
import { useI18n } from '@/i18n/I18nProvider';
import { CONTACT, whatsappUrl } from '@/content/site';
import { fieldValue, formsEnabled, sendForm } from '@/lib/forms';
import { track } from '@/lib/analytics';
import { useSelection } from '@/state/selection';
import { SelectionList } from '@/components/SelectionList';
import { ArmarAmbientes } from '@/components/recorrido/ArmarAmbientes';

const FORM = 'cotizacion';

type Required = 'nombre' | 'tel' | 'ubic';

/**
 * Página de cotización: arriba la selección (con Editar, que abre el recorrido ahí mismo, o las entradas al
 * recorrido si está vacía); abajo el formulario con la selección precargada (códigos TB). Se envía con lib/forms.
 */
export function Quote() {
  const { selection, showToast } = useSelection();
  const { t: { quote: t, forms: f, common, featured }, cat: ct, locale, href } = useI18n();
  const RULES: Record<Required, string> = { nombre: f.errName, tel: f.errPhone, ubic: f.errLocation };
  const [cats, setCats] = useState<Set<AmbId>>(new Set());
  const [errors, setErrors] = useState<Partial<Record<Required, string>>>({});
  const [sent, setSent] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  // Las categorías de la selección quedan marcadas en el formulario.
  useEffect(() => {
    setCats((prev) => {
      const next = new Set(prev);
      selection.forEach((s) => { if (s.ambiente) next.add(s.ambiente); });
      return next;
    });
  }, [selection]);

  useEffect(() => { if (sent) sentRef.current?.focus(); }, [sent]);

  // ?modelo=<código> (destacado cuya familia todavía no está en el catálogo): el mensaje llega con ese modelo nombrado.
  useEffect(() => {
    const d = FEATURED.find((x) => x.modelo === new URLSearchParams(location.search).get('modelo'));
    const msg = formRef.current?.elements.namedItem('msg') as HTMLTextAreaElement | null;
    if (d && msg && !msg.value) msg.value = featured.ask(featured.items[d.codigo].title.join('').trim(), d.modelo);
  }, [featured]);

  const valueOf = (name: string) => (formRef.current?.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
  function check(name: Required) {
    const ok = valueOf(name).length > 1;
    setErrors((e) => ({ ...e, [name]: ok ? undefined : RULES[name] }));
    return ok;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const bad = (Object.keys(RULES) as Required[]).filter((k) => !check(k));
    if (bad.length) { (formRef.current?.elements.namedItem(bad[0]) as HTMLElement).focus(); return; }
    const v = (n: string) => fieldValue(formRef.current, n);
    setSending(true); setSendError(false);
    try {
      await sendForm({
        tipo: 'Cotización', idioma: locale, pagina: location.href, _hp: v('_hp'),
        nombre: v('nombre'), tel: v('tel'), empresa: v('empresa'), pisos: v('pisos'), link: v('link'),
        ubic: v('ubic'), tam: v('tam'), msg: v('msg'),
        // Para el equipo, siempre en español: ambientes y modelos con su código TB y la nota del cliente.
        ambientes: AMBIENTES.filter((a) => cats.has(a.id)).map((a) => a.nombre).join(', '),
        modelos: [...selection.values()].map((s) => [s.codigo, s.nombre, s.detalle, s.nota && `nota: ${s.nota}`].filter(Boolean).join(' · ')).join('\n'),
      });
    } catch {
      setSendError(true);
      return;
    } finally {
      setSending(false);
    }
    const n = selection.size;
    track('generate_lead', { form: FORM, models: n });
    const parts = [
      `${valueOf('nombre')}${valueOf('empresa') ? ', ' + valueOf('empresa') : ''}`,
      t.sumSite(valueOf('ubic')),
      valueOf('tam'),
      [...cats].map((c) => ct.amb(c).nombre).join(', '),
      n ? t.sumModels(n, [...selection.keys()].join(', ')) : t.sumNoModels,
    ].filter(Boolean);
    setSent(parts.join(' · ') + '.');
  }

  function again() {
    formRef.current?.reset();
    setCats(new Set([...selection.values()].flatMap((s) => (s.ambiente ? [s.ambiente] : []))));
    setErrors({});
    setSent(null);
    requestAnimationFrame(() => (formRef.current?.elements.namedItem('nombre') as HTMLElement | null)?.focus());
  }

  async function copyMail() {
    track('mail_copy', { form: FORM });
    try { await navigator.clipboard.writeText(CONTACT.email); showToast(f.mailCopied); }
    catch { showToast(f.copyMailFallback(CONTACT.email)); }
  }

  const field = (name: Required, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={`q-${name}`}>{label}</label>
      <input id={`q-${name}`} name={name} required aria-describedby={`e-${name}`} aria-invalid={errors[name] ? true : undefined}
        onBlur={(e) => { if (e.target.value) check(name); }}
        onInput={() => { if (errors[name]) check(name); }}
        {...props} />
      <p className="err" id={`e-${name}`}>{errors[name] ?? ''}</p>
    </div>
  );

  return (
    <>
      <section className="qp-head" data-tone="light">
        <div className="wrap qp-in">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="h2 rv">{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <div className="qp-sel">
            <h2>{common.yourSelection} ({selection.size})</h2>
            {selection.size ? (
              <>
                <SelectionList />
                <p><Link className="btn-text" href={href('catalog')}>{t.moreModels}</Link></p>
              </>
            ) : (
              <>
                <p>{t.empty}</p>
                <p><Link className="btn-text" href={href('catalog')}>{t.toCatalog}</Link></p>
                <ArmarAmbientes />
              </>
            )}
          </div>
        </div>
      </section>

      <section className="quote tone-dark" id="cotizar" data-tone="dark">
        <div className="wrap q-grid">
          <div className="q-side">
            <h2 className="h2 rv">{t.formTitle}</h2>
            <div className="q-alt">
              <span>{f.preferWrite}</span>
              <div className="row"><span className="val">{CONTACT.email}</span><button className="copy" type="button" onClick={copyMail}>{f.copyMail}</button></div>
              <div className="row"><span>{f.whatsapp}</span>{CONTACT.whatsapp
                ? <a className="val" href={whatsappUrl(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { form: FORM })}>{CONTACT.whatsapp}</a>
                : <span className="val">{f.whatsappPending}</span>}</div>
            </div>
          </div>

          <div>
            <form className="form" ref={formRef} noValidate onSubmit={onSubmit} hidden={!!sent}>
              <div className="f-row">
                {field('nombre', f.name, { autoComplete: 'name' })}
                <div className="field">
                  <label htmlFor="q-empresa">{f.company} <span className="opt">{common.optional}</span></label>
                  <input id="q-empresa" name="empresa" autoComplete="organization" />
                </div>
              </div>
              <div className="f-row">
                {field('tel', f.phone, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: t.phonePh })}
                {field('ubic', t.location, { placeholder: t.locationPh })}
              </div>
              <div className="field">
                <label htmlFor="q-tam">{t.size} <span className="opt">{t.sizeHint}</span></label>
                <input id="q-tam" name="tam" placeholder={t.sizePh} />
              </div>
              <div className="f-row">
                <div className="field">
                  <label htmlFor="q-pisos">{f.floors} <span className="opt">{common.optional}</span></label>
                  <input id="q-pisos" name="pisos" placeholder={f.floorsPh} />
                </div>
                <div className="field">
                  <label htmlFor="q-link">{f.link} <span className="opt">{common.optional}</span></label>
                  <input id="q-link" name="link" type="url" inputMode="url" placeholder={f.linkPh} />
                </div>
              </div>
              <input className="hp" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <fieldset className="field">
                <legend>{t.rooms}</legend>
                <div className="chips">
                  {AMBIENTES.map((c) => (
                    <label className="chip" key={c.id}>
                      <input type="checkbox" name="cats" value={c.id} checked={cats.has(c.id)}
                        onChange={(e) => setCats((s) => { const n = new Set(s); if (e.target.checked) n.add(c.id); else n.delete(c.id); return n; })} />
                      <span>{ct.amb(c.id).nombre}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="field">
                <label htmlFor="q-msg">{t.msg} <span className="opt">{common.optional}</span></label>
                <textarea id="q-msg" name="msg" placeholder={t.msgPh} />
              </div>
              <div className="f-send">
                <span className="send-wrap">
                  <button className="btn btn-primary" type="submit" disabled={sending} aria-busy={sending}>{sending ? f.sending : f.send}</button>
                  <span className="end-line" aria-hidden="true" />
                </span>
                {!formsEnabled && <p className="proto-note">{f.protoNote}</p>}
                {sendError && <p className="send-err" role="alert">{f.errSend(CONTACT.email)}</p>}
              </div>
            </form>

            <div className="sent" ref={sentRef} hidden={!sent} tabIndex={-1}>
              <p className="eyebrow">{f.sentK}</p>
              <h3 className="h3">{f.sentTitle}</h3>
              <p>{sent}</p>
              <div><button className="btn btn-ghost" type="button" onClick={again}>{f.sendAnother}</button></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
