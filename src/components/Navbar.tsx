import {useEffect} from 'react';
import {
  CONTACT_INSTAGRAM_URL,
  NAV_KEYS,
  TRANSLATIONS,
  type Language,
  type NavKey,
} from '../i18n';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  activeSection: NavKey | null;
  onSelectSection: (section: NavKey) => void;
  onLogoClick: () => void;
}

export function Navbar({
  lang,
  onChangeLang,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  activeSection,
  onSelectSection,
  onLogoClick,
}: NavbarProps) {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onCloseMenu]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: NavKey,
  ) => {
    event.preventDefault();
    onCloseMenu();
    onSelectSection(section);
  };

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onCloseMenu();
    onLogoClick();
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        <a
          href="#top"
          dir="ltr"
          onClick={handleBrandClick}
          className={`flex items-center gap-3 whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            menuOpen
              ? 'text-black md:text-white focus-visible:outline-black md:focus-visible:outline-white'
              : 'text-white focus-visible:outline-white'
          }`}
        >
          <span className="font-logo font-semibold text-[22px] sm:text-[26px] tracking-tight leading-none">
            lokopic
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] select-none tracking-[-0.02em] leading-none"
          >
            ✳&#xFE0E;
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6 shrink-0">
          <div
            dir="ltr"
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-1.5 text-[16px] text-white font-body"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              aria-label="العربية"
              aria-pressed={lang === 'ar'}
              className={`cursor-pointer transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                lang === 'ar'
                  ? 'font-semibold underline underline-offset-4 opacity-100'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              AR
            </button>
            <span aria-hidden="true" className="opacity-50 select-none">
              /
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-label="English"
              aria-pressed={lang === 'en'}
              className={`cursor-pointer transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                lang === 'en'
                  ? 'font-semibold underline underline-offset-4 opacity-100'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={CONTACT_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[23px] text-white underline hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              lang === 'ar'
                ? 'font-extrabold underline-offset-4'
                : 'underline-offset-2'
            }`}
          >
            {t.nav.contact}
          </a>
        </div>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? t.closeMenuLabel : t.openMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className={`md:hidden flex flex-col justify-center items-center gap-[5px] w-11 h-11 -me-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
            menuOpen ? 'focus-visible:outline-black' : 'focus-visible:outline-white'
          }`}
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black translate-y-[7px] rotate-45' : 'bg-white'
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black opacity-0' : 'bg-white opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black -translate-y-[7px] -rotate-45' : 'bg-white'
            }`}
          />
        </button>
      </header>

      <nav
        dir="ltr"
        aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Primary navigation'}
        className="hidden md:flex fixed left-8 lg:left-10 top-1/2 -translate-y-1/2 z-10 w-48 lg:w-56 flex-col items-stretch text-white"
      >
        {NAV_KEYS.map((key, index) => {
          const isActive = activeSection === key;
          const indexLabel = `0${index + 1}`;
          return (
            <a
              key={key}
              href={`#${key}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(event) => handleLinkClick(event, key)}
              className="group relative flex items-baseline justify-between gap-4 py-3.5 text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className={`font-body tabular-nums text-[11px] tracking-wider transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-45 group-hover:opacity-90'
                  }`}
                >
                  {indexLabel}
                </span>
                <span
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className={`inline-block text-[22px] lg:text-[26px] leading-tight transition-transform duration-200 group-hover:translate-x-1.5 ${
                    lang === 'ar' ? 'font-extrabold' : 'font-normal'
                  }`}
                >
                  {t.nav[key]}
                </span>
              </span>

              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                className={`shrink-0 transition-all duration-200 ${
                  lang === 'ar' ? '-scale-x-100 ' : ''
                }${
                  isActive
                    ? lang === 'ar'
                      ? 'opacity-100 -translate-x-0.5 -translate-y-0.5'
                      : 'opacity-100 translate-x-0.5 -translate-y-0.5'
                    : lang === 'ar'
                      ? 'opacity-40 group-hover:opacity-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                      : 'opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                }`}
              >
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.75M10.5 3.5V9.25"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-white/30"
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-white origin-left transition-transform duration-300 ease-out ${
                  isActive
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          );
        })}
      </nav>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-stretch px-8 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="flex flex-col items-stretch w-full max-w-sm"
        >
          {NAV_KEYS.map((key, index) => (
            <a
              key={key}
              href={`#${key}`}
              aria-current={activeSection === key ? 'page' : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => handleLinkClick(event, key)}
              className={`flex items-baseline justify-between gap-4 py-4 border-b border-black/15 text-[30px] text-black leading-none hover:opacity-60 transition-opacity ${
                lang === 'ar' ? 'font-extrabold' : 'font-medium'
              }`}
            >
              <span>{t.nav[key]}</span>
              <span
                aria-hidden="true"
                className="font-body tabular-nums text-[12px] text-black/45"
              >
                0{index + 1}
              </span>
            </a>
          ))}
          <a
            href={CONTACT_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={onCloseMenu}
            className={`pt-7 text-[28px] text-black leading-none underline underline-offset-4 hover:opacity-60 transition-opacity ${
              lang === 'ar' ? 'font-extrabold' : 'font-medium'
            }`}
          >
            {t.nav.contact}
          </a>

          <div
            dir="ltr"
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-2 pt-8 text-[20px] text-black font-body"
          >
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => onChangeLang('ar')}
              aria-label="العربية"
              aria-pressed={lang === 'ar'}
              className={`cursor-pointer transition-opacity ${
                lang === 'ar'
                  ? 'font-semibold underline underline-offset-4 opacity-100'
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              AR
            </button>
            <span aria-hidden="true" className="opacity-40 select-none">
              /
            </span>
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => onChangeLang('en')}
              aria-label="English"
              aria-pressed={lang === 'en'}
              className={`cursor-pointer transition-opacity ${
                lang === 'en'
                  ? 'font-semibold underline underline-offset-4 opacity-100'
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              EN
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
