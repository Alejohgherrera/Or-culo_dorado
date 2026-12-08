import { ArrowDownRight, Compass, MessageCircle, Sparkles } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

const icons = [MessageCircle, Compass, Sparkles];

export default function ProcessSteps() {
  const { t } = useLocale();

  return (
    <div className="process-grid">
      {t.process.steps.map((step, index) => {
        const Icon = icons[index];
        return (
          <article className="process-step" key={step.title}>
            <div className="process-step-meta">
              <span className="process-step-icon"><Icon size={20} aria-hidden="true" /></span>
              <span className="process-step-number">0{index + 1}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {index < t.process.steps.length - 1 && <ArrowDownRight className="process-step-arrow" size={18} aria-hidden="true" />}
          </article>
        );
      })}
    </div>
  );
}
