# VAS World Design — Framer Template Guidelines Checklist

Use this checklist to audit and update the site so it meets Framer-style marketplace guidelines.

- [ ] Expectations: Review listing copy and support policy; confirm listing is accurate.

Originality
- [ ] Confirm all pages and flows are original (no copied templates or client work).
- [ ] Remove/replace any lightly modified third-party templates.

Design
- [ ] Ensure consistent styles (colors, spacing, typography) across pages.
- [ ] Replace any low-res or placeholder images with high-quality assets.
- [ ] Add custom `404.html` page.

Layout & Responsive
- [ ] Verify each page has a clear purpose and distinct layout.
- [ ] Remove fixed-width elements that break on small screens.
- [ ] Use flexible containers, stacks/grids, and auto-height where applicable.

Text & Content
- [ ] Remove lorem ipsum and placeholder text.
- [ ] Proofread for spelling/grammar.
- [ ] Use site titles and meta descriptions in site settings (head tags).

Links & Interactions
- [ ] Confirm all clickable elements work and have hover/active states.
- [ ] Ensure `mailto:` and `tel:` links are present where appropriate.
- [ ] Remove or fix broken links.

CMS (if used)
- [ ] Use CMS only for repeatable content; remove empty entries.
- [ ] Name collections and fields clearly and connect them to pages.

Code & Effects
- [ ] Keep custom code minimal, documented, and necessary.
- [ ] Remove code that replicates built-in features.
- [ ] Limit animations; ensure they are purposeful and performant.

Assets
- [ ] Organize assets into clear folders and human-readable filenames.
- [ ] Optimize/compress images (WebP where appropriate) and remove unused files.
- [ ] Confirm all assets are licensed or owned by us.

Accessibility
- [ ] Add meaningful `alt` text for all images.
- [ ] Ensure sufficient color contrast and readable typography.
- [ ] Provide labels for form inputs and semantic markup (`nav`, `header`, `footer`, etc.).

Performance
- [ ] Run Lighthouse or similar; address major performance issues.
- [ ] Avoid very large, uncompressed images or media assets.

Copyright & Licensing
- [ ] Verify rights for all images, fonts, icons, and third-party code.
- [ ] Remove any trademarked logos or client assets without permission.

Marketplace Listing
- [ ] Create preview images that match the product.
- [ ] Write a clear, benefit-focused description and add tags/categories.

Support & Submission
- [ ] Document the support policy and update `README.md` with usage and theme notes.
- [ ] Prepare the final submission package and checklist for resubmission.

---

Buttons for quick tasks:
- Run a link-check: `npx linkinator ./ -r`
- Quick image optimizer example: `npx imagemin "assets/images/*" --out-dir=assets/images/opt` 

Next step: start the audit pass (check pages, links, alt text, and placeholder content).
