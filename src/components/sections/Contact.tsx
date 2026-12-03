import type { MouseEvent } from 'react';
import { useLang } from '../../i18n/LangContext';
import { TransBreak } from '../../i18n/TransBreak';
import { useReveal } from '../../hooks/useReveal';
import { useClipboardCopy } from '../../hooks/useClipboardCopy';

const EMAIL = 'lainramirez18@gmail.com';
const EMAIL_SUBJECT = 'Contacto desde tu portafolio';
const EMAIL_BODY = 'Hola Lain, buen día.\n\n';
const MAILTO_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;
const GMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}` +
  `&su=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

/** `mailto:` silently does nothing on desktops with no mail app configured (most people use
 *  webmail), so on mouse/trackpad devices open Gmail's compose window pre-filled instead.
 *  Touch devices keep `mailto:`, which reliably opens the phone's mail app. */
function openEmailComposer(e: MouseEvent<HTMLAnchorElement>) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  e.preventDefault();
  window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
}

export function Contact() {
  const { t } = useLang();
  const { ref: textRef, visible: textVisible } = useReveal<HTMLDivElement>();
  const { ref: gridRef, visible: gridVisible } = useReveal<HTMLDivElement>();
  const copy = useClipboardCopy();

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className={`section-header reveal${textVisible ? ' visible' : ''}`} ref={textRef}>
          <p className="section-label">{t('contact.label')}</p>
          <h2 id="contact-title" className="section-title">
            <TransBreak text={t('contact.title')} />
          </h2>
          <p className="section-lead contact-desc">{t('contact.desc')}</p>
        </div>

        <div className={`contact-body reveal reveal-delay${gridVisible ? ' visible' : ''}`} ref={gridRef}>
          <div className="contact-links-grid" role="group" aria-label={t('aria.contact_channels')}>
            <div className="contact-link-card" id="clc-whatsapp">
              <div className="clc-icon clc-icon--wa">
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              </div>
              <a
                href="https://wa.me/573209735859?text=Hola%20Lain,%20buen%20día"
                target="_blank"
                rel="noopener noreferrer"
                className="clc-body"
                aria-label="Contactar por WhatsApp"
              >
                <span className="clc-label">WhatsApp</span>
                <span className="clc-sub">+57 320 973 5859</span>
              </a>
              <button
                className="clc-copy-btn"
                aria-label={t('aria.copy_phone')}
                title={t('aria.copy_phone')}
                onClick={() => copy('+573209735859')}
              >
                <i className="fa-regular fa-copy" aria-hidden="true" />
              </button>
            </div>

            <div className="contact-link-card" id="clc-email">
              <div className="clc-icon clc-icon--email">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
              </div>
              <a href={MAILTO_URL} className="clc-body" aria-label="Enviar email" onClick={openEmailComposer}>
                <span className="clc-label">Email</span>
                <span className="clc-sub">{EMAIL}</span>
              </a>
              <button
                className="clc-copy-btn"
                aria-label={t('aria.copy_email')}
                title={t('aria.copy_email')}
                onClick={() => copy(EMAIL)}
              >
                <i className="fa-regular fa-copy" aria-hidden="true" />
              </button>
            </div>

            <div className="contact-link-card" id="clc-linkedin">
              <div className="clc-icon clc-icon--li">
                <i className="fa-brands fa-linkedin" aria-hidden="true" />
              </div>
              <a
                href="https://www.linkedin.com/in/lain-sthid-ramirez-rueda"
                target="_blank"
                rel="noopener noreferrer"
                className="clc-body"
                aria-label="Ver perfil de LinkedIn"
              >
                <span className="clc-label">LinkedIn</span>
                <span className="clc-sub">lain-sthid-ramirez-rueda</span>
              </a>
              <i className="fa-solid fa-arrow-up-right-from-square clc-arrow" aria-hidden="true" />
            </div>

            <div className="contact-link-card" id="clc-github">
              <div className="clc-icon clc-icon--gh">
                <i className="fa-brands fa-github" aria-hidden="true" />
              </div>
              <a
                href="https://github.com/Lain-Sthid-Ramirez-Rueda"
                target="_blank"
                rel="noopener noreferrer"
                className="clc-body"
                aria-label="Ver perfil de GitHub"
              >
                <span className="clc-label">GitHub</span>
                <span className="clc-sub">Lain-Sthid-Ramirez-Rueda</span>
              </a>
              <i className="fa-solid fa-arrow-up-right-from-square clc-arrow" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
