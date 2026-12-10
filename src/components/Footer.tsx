import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { TranslationBundle } from '../data/translations';

interface FooterProps { t: TranslationBundle }

export const Footer: React.FC<FooterProps> = ({ t }) => (
  <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-brand-block">
        <a href="/" className="footer-brand"><ShieldCheck size={23} aria-hidden="true" />{t.brandName}</a>
        <p>{t.footer.initiative}</p>
      </div>
      <div className="footer-links-block">
        <span>{t.nav.guidance}</span>
        <a href="/official-guidance">{t.officialGuidance.title}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href="/annexures">{t.nav.annexures}</a>
        <a href="/home-vs-hospital">{t.nav.safety}</a>
        <a href="/collection-map">{t.nav.collectionLocator}</a>
        <a href="/about">About Aushadh Suraksha</a>
      </div>
      <p className="footer-disclaimer">{t.footer.disclaimer}</p>
    </div>
  </footer>
);
