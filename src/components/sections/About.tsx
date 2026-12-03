import { useLang } from '../../i18n/LangContext';
import { TransBreak } from '../../i18n/TransBreak';
import { useReveal } from '../../hooks/useReveal';
import { useDialogs } from '../../contexts/DialogsContext';
import { certifications, honors, type Certification } from '../../data/certifications';
import type { TranslationKey } from '../../i18n/translations';

const experience: { role: TranslationKey; org: TranslationKey; date: TranslationKey }[] = [
  { role: 'about.exp1_role', org: 'about.exp1_org', date: 'about.exp1_date' },
  { role: 'about.exp2_role', org: 'about.exp2_org', date: 'about.exp2_date' },
  { role: 'about.exp3_role', org: 'about.exp3_org', date: 'about.exp3_date' },
];

function CredentialList({ items, className }: { items: Certification[]; className?: string }) {
  const { t } = useLang();
  const { openCert } = useDialogs();

  return (
    <ul className={`cert-list-new${className ? ` ${className}` : ''}`}>
      {items.map((cert) => (
        <li className="cert-item-card" key={cert.id}>
          <div className="cert-item-icon-zone" aria-hidden="true">
            <div className={`cert-icon-bg ${cert.iconBg}`}>
              <i className={cert.icon} />
            </div>
          </div>
          <div className="cert-item-info">
            <span className={`cert-badge cert-badge-${cert.badgeVariant}`}>{t(cert.typeKey)}</span>
            <h4 className="cert-item-title">{t(cert.titleKey)}</h4>
            <p className="cert-item-issuer">
              <span>{t(cert.issuerKey)}</span>
            </p>
          </div>
          <button
            type="button"
            className="btn-view-cert"
            aria-label={`${t('cert.view')}: ${t(cert.titleKey)}`}
            title={t('cert.view')}
            onClick={() =>
              openCert({ url: cert.pdfUrl, title: `${t(cert.typeKey)} — ${t(cert.titleKey)}`, issuer: t(cert.issuerKey) })
            }
          >
            <i className="fa-solid fa-eye" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export function About() {
  const { t } = useLang();
  const { ref: textRef, visible: textVisible } = useReveal<HTMLDivElement>();
  const { ref: bodyRef, visible: bodyVisible } = useReveal<HTMLDivElement>();
  const { ref: asideRef, visible: asideVisible } = useReveal<HTMLDivElement>();
  const { ref: credRef, visible: credVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className={`section-header reveal${textVisible ? ' visible' : ''}`} ref={textRef}>
          <p className="section-label">{t('about.label')}</p>
          <h2 id="about-title" className="section-title">
            <TransBreak text={t('about.title')} />
          </h2>
        </div>

        <div className="about-grid">
          <div className={`about-text reveal${bodyVisible ? ' visible' : ''}`} ref={bodyRef}>
            <div className="about-body">
              <p className="about-desc">{t('about.p1')}</p>
              <p className="about-desc">{t('about.p2')}</p>
              <p className="about-desc">{t('about.p3')}</p>
              <p className="about-desc">{t('about.p4')}</p>
            </div>
            <ul className="about-tags" aria-label={t('aria.about_tags')}>
              {(['about.tag1', 'about.tag2', 'about.tag3', 'about.tag4', 'about.tag5', 'about.tag6'] as const).map((key) => (
                <li className="tag" key={key}>
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>

          <div className={`about-aside reveal reveal-delay${asideVisible ? ' visible' : ''}`} ref={asideRef}>
            <div className="about-card">
              <div className="about-card-icon" aria-hidden="true">
                <i className="fa-solid fa-code" />
              </div>
              <h3>{t('about.exp_title')}</h3>
              <ul className="exp-list">
                {experience.map((exp) => (
                  <li className="exp-item" key={exp.role}>
                    <span className="exp-role">{t(exp.role)}</span>
                    <span className="exp-org">{t(exp.org)}</span>
                    <span className="exp-date">{t(exp.date)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-card">
              <div className="about-card-icon" aria-hidden="true">
                <i className="fa-solid fa-graduation-cap" />
              </div>
              <h3>{t('about.edu_title')}</h3>
              <p>{t('about.edu_desc')}</p>
              <span className="about-card-badge">{t('about.edu_status')}</span>
            </div>

            <div className="about-card">
              <div className="about-card-icon" aria-hidden="true">
                <i className="fa-solid fa-language" />
              </div>
              <h3>{t('about.lang_title')}</h3>
              <p>{t('about.lang_desc')}</p>
            </div>
          </div>
        </div>

        {/* Credentials sit full-width below the text/aside pair so neither column outgrows the other. */}
        <div className={`about-credentials reveal${credVisible ? ' visible' : ''}`} ref={credRef}>
          <div className="about-card cert-section-card honor-section-card">
            <div className="about-card-icon" aria-hidden="true">
              <i className="fa-solid fa-certificate" />
            </div>
            <h3>{t('about.honor_title')}</h3>
            <CredentialList items={honors} className="honor-list" />
          </div>

          <div className="about-card cert-section-card">
            <div className="about-card-icon" aria-hidden="true">
              <i className="fa-solid fa-award" />
            </div>
            <h3>{t('about.cert_title')}</h3>
            <CredentialList items={certifications} />
          </div>
        </div>
      </div>
    </section>
  );
}
