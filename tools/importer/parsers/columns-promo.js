/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-promo variant.
 * Base block: columns
 * Source: https://www.anz.com.au/personal
 * Selector: .container--eightfour
 *
 * Source DOM structure (8:4 layout):
 * - .container--eightfour > .grid > .clearfix
 *   - .container__items.container__main (left/image column):
 *     - .textimage.parbase > .image-text > .clearfix > .text > p > img
 *   - .container__items.container__aside (right/content column):
 *     - .text.parbase:
 *       - p > span.pill--text--dark (pill label)
 *       - h2.beta (heading)
 *       - p (description)
 *       - p > a.text--html-blue-link (links)
 *       - p > a.btn (CTA button)
 *
 * Target: Columns block with 2 columns (image | content)
 * Row 1: block name
 * Row 2: image cell | content cell (pill + heading + description + links + CTA)
 */
export default function parse(element, { document }) {
  // Left column: image
  const mainCol = element.querySelector('.container__items.container__main');
  const img = mainCol ? mainCol.querySelector('img') : null;

  // Right column: content
  const asideCol = element.querySelector('.container__items.container__aside');
  const textParbase = asideCol ? asideCol.querySelector('.text.parbase') : null;

  // Build image cell
  const imageWrapper = document.createElement('div');
  if (img) imageWrapper.append(img);

  // Build content cell
  const contentWrapper = document.createElement('div');
  if (textParbase) {
    Array.from(textParbase.children).forEach((child) => {
      // Skip empty paragraphs
      if (child.tagName === 'P' && child.textContent.trim() === '') return;
      contentWrapper.append(child);
    });
  }

  const cells = [];
  cells.push([imageWrapper, contentWrapper]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-promo', cells });
  element.replaceWith(block);
}
