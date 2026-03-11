/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-disclaimer variant.
 * Base block: accordion
 * Source: https://www.anz.com.au/personal
 * Selector: .accordion--open
 *
 * Source DOM structure:
 * - .accordion.accordion--open
 *   - .accordion__trigger > button.accordion__button > h2.accordion__heading
 *     - span.accordion__span "Important information"
 *   - .accordion__content
 *     - div (general disclaimer text paragraphs)
 *     - div#disclaimer (named disclaimer items with back-to-origin links)
 *       - div[id] (each named disclaimer)
 *         - p (disclaimer text)
 *         - a.back-to-origin (return link)
 *
 * Target: Accordion block - 2 columns
 * Row 1: block name
 * Row 2: title cell | content cell
 * First row: "Important information" | general disclaimer text
 * Subsequent rows: disclaimer names as titles | disclaimer text
 */
export default function parse(element, { document }) {
  // Get the accordion heading
  const headingEl = element.querySelector('.accordion__heading, .accordion__span');
  const headingText = headingEl ? headingEl.textContent.trim() : 'Important information';

  // Get the accordion content area
  const contentArea = element.querySelector('.accordion__content');
  if (!contentArea) {
    const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-disclaimer', cells: [] });
    element.replaceWith(block);
    return;
  }

  const cells = [];

  // Main disclaimer text (first direct div child, before #disclaimer)
  const mainContent = contentArea.querySelector(':scope > div:not(#disclaimer)');
  if (mainContent) {
    const titleCell = document.createElement('div');
    const title = document.createElement('p');
    title.textContent = headingText;
    titleCell.append(title);

    const bodyCell = document.createElement('div');
    Array.from(mainContent.children).forEach((child) => {
      if (child.tagName === 'P' && child.textContent.trim() === '') return;
      bodyCell.append(child);
    });

    if (bodyCell.childNodes.length > 0) {
      cells.push([titleCell, bodyCell]);
    }
  }

  // Named disclaimer items from #disclaimer section
  const disclaimerSection = contentArea.querySelector('#disclaimer');
  if (disclaimerSection) {
    const disclaimerItems = Array.from(disclaimerSection.querySelectorAll(':scope > div[id]'));
    disclaimerItems.forEach((item) => {
      const id = item.id || '';
      // Use the ID to create a readable title
      const titleParts = id.split('_').filter((p) => p && p !== 'content' && p !== 'anzcomau' && p !== 'en' && p !== 'reusable');
      const titleText = titleParts.join(' / ') || 'Disclaimer';

      const titleCell = document.createElement('div');
      const titleP = document.createElement('p');
      titleP.textContent = titleText;
      titleCell.append(titleP);

      const bodyCell = document.createElement('div');
      const paragraphs = item.querySelectorAll('p');
      paragraphs.forEach((p) => {
        if (p.textContent.trim()) bodyCell.append(p);
      });

      // Remove back-to-origin links from content
      bodyCell.querySelectorAll('a.back-to-origin').forEach((a) => a.remove());

      if (bodyCell.childNodes.length > 0) {
        cells.push([titleCell, bodyCell]);
      }
    });
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-disclaimer', cells });
  element.replaceWith(block);
}
