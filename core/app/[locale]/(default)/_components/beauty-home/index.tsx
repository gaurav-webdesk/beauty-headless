/* eslint-disable @next/next/no-img-element */
import { Gallery } from './gallery';

import './beauty-home.css';

// Vellum Beauty Co. homepage — a faithful recreation of the live reference
// (https://beauty.workspacecms.ai/). Product/collection links point to
// placeholder paths; wire them to real BigCommerce routes when available.
// Header, footer, cart and checkout are provided by the (default) layout and
// are intentionally left untouched.
export function BeautyHome() {
  return (
    <>
      {/* ---------------------------------------------- HERO */}
      <section className="beauty-hero">
        <div aria-hidden="true" className="beauty-hero__blob" />
        <div aria-hidden="true" className="beauty-hero__blob beauty-hero__blob--two" />
        <div className="beauty-hero__inner">
          <div>
            <p className="beauty-hero__eyebrow">Clean Skincare · Made in Los Angeles</p>
            <h1 className="beauty-hero__heading">
              Skin you can feel.
              <br />
              Ingredients <em>you can trust.</em>
            </h1>
            <p className="beauty-hero__lede">
              Vellum is a science-backed indie beauty brand from Los Angeles — small batches,
              dermatologist-reviewed formulas, no fillers, no fragrance, no compromises. Just skin
              that looks like yours, only better.
            </p>
            <div className="beauty-hero__cta-row">
              <a className="beauty-hero__cta-primary" href="/shop">
                Shop Skincare
              </a>
              <a className="beauty-hero__cta-secondary" href="/routines">
                Take the Skin Quiz
              </a>
            </div>
            <div className="beauty-hero__rating">
              <span aria-hidden="true" className="beauty-hero__rating-stars">
                ★★★★★
              </span>
              <span>
                <strong>4.9 / 5</strong> across 8,400+ verified reviews
              </span>
            </div>
          </div>
          <div className="beauty-hero__visual">
            <div className="beauty-hero__product-frame">
              <img
                alt="Vellum Radiance Serum — minimalist amber glass bottle on a cream backdrop"
                fetchPriority="high"
                loading="eager"
                src="https://images.unsplash.com/photo-1702475139570-b90434243af2?w=1200&q=85&fm=jpg&fit=crop"
              />
            </div>
            <div className="beauty-hero__product-tag">
              <span className="beauty-hero__product-tag-label">Bestseller</span>
              <span className="beauty-hero__product-tag-title">Radiance Serum No. 03</span>
              <span className="beauty-hero__product-tag-meta">
                $68 · 1 fl oz · with niacinamide + vitamin C
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- BENEFITS */}
      <section className="beauty-bens">
        <div className="beauty-bens__inner">
          <div className="beauty-bens__item">
            <span aria-hidden="true" className="beauty-bens__icon">
              ✓
            </span>
            <span className="beauty-bens__label">
              Clean-Tested
              <span className="beauty-bens__sub">1,800+ ingredient screen</span>
            </span>
          </div>
          <div className="beauty-bens__item">
            <span aria-hidden="true" className="beauty-bens__icon">
              Rx
            </span>
            <span className="beauty-bens__label">
              Dermatologist-Reviewed
              <span className="beauty-bens__sub">Board-certified panel</span>
            </span>
          </div>
          <div className="beauty-bens__item">
            <span aria-hidden="true" className="beauty-bens__icon">
              ♥
            </span>
            <span className="beauty-bens__label">
              Cruelty-Free
              <span className="beauty-bens__sub">Leaping Bunny certified</span>
            </span>
          </div>
          <div className="beauty-bens__item">
            <span aria-hidden="true" className="beauty-bens__icon">
              co₂
            </span>
            <span className="beauty-bens__label">
              Carbon-Neutral
              <span className="beauty-bens__sub">Climate Neutral Certified</span>
            </span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- TICKER (social-proof marquee) */}
      <div aria-hidden="true" className="beauty-ticker">
        <div className="beauty-ticker__track">
          {[0, 1].map((dup) =>
            [
              '⭐ Sarah M. just ordered the Radiance Serum — Los Angeles',
              '🛒 47 people are shopping the Morning Ritual Kit right now',
              '⭐ Emma K. left a 5-star review for the Vitamin C Brightener',
              '🎉 Order #84293 just shipped to New York',
              '⭐ Rachel T. repurchased the Gentle Exfoliant for the 4th time',
              '🛒 The Hydration Bundle is a bestseller — 230 sold this week',
              "⭐ Jenna L. said 'Best skincare I've ever tried — game changer'",
              '🎉 Free shipping activated on 312 orders today',
            ].map((msg, i) => (
              <span className="beauty-ticker__item" key={`${dup}-${i}`}>
                {msg}
                <span className="beauty-ticker__sep">◆</span>
              </span>
            )),
          )}
        </div>
      </div>

      {/* ---------------------------------------------- STATS STRIP */}
      <section aria-label="Vellum Beauty at a glance" className="beauty-statsstrip">
        <div className="beauty-statsstrip__inner">
          <div className="beauty-statsstrip__item">
            <span className="beauty-statsstrip__value">60-Day</span>
            <span className="beauty-statsstrip__label">Satisfaction Guarantee</span>
          </div>
          <div className="beauty-statsstrip__item">
            <span className="beauty-statsstrip__value">1,800+</span>
            <span className="beauty-statsstrip__label">Excluded Ingredients</span>
          </div>
          <div className="beauty-statsstrip__item">
            <span className="beauty-statsstrip__value">Leaping Bunny</span>
            <span className="beauty-statsstrip__label">Certified</span>
          </div>
          <div className="beauty-statsstrip__item">
            <span className="beauty-statsstrip__value">50,000+</span>
            <span className="beauty-statsstrip__label">Happy Customers</span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- FEATURED PRODUCTS */}
      <section className="beauty-prods">
        <div className="beauty-secthead">
          <div>
            <p className="beauty-secthead__eyebrow">Shop the hero shelf</p>
            <h2 className="beauty-secthead__heading">
              Three formulas <em>doing the work</em> of nine.
            </h2>
          </div>
          <p className="beauty-secthead__lede">
            A serum, a cream, a cleanser. Each one is the result of two years of formulation, six
            rounds of clinical testing, and a single rule: it earns its bottle or it doesn’t ship.
          </p>
        </div>
        <div className="beauty-prods__grid">
          <a
            aria-label="Shop Radiance Serum No. 03 — Serum"
            className="beauty-prods__card"
            href="/products/radiance-serum-no-3"
          >
            <div className="beauty-prods__photo-wrap">
              <img
                alt="Vellum Radiance Serum amber glass dropper bottle"
                className="beauty-prods__photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1713768704571-6aeb0d0e5105?w=900&q=85&fm=jpg&fit=crop"
              />
              <span className="beauty-prods__badge">Bestseller</span>
            </div>
            <div className="beauty-prods__body">
              <span className="beauty-prods__cat">Serum</span>
              <h3 className="beauty-prods__name">Radiance Serum No. 03</h3>
              <p className="beauty-prods__desc">
                10% niacinamide + 5% vitamin C. Visible glow in 14 days, even tone in 8 weeks.
                Lightweight, fragrance-free.
              </p>
              <div className="beauty-prods__foot">
                <span className="beauty-prods__price">$68</span>
                <span className="beauty-prods__shop">Shop</span>
              </div>
            </div>
          </a>
          <a
            aria-label="Shop Vellum Cushion Cream — Cream"
            className="beauty-prods__card"
            href="/products/vellum-cushion-cream"
          >
            <div className="beauty-prods__photo-wrap">
              <img
                alt="Vellum Cushion Cream — open white jar of whipped moisturizer"
                className="beauty-prods__photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1763503834047-ac85c4105c0b?w=900&q=85&fm=jpg&fit=crop"
              />
              <span className="beauty-prods__badge">New</span>
            </div>
            <div className="beauty-prods__body">
              <span className="beauty-prods__cat">Cream</span>
              <h3 className="beauty-prods__name">Vellum Cushion Cream</h3>
              <p className="beauty-prods__desc">
                Peptide-rich whipped moisturizer with squalane + ceramides. Replaces three steps;
                finishes like satin, never tacky.
              </p>
              <div className="beauty-prods__foot">
                <span className="beauty-prods__price">$74</span>
                <span className="beauty-prods__shop">Shop</span>
              </div>
            </div>
          </a>
          <a
            aria-label="Shop Cleansing Balm No. 1 — Cleanser"
            className="beauty-prods__card"
            href="/products/cleansing-balm-no-1"
          >
            <div className="beauty-prods__photo-wrap">
              <img
                alt="Vellum Cleansing Balm No. 1 jar and box"
                className="beauty-prods__photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1728977599042-ecb49fb3e4d2?w=900&q=85&fm=jpg&fit=crop"
              />
            </div>
            <div className="beauty-prods__body">
              <span className="beauty-prods__cat">Cleanser</span>
              <h3 className="beauty-prods__name">Cleansing Balm No. 1</h3>
              <p className="beauty-prods__desc">
                Sugarcane-derived emulsifying balm. Melts SPF, mascara, and the day. Leaves skin
                feeling cushioned, never stripped.
              </p>
              <div className="beauty-prods__foot">
                <span className="beauty-prods__price">$42</span>
                <span className="beauty-prods__shop">Shop</span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* ---------------------------------------------- INGREDIENT STORY */}
      <section className="beauty-ingr">
        <div className="beauty-ingr__inner">
          <div className="beauty-ingr__visual">
            <img
              alt="A glass dropper lifting a single drop of botanical serum over a cream porcelain plate"
              loading="lazy"
              src="https://images.unsplash.com/photo-1767256046031-743d33937c4e?w=1200&q=85&fm=jpg&fit=crop"
            />
            <span className="beauty-ingr__caption">Formulated in Los Angeles</span>
          </div>
          <div className="beauty-ingr__body">
            <p className="beauty-ingr__eyebrow">Our promise</p>
            <h2 className="beauty-ingr__heading">
              Backed by science,
              <br />
              formulated <em>with care.</em>
            </h2>
            <p className="beauty-ingr__lede">
              Vellum’s lab is in Echo Park. Every formula goes through six rounds of clinical
              testing, two consumer in-use studies, and a board-certified derm review before it
              ships. Then it goes through yours.
            </p>
            <ul className="beauty-ingr__list">
              <li className="beauty-ingr__item">
                <span aria-hidden="true" className="beauty-ingr__check">
                  ✓
                </span>
                <p>
                  <strong>1,800-ingredient screen.</strong> We exclude every ingredient on the EU
                  restricted list — even where US law still allows it.
                </p>
              </li>
              <li className="beauty-ingr__item">
                <span aria-hidden="true" className="beauty-ingr__check">
                  ✓
                </span>
                <p>
                  <strong>Clinically active dosages.</strong> We list the % of every active on the
                  front of the bottle. If it’s under the studied threshold, it doesn’t go in.
                </p>
              </li>
              <li className="beauty-ingr__item">
                <span aria-hidden="true" className="beauty-ingr__check">
                  ✓
                </span>
                <p>
                  <strong>Recyclable, refillable glass.</strong> Refills ship in 92% post-consumer
                  paper. The bottle stays in your cabinet for the next ten years.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- SHOP BY CONCERN */}
      <section className="beauty-concerns">
        <div className="beauty-concerns__head">
          <p className="beauty-concerns__eyebrow">Find what your skin needs</p>
          <h2 className="beauty-concerns__heading">Shop by concern.</h2>
        </div>
        <div className="beauty-concerns__grid">
          <a
            aria-label="Shop Brightening — 12 products"
            className="beauty-concerns__tile"
            href="/collections/brightening"
          >
            <img
              alt="Brightening — even-toned, glowing skin in profile"
              loading="lazy"
              src="https://images.unsplash.com/photo-1577746838851-816a43ca8733?w=800&q=85&fm=jpg&fit=crop"
            />
            <span aria-hidden="true" className="beauty-concerns__tile-veil" />
            <span className="beauty-concerns__tile-label">
              Brightening<span className="beauty-concerns__tile-count">12 products</span>
            </span>
          </a>
          <a
            aria-label="Shop Hydration — 12 products"
            className="beauty-concerns__tile"
            href="/collections/hydration-recovery"
          >
            <img
              alt="Hydrating moisturizer jars on a wooden tray — Vellum"
              loading="lazy"
              src="https://images.unsplash.com/photo-1629732097571-b042b35aa3ed?w=800&q=85&fm=jpg&fit=crop"
            />
            <span aria-hidden="true" className="beauty-concerns__tile-veil" />
            <span className="beauty-concerns__tile-label">
              Hydration<span className="beauty-concerns__tile-count">12 products</span>
            </span>
          </a>
          <a
            aria-label="Shop Anti-Aging — 6 products"
            className="beauty-concerns__tile"
            href="/collections/actives"
          >
            <img
              alt="Anti-aging serum bottles stacked on cream backdrop"
              loading="lazy"
              src="https://images.unsplash.com/photo-1771955216611-0a826d819978?w=800&q=85&fm=jpg&fit=crop"
            />
            <span aria-hidden="true" className="beauty-concerns__tile-veil" />
            <span className="beauty-concerns__tile-label">
              Anti-Aging<span className="beauty-concerns__tile-count">6 products</span>
            </span>
          </a>
          <a
            aria-label="Shop Clarifying — 12 products"
            className="beauty-concerns__tile"
            href="/collections/clean-essentials"
          >
            <img
              alt="Clarifying skincare lineup on a brass tray"
              loading="lazy"
              src="https://images.unsplash.com/photo-1739980104488-408eff709fff?w=800&q=85&fm=jpg&fit=crop"
            />
            <span aria-hidden="true" className="beauty-concerns__tile-veil" />
            <span className="beauty-concerns__tile-label">
              Clarifying<span className="beauty-concerns__tile-count">12 products</span>
            </span>
          </a>
          <a
            aria-label="Shop Sensitive Skin — 12 products"
            className="beauty-concerns__tile"
            href="/collections/clean-essentials"
          >
            <img
              alt="Soothing balm for sensitive skin"
              loading="lazy"
              src="https://images.unsplash.com/photo-1655892836674-1df10277925e?w=800&q=85&fm=jpg&fit=crop"
            />
            <span aria-hidden="true" className="beauty-concerns__tile-veil" />
            <span className="beauty-concerns__tile-label">
              Sensitive Skin<span className="beauty-concerns__tile-count">12 products</span>
            </span>
          </a>
        </div>
      </section>

      {/* ---------------------------------------------- ROUTINE */}
      <section className="beauty-routine">
        <div className="beauty-routine__head">
          <p className="beauty-routine__eyebrow">The Vellum Method</p>
          <h2 className="beauty-routine__heading">
            Build your routine <em>in three steps.</em>
          </h2>
          <p className="beauty-routine__sub">
            We’ve done the homework so you can do less. Three formulas, used in order, twice a day.
            That’s the routine.
          </p>
        </div>
        <div className="beauty-routine__steps">
          <div className="beauty-routine__step">
            <span aria-hidden="true" className="beauty-routine__step-num">
              1
            </span>
            <div className="beauty-routine__step-photo">
              <img
                alt="Marble Cleansing Balm"
                loading="lazy"
                src="https://images.unsplash.com/photo-1728977599042-ecb49fb3e4d2?w=400&q=85&fm=jpg&fit=crop"
              />
            </div>
            <p className="beauty-routine__step-label">Step 01 · Cleanse</p>
            <h3 className="beauty-routine__step-title">Marble Cleansing Balm</h3>
            <p className="beauty-routine__step-body">
              Warm a pea-sized scoop. Massage onto dry skin for 30 seconds. Rinse with warm water.
              SPF and the day go down the drain.
            </p>
          </div>
          <div className="beauty-routine__step">
            <span aria-hidden="true" className="beauty-routine__step-num">
              2
            </span>
            <div className="beauty-routine__step-photo">
              <img
                alt="Radiance Serum No. 03"
                loading="lazy"
                src="https://images.unsplash.com/photo-1713768704571-6aeb0d0e5105?w=400&q=85&fm=jpg&fit=crop"
              />
            </div>
            <p className="beauty-routine__step-label">Step 02 · Treat</p>
            <h3 className="beauty-routine__step-title">Radiance Serum No. 03</h3>
            <p className="beauty-routine__step-body">
              Two drops, mornings. Niacinamide + vitamin C even tone over eight weeks. Layer under
              sunscreen and walk out.
            </p>
          </div>
          <div className="beauty-routine__step">
            <span aria-hidden="true" className="beauty-routine__step-num">
              3
            </span>
            <div className="beauty-routine__step-photo">
              <img
                alt="Vellum Cushion Cream"
                loading="lazy"
                src="https://images.unsplash.com/photo-1763503834047-ac85c4105c0b?w=400&q=85&fm=jpg&fit=crop"
              />
            </div>
            <p className="beauty-routine__step-label">Step 03 · Cushion</p>
            <h3 className="beauty-routine__step-title">Vellum Cushion Cream</h3>
            <p className="beauty-routine__step-body">
              A fingertip swept across both cheeks. Peptides, squalane, ceramides. Day or night,
              never tacky, never heavy.
            </p>
          </div>
        </div>
        <div className="beauty-routine__cta">
          <a href="/routines">Take the 90-second skin quiz</a>
        </div>
      </section>

      {/* ---------------------------------------------- OUR WORK GALLERY */}
      <Gallery />

      {/* ---------------------------------------------- REVIEWS */}
      <section className="beauty-rvw">
        <div className="beauty-rvw__agg">
          <div className="beauty-rvw__agg-left">
            <span className="beauty-rvw__agg-score">4.9</span>
            <div className="beauty-rvw__agg-meta">
              <span aria-hidden="true" className="beauty-rvw__agg-stars">
                ★★★★★
              </span>
              <span className="beauty-rvw__agg-count">8,412 verified reviews</span>
            </div>
          </div>
          <p className="beauty-rvw__agg-right">
            “The rare indie brand whose product actually delivers on the packaging.”
          </p>
        </div>
        <div className="beauty-rvw__grid">
          <figure className="beauty-rvw__card">
            <div aria-label="5 out of 5 stars" className="beauty-rvw__card-stars">
              ★★★★★
            </div>
            <blockquote className="beauty-rvw__quote">
              “The Radiance Serum is the first product in my entire life that visibly evened my skin
              tone. I’m on bottle four. The pump is a small joy every morning.”
            </blockquote>
            <figcaption className="beauty-rvw__by">
              <p className="beauty-rvw__name">Jordan M.</p>
              <p className="beauty-rvw__meta">Verified buyer · Radiance Serum, used 6 months</p>
            </figcaption>
          </figure>
          <figure className="beauty-rvw__card">
            <div aria-label="5 out of 5 stars" className="beauty-rvw__card-stars">
              ★★★★★
            </div>
            <blockquote className="beauty-rvw__quote">
              “Sensitive, reactive, postpartum skin — Cushion Cream is the only moisturizer I’ve
              been able to use daily without a single flare in five months.”
            </blockquote>
            <figcaption className="beauty-rvw__by">
              <p className="beauty-rvw__name">Emily V.</p>
              <p className="beauty-rvw__meta">Verified buyer · Cushion Cream, used 5 months</p>
            </figcaption>
          </figure>
          <figure className="beauty-rvw__card">
            <div aria-label="5 out of 5 stars" className="beauty-rvw__card-stars">
              ★★★★★
            </div>
            <blockquote className="beauty-rvw__quote">
              “I have a cabinet of $200 cleansing balms and the Marble one out-performs every single
              one. The texture, the rinse-off, the no-residue. Cult product.”
            </blockquote>
            <figcaption className="beauty-rvw__by">
              <p className="beauty-rvw__name">Priya R.</p>
              <p className="beauty-rvw__meta">
                Verified buyer · Marble Cleansing Balm, used 4 months
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------------------------------------- PRESS */}
      <section className="beauty-press">
        <div className="beauty-press__inner">
          <p className="beauty-press__label">As seen in</p>
          <div className="beauty-press__row">
            <span className="beauty-press__mark">Allure</span>
            <span className="beauty-press__mark">Vogue</span>
            <span className="beauty-press__mark">Harper’s Bazaar</span>
            <span className="beauty-press__mark">Byrdie</span>
            <span className="beauty-press__mark">WWD</span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- FAQ */}
      <section className="beauty-faq">
        <div className="beauty-faq__inner">
          <div className="beauty-faq__head">
            <p className="beauty-faq__eyebrow">Frequently asked</p>
            <h2 className="beauty-faq__heading">Good questions, honest answers.</h2>
          </div>
          <div className="beauty-faq__list">
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>What’s your return policy?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                Try Vellum risk-free for 60 days. If your skin doesn’t love it, we’ll refund the
                full purchase — even if the bottle is empty. Just email hello@vellumbeauty.co and
                we’ll handle the rest. No return shipping required.
              </div>
            </details>
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>How long does shipping take?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                Domestic US orders ship same-day if placed by 2pm PT. Standard shipping (3–5
                business days) is free over $50. Expedited 2-day and next-day options at checkout.
                We carbon-offset every package.
              </div>
            </details>
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>What ingredients do you exclude?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                We exclude every ingredient on the EU restricted list — about 1,800 in total. That
                includes parabens, sulfates, phthalates, synthetic fragrance,
                formaldehyde-releasers, and silicones. You can read the full exclusion list on every
                product page.
              </div>
            </details>
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>Is Vellum safe for sensitive skin?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                Every Vellum formula is fragrance-free, pH-balanced, and tested on a 60-person
                sensitive-skin panel before release. We also include a 10-day consumer in-use trial.
                Of course, every skin is different — if you’re unsure, our Skin Quiz recommends the
                right starting routine for you.
              </div>
            </details>
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>Is Vellum cruelty-free?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                Yes. Vellum is Leaping Bunny certified — we do not test on animals, our suppliers do
                not test on animals, and we do not sell in markets that require animal testing. The
                certification is renewed annually.
              </div>
            </details>
            <details className="beauty-faq__item">
              <summary className="beauty-faq__summary">
                <span>Are products vegan?</span>
                <ChevronIcon />
              </summary>
              <div className="beauty-faq__answer">
                Most products are vegan. The two exceptions are our Restorative Honey Mask (which
                contains organic Manuka honey) and our Hydrating Lip Treatment (which contains
                beeswax). Both are clearly labeled and we’re happy to recommend vegan alternatives.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- BLOG */}
      <section aria-label="From the Blog" className="bps-section">
        <div className="bps-inner">
          <header className="bps-head">
            <p className="bps-eyebrow">Blog</p>
            <h2 className="bps-h2">From the Blog</h2>
            <p className="bps-lede">
              Science-backed skin tips, ingredient deep-dives, and clean beauty guides from the
              Vellum team.
            </p>
          </header>
          <div className="bps-grid" role="list">
            {[
              {
                href: '/blog/5-step-morning-routine-glowing-skin',
                img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
                alt: 'Clean skincare products arranged on a marble countertop for a morning routine',
                cat: 'Skin Tips',
                date: 'May 14, 2025',
                title: 'The 5-Step Morning Routine for Glowing Skin',
                excerpt:
                  "You don't need a 12-step shelf to get glowing skin. Our lead esthetician breaks down the five products that actually move the needle — in order.",
              },
              {
                href: '/blog/why-clean-beauty-worth-the-switch',
                img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
                alt: 'Woman examining a clean beauty serum bottle with natural light background',
                cat: 'Clean Beauty',
                date: 'April 9, 2025',
                title: 'Why Clean Beauty Is Worth the Switch',
                excerpt:
                  '"Clean beauty" isn\'t just marketing. We explain which EU-banned ingredients are still legal in US products — and why they matter for your skin barrier.',
              },
              {
                href: '/blog/ingredient-glossary-whats-in-your-serum',
                img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80',
                alt: 'Close-up of serum droplets on skin with botanical ingredients in the background',
                cat: 'Ingredients',
                date: 'March 5, 2025',
                title: "Our Ingredient Glossary: What's Actually in Your Serum?",
                excerpt:
                  "Niacinamide, ceramides, peptides, hyaluronic acid — we decode the 20 most common active ingredients so you know exactly what you're putting on your face.",
              },
            ].map((post) => (
              <article className="bps-card" key={post.href} role="listitem">
                <a aria-hidden="true" className="bps-card__img-wrap" href={post.href} tabIndex={-1}>
                  <img
                    alt={post.alt}
                    className="bps-card__img"
                    decoding="async"
                    loading="lazy"
                    src={post.img}
                  />
                </a>
                <div className="bps-card__body">
                  <div className="bps-card__meta">
                    <span className="bps-card__cat">{post.cat}</span>
                    <time className="bps-card__date" dateTime={post.date}>
                      {post.date}
                    </time>
                  </div>
                  <h3 className="bps-card__title">
                    <a href={post.href}>{post.title}</a>
                  </h3>
                  <p className="bps-card__excerpt">{post.excerpt}</p>
                  <a
                    aria-label={`Read more: ${post.title}`}
                    className="bps-card__link"
                    href={post.href}
                  >
                    Read More<span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="bps-footer">
            <a className="bps-all-link" href="/blog">
              View All Posts<span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- JOIN */}
      <section className="beauty-join">
        <div aria-hidden="true" className="beauty-join__blob" />
        <div className="beauty-join__inner">
          <p className="beauty-join__eyebrow">The Vellum Circle</p>
          <h2 className="beauty-join__heading">
            Join us for early access and <em>$10 off</em> your first order.
          </h2>
          <p className="beauty-join__lede">
            Get the new-product previews, the unfiltered formulation notes from our lab, and the
            once-a-quarter sample box. No spam — we send four emails a month, maximum.
          </p>
          <form className="beauty-join__form">
            <label className="sr-only" htmlFor="beauty-join-email">
              Email address
            </label>
            <input
              className="beauty-join__input"
              id="beauty-join-email"
              placeholder="Your email address"
              required
              type="email"
            />
            <button className="beauty-join__submit" type="submit">
              Join &amp; save
            </button>
          </form>
          <div className="beauty-join__chips">
            <span>Free US shipping over $50</span>
            <span>60-day risk-free returns</span>
            <span>Two free samples with every order</span>
          </div>
        </div>
      </section>
    </>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      className="beauty-faq__chevron"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
