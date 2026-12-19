import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

// The button only shows while the visitor scrolls up: scrolling down means
// reading, and the button would cover the text it passes over.
const SCROLL_THRESHOLD = 8;

interface FloatingWhatsAppProps {
  href: string;
  label: string;
  onClick: () => void;
  // Ids of page sections that already show a WhatsApp button: the floating
  // button hides while any of them is on screen.
  hideWhileVisibleIds: string[];
}

// Round WhatsApp button fixed to the bottom corner of the viewport; its label
// is its accessible name and tooltip. While the cookie
// banner is open it is not shown (see .floating-whatsapp in global.css).
export default function FloatingWhatsApp({
  href,
  label,
  onClick,
  hideWhileVisibleIds,
}: FloatingWhatsAppProps) {
  // Hidden in the prerendered HTML and on first paint, until the page knows
  // whether one of the watched buttons is on screen.
  const [hidden, setHidden] = useState(true);
  const [reading, setReading] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const watchedIds = hideWhileVisibleIds.join(' ');

  useEffect(() => {
    const targets = watchedIds
      .split(' ')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!('IntersectionObserver' in window) || targets.length === 0) {
      setHidden(false);
      return undefined;
    }

    const visibleTargets = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleTargets.add(entry.target);
        } else {
          visibleTargets.delete(entry.target);
        }
      });
      setHidden(visibleTargets.size > 0);
    });
    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [watchedIds]);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > lastY + SCROLL_THRESHOLD) {
        setReading(true);
      } else if (y < lastY - SCROLL_THRESHOLD) {
        setReading(false);
      } else {
        return;
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  // Never hidden while it has keyboard focus or the pointer is on it.
  const isHidden = !engaged && (hidden || reading);

  return (
    <a
      aria-hidden={isHidden || undefined}
      aria-label={label}
      className={`floating-whatsapp${isHidden ? ' is-hidden' : ''}`}
      href={href}
      onBlur={() => setEngaged(false)}
      onClick={onClick}
      onFocus={() => setEngaged(true)}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      rel="noreferrer"
      tabIndex={isHidden ? -1 : undefined}
      target="_blank"
      title={label}
    >
      <MessageCircle aria-hidden="true" size={22} />
    </a>
  );
}
