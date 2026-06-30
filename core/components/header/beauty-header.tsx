'use client';

import { Heart, Menu, Search, ShoppingBag, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import './beauty-header.css';

interface NavLink {
  label: string;
  href: string;
  groups?: Array<{
    label?: string;
    href?: string;
    links: Array<{ label: string; href: string }>;
  }>;
}

interface Props {
  logo: React.ReactNode;
  leftLinks: NavLink[];
  rightLinks: NavLink[];
  cartCount: number | null;
  wishlistCount?: number;
  cartHref: string;
  wishlistHref: string;
  searchHref: string;
  searchPlaceholder?: string;
}

export function BeautyHeader({
  logo,
  leftLinks,
  rightLinks,
  cartCount,
  wishlistCount = 0,
  cartHref,
  wishlistHref,
  searchHref,
  searchPlaceholder = 'Search Vellum...',
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [topbarOpen, setTopbarOpen] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`${searchHref}?term=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <header className="bh" ref={headerRef}>
      {/* ── Top announcement bar ── */}
      {topbarOpen && (
        <div className="bh__topbar">
          <div className="bh__topbar-inner">
            <p className="bh__topbar-text">
              Free Shipping on Orders Over $75 + Free Deluxe Sample with Every Order
              <span className="bh__topbar-sep" aria-hidden> · </span>
              <Link href="/" className="bh__topbar-cta">
                Shop Now <span aria-hidden>→</span>
              </Link>
            </p>
            <button
              className="bh__topbar-close"
              onClick={() => setTopbarOpen(false)}
              aria-label="Dismiss announcement"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="bh__bar">

        {/* ── Left nav ── */}
        <nav className="bh__nav bh__nav--left" aria-label="Primary left">
          {leftLinks.map((link) => (
            <div key={link.href} className="bh__item">
              {link.groups?.length ? (
                <>
                  <button
                    className="bh__link bh__link--btn"
                    onClick={() => setOpenDropdown(openDropdown === link.href ? null : link.href)}
                    aria-expanded={openDropdown === link.href}
                  >
                    {link.label}
                    <ChevronDown
                      size={11}
                      className={`bh__chevron${openDropdown === link.href ? ' bh__chevron--open' : ''}`}
                    />
                  </button>
                  {openDropdown === link.href && (
                    <div className="bh__dropdown">
                      {link.groups.map((group, gi) => (
                        <div key={gi} className="bh__dropdown-group">
                          {group.label && (
                            <p className="bh__dropdown-heading">{group.label}</p>
                          )}
                          {group.links.map((sub) => (
                            <Link key={sub.href} href={sub.href} className="bh__dropdown-link">
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link href={link.href} className="bh__link">
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* ── Divider ── */}
        <div className="bh__divider" aria-hidden />

        {/* ── Centre logo ── */}
        <Link href="/" className="bh__logo" aria-label="Home">
          {logo}
        </Link>

        {/* ── Divider ── */}
        <div className="bh__divider" aria-hidden />

        {/* ── Right nav ── */}
        <nav className="bh__nav bh__nav--right" aria-label="Primary right">
          {rightLinks.map((link) => (
            <div key={link.href} className="bh__item">
              <Link href={link.href} className="bh__link">
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        {/* ── Actions ── */}
        <div className="bh__actions">
          <form className="bh__search-form" onSubmit={handleSearch} role="search">
            <Search size={14} className="bh__search-icon" aria-hidden />
            <input
              className="bh__search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search"
            />
          </form>

          <Link href={wishlistHref} className="bh__wishlist-btn" aria-label={`Wishlist (${wishlistCount})`}>
            <Heart size={17} />
            <span>Wishlist ({wishlistCount})</span>
          </Link>

          <Link href={cartHref} className="bh__bag-btn" aria-label="Bag">
            <ShoppingBag size={16} />
            <span>Bag</span>
            {cartCount != null && cartCount > 0 && (
              <span className="bh__bag-count">{cartCount}</span>
            )}
          </Link>
        </div>

        {/* ── Mobile toggle ── */}
        <button
          className="bh__mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="bh__mobile">
          <form className="bh__mobile-search" onSubmit={handleSearch}>
            <Search size={14} aria-hidden />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search"
            />
          </form>

          <nav aria-label="Mobile navigation">
            {allLinks.map((link) => (
              <div key={link.href} className="bh__mobile-item">
                <Link href={link.href} className="bh__mobile-link">
                  {link.label}
                </Link>
                {link.groups?.flatMap((g) => g.links).map((sub) => (
                  <Link key={sub.href} href={sub.href} className="bh__mobile-sub">
                    {sub.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>

          <div className="bh__mobile-footer">
            <Link href={wishlistHref} className="bh__mobile-link">
              Wishlist ({wishlistCount})
            </Link>
            <Link href={cartHref} className="bh__mobile-link">
              Bag{cartCount ? ` (${cartCount})` : ''}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
