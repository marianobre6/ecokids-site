import type { ReactNode } from 'react';
import { SpeechControls } from './SpeechControls';

interface PageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  speechText: string;
  icon: ReactNode;
  children: ReactNode;
}

export function PageLayout({
  eyebrow,
  title,
  subtitle,
  speechText,
  icon,
  children
}: PageLayoutProps) {
  return (
    <main id="conteudo-principal" className="page" tabIndex={-1} data-readable="true">
      <section className="page-intro" aria-labelledby="page-title">
        <div className="page-intro-copy">
          <div className="page-icon" aria-hidden="true">
            {icon}
          </div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
        <SpeechControls text={speechText} />
      </section>
      {children}
    </main>
  );
}
