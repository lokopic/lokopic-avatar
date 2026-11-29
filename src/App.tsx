/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ActionSheet } from './components/ActionSheet';
import { Navbar } from './components/Navbar';
import { ScrubVideo } from './components/ScrubVideo';
import { useTypewriter } from './hooks/useTypewriter';
import {
  CONTACT_INSTAGRAM_LABEL,
  CONTACT_INSTAGRAM_URL,
  PILL_KEYS,
  TRANSLATIONS,
  type Language,
  type TopicKey,
} from './i18n';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [hasSwitchedLang, setHasSwitchedLang] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [activeTopic, setActiveTopic] = useState<TopicKey | null>(null);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const t = TRANSLATIONS[lang];

  const { displayed, done } = useTypewriter(
    t.hero.typewriter,
    38,
    hasSwitchedLang ? 120 : 600,
  );

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);

    return () => window.clearTimeout(timer);
  }, []);

  const handleChangeLang = (nextLang: Language) => {
    if (nextLang === lang) return;
    setHasSwitchedLang(true);
    setLang(nextLang);
  };

  return (
    <div
      id="top"
      dir={dir}
      lang={lang}
      className={`relative min-h-screen w-full overflow-hidden ${lang === 'ar' ? 'font-arabic' : 'font-body'
        }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <ScrubVideo />

      <Navbar
        lang={lang}
        onChangeLang={handleChangeLang}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        activeSection={
          activeTopic === 'labs' ||
            activeTopic === 'studio' ||
            activeTopic === 'openings' ||
            activeTopic === 'shop' ||
            activeTopic === 'contact'
            ? activeTopic
            : null
        }
        onSelectSection={(section) => setActiveTopic(section)}
        onLogoClick={() => setActiveTopic(null)}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden outline-none"
      >
        <div
          className={`max-w-md lg:max-w-lg relative z-10 ${lang === 'en' ? 'md:ms-auto' : ''
            }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none select-none mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.35] text-white/90 blur-[4px] ${lang === 'ar' ? 'font-extrabold' : 'font-normal'
              }`}
          >
            {t.hero.introLine1}
            <br />
            {t.hero.introLine2}
          </div>

          <h1
            aria-label={t.hero.typewriter}
            className={`text-white mb-5 sm:mb-6 leading-[1.35] min-h-[54px] ${lang === 'ar'
              ? 'font-extrabold text-[clamp(24px,4.5vw,38px)]'
              : 'font-normal text-[clamp(18px,4vw,26px)]'
              }`}
          >
            <span aria-hidden="true">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-white align-middle ms-[2px] animate-blink" />
              )}
            </span>
          </h1>

          <div
            className={`flex flex-wrap gap-y-1 pills-transition ${pillsVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-[8px]'
              }`}
          >
            {PILL_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTopic(key)}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap cursor-pointer hover:bg-black hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.hero.pills[key]}
              </button>
            ))}

            <a
              href={CONTACT_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.contactAriaLabel}
              className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap cursor-pointer hover:bg-white hover:text-black transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>
                {t.hero.reachUsPrefix}{' '}
                <span
                  dir="ltr"
                  className="inline-block underline underline-offset-1"
                >
                  {CONTACT_INSTAGRAM_LABEL}
                </span>
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="1.25"
                  y="1.25"
                  width="9.5"
                  height="9.5"
                  rx="2.6"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle
                  cx="6"
                  cy="6"
                  r="2.1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="8.7" cy="3.3" r="0.65" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </main>

      <ActionSheet
        lang={lang}
        topic={activeTopic}
        onClose={() => setActiveTopic(null)}
      />
    </div>
  );
}
