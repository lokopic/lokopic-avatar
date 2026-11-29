import { useEffect, useRef, useState } from 'react';
import {
  CONTACT_INSTAGRAM_LABEL,
  CONTACT_INSTAGRAM_URL,
  TRANSLATIONS,
  type Language,
  type TopicKey,
} from '../i18n';

interface ActionSheetProps {
  lang: Language;
  topic: TopicKey | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ActionSheet({ lang, topic, onClose }: ActionSheetProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const sheetCopy = TRANSLATIONS[lang].sheet;

  useEffect(() => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  }, [topic]);

  useEffect(() => {
    setError('');
  }, [lang]);

  useEffect(() => {
    if (!topic) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [topic, onClose]);

  if (!topic) {
    return null;
  }

  const content = sheetCopy.topics[topic];
  const hasError = Boolean(error);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(sheetCopy.invalidEmailError);
      return;
    }

    if (trimmedMessage.length < 4) {
      setError(sheetCopy.shortMessageError);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="action-sheet-title"
      className="fixed inset-0 z-20 flex items-end sm:items-center justify-center bg-black/25 backdrop-blur-[2px] p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full sm:max-w-lg bg-white/95 backdrop-blur-md text-black border border-black/10 sm:rounded-2xl rounded-t-2xl p-6 sm:p-8 max-h-[88vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-[13px] text-black/60 mb-1">{content.kicker}</p>
            <h2
              id="action-sheet-title"
              className={`${lang === 'ar' ? 'font-arabic font-extrabold' : 'font-heading'
                } text-[24px] sm:text-[28px] leading-[1.2] tracking-tight text-black`}
            >
              {content.heading}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={sheetCopy.closeLabel}
            className="w-10 h-10 -mt-1 -me-2 flex items-center justify-center rounded-full text-black hover:bg-black/5 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-black"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 3L13 13M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.6] text-black/80 mb-6">
          {content.lead}
        </p>

        {content.items.length > 0 && (
          <div className="divide-y divide-black/10 border-y border-black/10 mb-6">
            {content.items.map((item) => (
              <div key={item.label} className="py-3.5">
                <div className="text-[15px] font-medium text-black">
                  {item.label}
                </div>
                <div className="text-[14px] text-black/70 mt-0.5 leading-[1.5]">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        )}

        {content.showForm &&
          (submitted ? (
            <div
              aria-live="polite"
              className="border border-black/10 rounded-xl p-5 bg-black/[0.02]"
            >
              <p className="text-[16px] text-black font-medium mb-1">
                {sheetCopy.receivedTitle}
              </p>
              <p className="text-[14px] text-black/75 leading-[1.55]">
                {sheetCopy.receivedBodyPrefix}
                {name.trim()
                  ? `${lang === 'ar' ? '، ' : ', '}${name.trim()}`
                  : ''}
                . {sheetCopy.receivedBodyMid}{' '}
                <span dir="ltr" className="inline-block underline underline-offset-2">
                  {email.trim()}
                </span>{' '}
                {sheetCopy.receivedBodySuffix}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sheet-name" className="sr-only">
                    {sheetCopy.namePlaceholder}
                  </label>
                  <input
                    id="sheet-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={sheetCopy.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-black/15 rounded-lg text-black placeholder:text-black/50 focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="sheet-email" className="sr-only">
                    {sheetCopy.emailPlaceholder}
                  </label>
                  <input
                    id="sheet-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    dir="ltr"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={sheetCopy.emailPlaceholder}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? 'sheet-form-error' : undefined}
                    required
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-black/15 rounded-lg text-black placeholder:text-black/50 focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="sheet-message" className="sr-only">
                  {sheetCopy.messageLabel}
                </label>
                <textarea
                  id="sheet-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={content.formPlaceholder}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? 'sheet-form-error' : undefined}
                  required
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-black/15 rounded-lg text-black placeholder:text-black/50 focus:outline-none focus:border-black transition-colors resize-none"
                />
              </div>
              {error && (
                <p id="sheet-form-error" role="alert" className="text-[13px] text-red-700">
                  {error}
                </p>
              )}
              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-[13px] text-black/60">
                  {sheetCopy.orReach}{' '}
                  <a
                    href={CONTACT_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-black underline underline-offset-2 hover:opacity-60 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    {CONTACT_INSTAGRAM_LABEL}
                  </a>
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 whitespace-nowrap shrink-0 cursor-pointer hover:bg-black/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {content.submitLabel ?? sheetCopy.defaultSubmit}
                </button>
              </div>
            </form>
          ))}
      </div>
    </div>
  );
}
