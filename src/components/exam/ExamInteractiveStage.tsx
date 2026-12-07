import { Suspense } from 'react';
import { examRootBySlug, isExamInteractive } from '../../exam/interactiveRegistry';

type Props = {
  slug: string;
  locale?: 'en';
};

export default function ExamInteractiveStage({ slug, locale }: Props) {
  if (!isExamInteractive(slug)) return null;

  const Root = examRootBySlug[slug];
  return (
    <Suspense
      fallback={
        <div
          className="interactive-loading interactive-loading--explore"
          role="status"
          aria-live="polite"
          aria-label={locale === 'en' ? 'Loading the figure' : '互動內容載入中'}
        >
          <span className="interactive-loading__mark" />
        </div>
      }
    >
      <Root locale={locale} />
    </Suspense>
  );
}
