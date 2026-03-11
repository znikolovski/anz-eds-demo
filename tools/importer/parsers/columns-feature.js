/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-feature variant.
 * Base block: columns
 * Source: https://www.anz.com.au/personal
 * Selector: .container--three-columns:not(.container--matchheight)
 *
 * Source DOM structure:
 * - .container--three-columns > .grid > .clearfix > .container__items.container__main
 *   - .container__item (1st): h2 "Your money matters" heading
 *   - .container__item (2nd): intro paragraph + link list
 *   - .container__item (3rd): image (phone device image)
 *
 * Target: Columns block with 2 columns
 * Row 1: block name
 * Row 2: text+links column | image column
 * Heading placed before block as default content.
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.container__item.container__main__element'));

  // First item: heading - extract as default content
  const headingItem = items[0];
  const heading = headingItem ? headingItem.querySelector('h2, h3') : null;

  // Second item: text + links
  const textItem = items[1];
  const textWrapper = document.createElement('div');
  if (textItem) {
    const textParbase = textItem.querySelector('.text.parbase');
    if (textParbase) {
      Array.from(textParbase.children).forEach((child) => {
        // Skip empty paragraphs
        if (child.tagName === 'P' && child.textContent.trim() === '') return;
        textWrapper.append(child);
      });
    }
  }

  // Third item: image
  const imageItem = items[2];
  const img = imageItem ? imageItem.querySelector('img') : null;
  const imageWrapper = document.createElement('div');
  if (img) imageWrapper.append(img);

  // Build cells - one row with 2 columns (text | image)
  const cells = [];
  const row = [textWrapper];
  if (img) row.push(imageWrapper);
  cells.push(row);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });

  // Insert heading before block as default content
  if (heading) {
    element.before(heading);
  }
  element.replaceWith(block);
}
