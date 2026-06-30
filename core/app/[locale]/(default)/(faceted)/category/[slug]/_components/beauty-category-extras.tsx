// Supporting sections shown below the (dynamic) product grid on category pages,
// mirroring the live reference collection page
// (https://beauty.workspacecms.ai/collections/...). These are the same reusable
// editorial blocks the live site renders around its grid: trust badges, social
// proof, FAQ, and the newsletter / benefits bar. The product grid itself stays
// fully dynamic (Catalyst faceted search) — only these static blocks are added.
//
// Styling + design tokens are reused from the homepage stylesheet, so the
// sections stay pixel-consistent with the rest of the Vellum storefront.
import '../../../../_components/beauty-home/beauty-home.css';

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

export function BeautyCategoryExtras() {
  return (
    <>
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
            <label className="sr-only" htmlFor="beauty-cat-join-email">
              Email address
            </label>
            <input
              className="beauty-join__input"
              id="beauty-cat-join-email"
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
