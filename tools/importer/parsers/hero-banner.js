/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner variant.
 * Base block: hero
 * Source: https://www.anz.com.au/personal
 * Selector: .hero--container
 *
 * Target: Hero block - 1 column, 3 rows
 * Row 1: block name
 * Row 2: background image (single cell)
 * Row 3: heading + description + CTA (single cell, multiple elements)
 */
export default function parse(element, { document }) {
  // Extract background image from the first hero slide
  const bgImg = element.querySelector('.hero-frame img, .focuspoint img');

  // Extract content from hero info area
  const infoArea = element.querySelector('.hero__default.hero__info, .hero__info');
  const textParbase = infoArea ? infoArea.querySelector('.text.parbase') : null;

  // Extract heading (h1 or h2)
  const heading = textParbase
    ? textParbase.querySelector('h1, h2')
    : element.querySelector('h1, h2');

  // Extract description paragraphs (non-CTA, non-pill paragraphs)
  const descParagraphs = textParbase
    ? Array.from(textParbase.querySelectorAll(':scope > p')).filter(
        (p) => !p.querySelector('a.btn') && !p.querySelector('.pill--text--grey, .pill--text--dark'),
      )
    : [];

  // Extract CTA button
  const cta = textParbase
    ? textParbase.querySelector('a.btn')
    : element.querySelector('a.btn');

  const cells = [];

  // Row 1: background image (optional, single cell)
  if (bgImg) {
    cells.push([bgImg]);
  }

  // Row 2: content (single cell with heading + description + CTA wrapped in a div)
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  descParagraphs.forEach((p) => contentWrapper.append(p));
  if (cta) {
    const ctaP = document.createElement('p');
    ctaP.append(cta);
    contentWrapper.append(ctaP);
  }
  if (contentWrapper.childNodes.length > 0) {
    cells.push([contentWrapper]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
