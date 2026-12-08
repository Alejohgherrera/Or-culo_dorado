import { ChevronDown } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

interface FaqAccordionProps {
  limit?: number;
}

export default function FaqAccordion({ limit }: FaqAccordionProps) {
  const { t } = useLocale();
  const items = limit ? t.faq.items.slice(0, limit) : t.faq.items;

  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={limit !== undefined && index === 0}>
          <summary>
            <span>{item.question}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
