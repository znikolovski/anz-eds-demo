/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-apppromo variant.
 * Base block: columns
 * Source: https://www.anz.com.au/personal
 * Selector: .container--matchheight.container--three-columns
 *
 * Source DOM structure:
 * - .container--matchheight.container--three-columns > .grid > .clearfix
 *   - .container__items.container__main > .aem__component
 *     - .container__item (1st): pill "ANZ Plus app" + h2 heading
 *     - .container__item (2nd): h3 + description + bullet list + link
 *     - .container__item (3rd): phone device image
 *
 * Target: Columns block with 3 columns
 * Row 1: block name
 * Row 2: pill+heading | text+links | image
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.container__item.container__main__element'));

  const cells = [];
  const row = [];

  items.forEach((item) => {
    const wrapper = document.createElement('div');

    // Check for image content
    const img = item.querySelector('img');
    // Check for text content
    const textParbase = item.querySelector('.text.parbase');

    if (img && !textParbase) {
      // Image-only column
      wrapper.append(img);
    } else if (textParbase) {
      // Text content column - extract all children
      Array.from(textParbase.children).forEach((child) => {
        // Skip empty paragraphs
        if (child.tagName === 'P' && child.textContent.trim() === '') return;
        wrapper.append(child);
      });
    }

    if (wrapper.childNodes.length > 0) {
      row.push(wrapper);
    }
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-apppromo', cells });
  element.replaceWith(block);
}
