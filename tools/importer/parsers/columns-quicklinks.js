/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-quicklinks variant.
 * Base block: columns
 * Source: https://www.anz.com.au/personal
 * Selector: .container--four-columns
 *
 * Source DOM structure:
 * - .container--four-columns > .grid > .clearfix > .container__items.container__main
 *   - .container__item (1st): h2 "Banking with ANZ" heading
 *   - .container__item (2nd): link list column 1 (Bank accounts, Credit cards, etc.)
 *   - .container__item (3rd): link list column 2 (Business, Superannuation, etc.)
 *   - .container__item (4th): link list column 3 (Security hub, Ways to bank, etc.)
 *
 * Target: Columns block with 3 columns (link groups)
 * Row 1: block name
 * Row 2: col1 links | col2 links | col3 links
 * Heading "Banking with ANZ" placed before block as default content.
 */
export default function parse(element, { document }) {
  // Get all column items
  const items = Array.from(element.querySelectorAll('.container__item.container__main__element'));

  // First item contains the heading - extract and place before block
  const headingItem = items[0];
  const heading = headingItem ? headingItem.querySelector('h2, h3') : null;

  // Remaining items are the link columns
  const linkColumns = items.slice(1);

  // Build cells - one row with 3 columns
  const cells = [];
  const row = [];

  linkColumns.forEach((col) => {
    const wrapper = document.createElement('div');
    const links = col.querySelectorAll('.text.parbase p');
    links.forEach((p) => wrapper.append(p));
    row.push(wrapper);
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-quicklinks', cells });

  // Insert heading before the block as default content
  if (heading) {
    element.before(heading);
  }
  element.replaceWith(block);
}
