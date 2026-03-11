/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-tiles variant.
 * Base block: cards
 * Source: https://www.anz.com.au/personal
 * Selector: .container--foureight
 *
 * Source DOM structure:
 * - .container--foureight > .grid > .clearfix
 *   - .container__items.container__main: h2 "Calculators and tools" heading
 *   - .container__items.container__aside:
 *     - .inpagenav > .cp-inpage-nav > .inpage-nav--tile-type
 *       - ul.inpage-nav__links > li.inpage-nav__link (×6 tiles)
 *         - a (link wrapping entire tile)
 *           - span.inpage-nav__svg-icon (inline SVG icon)
 *           - div.inpage-nav__link-content > div.inpage-nav__link-text (label)
 *
 * Target: Cards block - 1 column (no images variant since icons are inline SVGs)
 * Row 1: block name
 * Row 2+: one row per tile with linked text
 * Heading placed before block as default content.
 */
export default function parse(element, { document }) {
  // Extract heading from main column
  const heading = element.querySelector('.container__items.container__main h2, .container__items.container__main h3');

  // Get all tile items
  const tiles = Array.from(element.querySelectorAll('li.inpage-nav__link'));

  // Skip empty containers (page has duplicate .container--foureight)
  if (tiles.length === 0) {
    element.remove();
    return;
  }

  const cells = [];

  tiles.forEach((tile) => {
    const link = tile.querySelector('a');
    const textEl = tile.querySelector('.inpage-nav__link-text');
    const text = textEl ? textEl.textContent.trim() : '';

    if (link && text) {
      // Create a link element for the card
      const cardLink = document.createElement('a');
      cardLink.href = link.href;
      cardLink.textContent = text;

      // Wrap in a paragraph for proper formatting
      const p = document.createElement('p');
      p.append(cardLink);

      cells.push([p]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-tiles', cells });

  // Insert heading before block as default content
  if (heading) {
    element.before(heading);
  }
  element.replaceWith(block);
}
