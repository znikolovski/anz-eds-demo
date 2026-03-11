/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: ANZ cleanup.
 * Removes non-authorable content from ANZ pages.
 * Selectors from captured DOM of https://www.anz.com.au/personal
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove overlay found in captured DOM
    WebImporter.DOMUtils.remove(element, ['.overlay']);

    // Remove navigation elements that leak into main content
    WebImporter.DOMUtils.remove(element, [
      '.navigation',
      '.primary__nav',
      '.secondary__nav',
      '.site-search__input',
      '.log_skip',
      '.main_skip',
      '.back-to-top',
      '.extra',
    ]);

    // Remove "End of mobile menu" button
    element.querySelectorAll('button.access-mobile-close').forEach((btn) => btn.remove());

    // Remove "End of mobile menu" text and utility links from paragraphs
    element.querySelectorAll('p').forEach((p) => {
      const text = p.textContent.trim();
      if (text.startsWith('End of mobile menu')
        || text.includes('Find ANZ')) {
        p.remove();
      }
      // Remove truly empty paragraphs (no images, no content)
      if (text === '' && !p.querySelector('img, picture, video, svg')) {
        p.remove();
      }
    });

    // Remove decorative separator images between sections (img with empty alt inside .text.parbase)
    element.querySelectorAll('.text.parbase').forEach((div) => {
      const img = div.querySelector('img');
      if (!img) return;
      const alt = (img.getAttribute('alt') || '').trim();
      const pText = div.textContent.replace(/[\s\u00a0]+/g, '').trim();
      if (alt === '' && pText === '') {
        div.remove();
      }
    });

    // Remove back-to-top link container
    WebImporter.DOMUtils.remove(element, ['.backtotop__link']);

    // Remove empty spacer/separator divs
    element.querySelectorAll('.end').forEach((el) => el.remove());
    element.querySelectorAll('.match-height--separator').forEach((el) => el.remove());

    // Remove decorative separator images
    element.querySelectorAll('img').forEach((img) => {
      const src = img.getAttribute('src') || '';
      if (src.includes('no-padding-horizontal-line') || src.includes('/Line.png')) {
        const parent = img.closest('p') || img.parentElement;
        if (parent) parent.remove();
      }
    });
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome
    WebImporter.DOMUtils.remove(element, [
      'header',
      'footer',
      'noscript',
      'iframe',
      'link',
      'script',
      'style',
    ]);

    // Remove any remaining empty anchor tags
    element.querySelectorAll('a[href="#"]').forEach((a) => {
      if (!a.textContent.trim()) {
        const parent = a.closest('p');
        if (parent) parent.remove();
        else a.remove();
      }
    });

    // Remove "Top" / back-to-top link at bottom
    element.querySelectorAll('a[href="#skiptocontent"]').forEach((a) => {
      const parent = a.closest('p');
      if (parent) parent.remove();
      else a.remove();
    });
  }
}
