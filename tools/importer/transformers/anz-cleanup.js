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
    // Remove overlay found in captured DOM (line 2529)
    WebImporter.DOMUtils.remove(element, ['.overlay']);

    // Remove empty spacer/separator divs found in captured DOM
    element.querySelectorAll('.end').forEach((el) => el.remove());
    element.querySelectorAll('.match-height--separator').forEach((el) => el.remove());
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome
    // Found in captured DOM: header (line 42), footer#footer_skip (line 2207+)
    WebImporter.DOMUtils.remove(element, [
      'header',
      'footer',
      'noscript',
      'iframe',
      'link',
      'script',
      'style',
    ]);
  }
}
