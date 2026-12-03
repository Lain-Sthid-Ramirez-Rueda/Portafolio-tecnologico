import { useLang } from '../../i18n/LangContext';
import { useDialogs } from '../../contexts/DialogsContext';
import { projects } from '../../data/projects';
import { certifications, honors } from '../../data/certifications';
import type { TranslationKey } from '../../i18n/translations';

/* Real counts derived from the data files — the hero never shows a number that isn't backed by
 * an entry on the page. Static (no count-up animation) so the first paint is final: no CLS, no
 * main-thread work before hydration. */
const STATS: { value: number; key: TranslationKey }[] = [
  { value: projects.length, key: 'hero.stat_projects' },
  { value: honors.length, key: 'hero.stat_honors' },
  { value: certifications.length, key: 'hero.stat_certs' },
];

export function Hero() {
  const { t } = useLang();
  const { openCv, openTerminal, state } = useDialogs();

  return (
    <section className="hero" id="hero" aria-label={t('aria.hero')}>
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-avatar">
          <picture>
            <source srcSet="/assets/img/profile.avif" type="image/avif" />
            <source srcSet="/assets/img/profile.webp" type="image/webp" />
            <img
              src="/assets/img/profile.png"
              alt="Foto de perfil de Lain Sthid Ramirez Rueda"
              className="profile-img"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={400}
              height={400}
            />
          </picture>
        </div>

        <p className="hero-eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{t('hero.available')}</span>
        </p>

        <h1 className="hero-title">
          <span className="title-name">
            Lain Sthid
            <br />
            Ramirez Rueda
          </span>
          <span className="hero-role">{t('hero.role').replace('\n', ' ')}</span>
        </h1>

        <p className="hero-subtitle">{t('hero.subtitle')}</p>

        <div className="hero-cta-group">
          <a href="#projects" className="btn btn-primary btn-lg">
            <span>{t('hero.cta_primary')}</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-ghost btn-lg">
            <span>{t('hero.cta_secondary')}</span>
          </a>
        </div>

        <div className="hero-links" role="group" aria-label={t('aria.hero_links')}>
          <button
            id="btn-download-cv"
            className="hero-link"
            aria-haspopup="dialog"
            aria-expanded={state.name === 'cv'}
            onClick={openCv}
          >
            <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
            <span>{t('hero.download_cv')}</span>
          </button>
          <button
            id="btn-open-terminal"
            className="hero-link"
            aria-haspopup="dialog"
            aria-expanded={state.name === 'terminal'}
            onClick={openTerminal}
          >
            <i className="fa-solid fa-terminal" aria-hidden="true" />
            <span>{t('hero.open_terminal')}</span>
          </button>
          <a
            href="https://github.com/Lain-Sthid-Ramirez-Rueda"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link"
            aria-label="Perfil de GitHub"
          >
            <i className="fa-brands fa-github" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/lain-sthid-ramirez-rueda"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link"
            aria-label="Perfil de LinkedIn"
          >
            <i className="fa-brands fa-linkedin" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>

        <dl className="hero-stats">
          {STATS.map((stat) => (
            <div className="stat" key={stat.key}>
              <dt className="stat-label">{t(stat.key)}</dt>
              <dd className="stat-number">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a href="#about" className="scroll-indicator" aria-label={`${t('hero.scroll')} — ${t('aria.scroll_to_about')}`}>
        <span className="scroll-mouse" aria-hidden="true">
          <span className="scroll-wheel" />
        </span>
      </a>
    </section>
  );
}
