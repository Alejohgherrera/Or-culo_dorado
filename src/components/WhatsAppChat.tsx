import { ChevronUp, MessageCircle, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { whatsappUrlWithMessage } from '../config/contact';

const MAX_LENGTH = 500;

interface WhatsAppChatTexts {
  launcher: string;
  subtitle: string;
  welcome: string;
  quickReplies: string[];
  fieldLabel: string;
  send: string;
  privacy: string;
  close: string;
}

interface WhatsAppChatProps {
  brandName: string;
  logoSrc: string;
  texts: WhatsAppChatTexts;
  // Records the click (whatsapp_click). It never receives the message.
  onSend: () => void;
}

// Chat-style panel that opens WhatsApp with what the visitor wrote. There is
// no backend: nothing is sent or stored until WhatsApp opens.
//
// The launcher is a capsule in the margin beside the content on wide screens,
// a circle where only that fits, and a bar fixed to the bottom of the screen
// elsewhere; the page reserves the bar's height so it never covers content.
// While the cookie banner is open the launcher is not shown (global.css).
export default function WhatsAppChat({ brandName, logoSrc, texts, onSend }: WhatsAppChatProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const panelId = useId();
  const titleId = useId();
  const fieldId = useId();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const wasOpen = useRef(false);
  const trimmed = message.trim();

  useEffect(() => {
    if (open) {
      fieldRef.current?.focus();
    } else if (wasOpen.current) {
      launcherRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  const send = () => {
    if (!trimmed) {
      fieldRef.current?.focus();
      return;
    }
    onSend();
    // A button rather than a link: the link address would carry the message,
    // and analytics tools record the address of links that are clicked.
    const url = whatsappUrlWithMessage(trimmed);
    const opened = window.open(url, '_blank');
    if (opened) {
      opened.opener = null;
    } else {
      window.location.assign(url);
    }
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setOpen(false);
    }
  };

  const chooseReply = (reply: string) => {
    setMessage(reply);
    fieldRef.current?.focus();
  };

  return (
    <div className="wa-chat">
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className="wa-chat-launcher"
        hidden={open}
        onClick={() => setOpen(true)}
        ref={launcherRef}
        title={texts.launcher}
        type="button"
      >
        <span aria-hidden="true" className="wa-chat-launcher-icon">
          <MessageCircle size={18} />
        </span>
        <span className="wa-chat-launcher-text">{texts.launcher}</span>
        <ChevronUp aria-hidden="true" className="wa-chat-launcher-arrow" size={20} />
      </button>

      {open && (
        <section
          aria-labelledby={titleId}
          aria-modal="false"
          className="wa-chat-panel"
          id={panelId}
          onKeyDown={onPanelKeyDown}
          role="dialog"
        >
          <header className="wa-chat-header">
            <img alt="" className="wa-chat-logo" decoding="async" height="44" src={logoSrc} width="44" />
            <div className="wa-chat-heading">
              <h2 id={titleId}>{brandName}</h2>
              <p>{texts.subtitle}</p>
            </div>
            <button aria-label={texts.close} className="wa-chat-close" onClick={() => setOpen(false)} type="button">
              <X aria-hidden="true" size={20} />
            </button>
          </header>

          <div className="wa-chat-body">
            <p className="wa-chat-bubble">{texts.welcome}</p>
            <div className="wa-chat-replies">
              {texts.quickReplies.map((reply) => (
                <button className="wa-chat-reply" key={reply} onClick={() => chooseReply(reply)} type="button">
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form
            className="wa-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <label htmlFor={fieldId}>{texts.fieldLabel}</label>
            <textarea
              id={fieldId}
              maxLength={MAX_LENGTH}
              onChange={(event) => setMessage(event.target.value.slice(0, MAX_LENGTH))}
              ref={fieldRef}
              rows={3}
              value={message}
            />
            <div className="wa-chat-actions">
              <span className="wa-chat-count">
                {message.length} / {MAX_LENGTH}
              </span>
              <button aria-disabled={!trimmed} className="button button-primary wa-chat-send" type="submit">
                <MessageCircle aria-hidden="true" size={16} />
                {texts.send}
              </button>
            </div>
            <p className="wa-chat-privacy">{texts.privacy}</p>
          </form>
        </section>
      )}
    </div>
  );
}
