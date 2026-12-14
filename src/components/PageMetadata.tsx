import { useEffect, useMemo } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import type { SeoPageKey } from '../i18n/types';
import { applyPageSeoMetadata, createPageSeoMetadata } from '../seo/metadata';

export default function PageMetadata({ page }: { page: SeoPageKey }) {
  const { t } = useLocale();
  const metadata = useMemo(
    () => createPageSeoMetadata(page, t),
    [page, t],
  );

  useEffect(() => {
    applyPageSeoMetadata(metadata);
  }, [metadata]);

  return null;
}
