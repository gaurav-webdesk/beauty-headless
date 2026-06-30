import { Link } from '~/components/link';

import './beauty-footer.css';

export interface BeautyFooterLink {
  label: string;
  href: string;
}

interface Props {
  /** Shop column — BigCommerce categories (dynamic). */
  shopLinks: BeautyFooterLink[];
  /** Brand column — CMS pages (dynamic). */
  brandLinks: BeautyFooterLink[];
  /** Help column — CMS pages (dynamic). */
  helpLinks: BeautyFooterLink[];
}

// Custom Vellum footer — a pixel-for-pixel recreation of the live reference
// footer at https://beauty.workspacecms.ai/. The brand block, tagline, contact
// details and bottom bar are static; the Shop / Brand / Help columns are driven
// by live data (categories + CMS pages) passed in from the server component.
export function BeautyFooter({ shopLinks, brandLinks, helpLinks }: Props) {
  const year = new Date().getFullYear();

  const columns: Array<{ heading: string; links: BeautyFooterLink[] }> = [
    { heading: 'Shop', links: shopLinks },
    { heading: 'Brand', links: brandLinks },
    { heading: 'Help', links: helpLinks },
  ];

  return (
    <footer aria-label="Site footer" className="beauty-footer">
      <div className="beauty-footer__inner">
        <div>
          <Link className="beauty-footer__brand" href="/">
            Vellum Beauty Co.
          </Link>
          <p className="beauty-footer__tagline">
            Luxury skincare and beauty products formulated for every skin type. Clean ingredients,
            real results.
          </p>
          <address className="beauty-footer__contact">
            <a href="tel:+13235550192">(323) 555-0192</a>
            <p className="beauty-footer__addr">1124 N La Brea Ave, West Hollywood, CA 90038</p>
          </address>
        </div>

        {columns.map((column) => (
          <div key={column.heading}>
            <p className="beauty-footer__col-head">{column.heading}</p>
            <ul className="beauty-footer__links">
              {column.links.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="beauty-footer__bottom">
        <span>© {year} Vellum Beauty Co. — West Hollywood, CA</span>
        <a href="/sitemap.xml">Sitemap</a>
        <span>
          Demo site by{' '}
          <a href="https://workspacecms.ai" rel="noopener noreferrer" target="_blank">
            Workspace CMS
          </a>
        </span>
      </div>
    </footer>
  );
}
