import { ArrowRight } from "lucide-react";
import { openmarketPromo } from "@/data/openmarket-promo";

/**
 * Standalone Openmarket promotion. Its look is intentionally separate from the
 * site's terminal aesthetic: hot coral/ember palette, diagonal zipper stripe,
 * ticket-edge cut. All content comes from the editable placeholders in
 * src/data/openmarket-promo.ts — nothing here invents Openmarket claims or URLs.
 */
export const OpenmarketPromo = () => {
  const { logoOrImageUrl, headline, description, callToActionText, destinationUrl } = openmarketPromo;

  const href = destinationUrl.trim();
  if (!href) return null;

  return (
    <section aria-label="Openmarket promotion" className="relative overflow-hidden">
      {/* Zipper tear strip — decorative, runs along the top edge */}
      <div className="om-zipper" aria-hidden />

      <div className="om-canvas">
        <div className="om-inner">
          {/* Brand block */}
          <div className="om-brand">
            {logoOrImageUrl ? (
              <img src={logoOrImageUrl} alt="Openmarket logo" className="om-logo" />
            ) : (
              <div className="om-logo-placeholder">
                <span>OPENMARKET</span>
                <small>logo placeholder</small>
              </div>
            )}
            <span className="om-badge">Sponsored</span>
          </div>

          {/* Copy block */}
          <div className="om-copy">
            <h2 className="om-headline">{headline}</h2>
            <p className="om-description">{description}</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="om-cta"
            >
              {callToActionText}
              <ArrowRight className="om-cta-arrow" aria-hidden />
            </a>
          </div>

          {/* Angled accent — pure decoration, sits behind content on wide screens */}
          <div className="om-accent" aria-hidden />
        </div>
      </div>
    </section>
  );
};
