/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: ANZ sections.
 * Adds section breaks and section-metadata blocks based on template sections.
 * Runs in beforeTransform (before parsers destroy original DOM selectors).
 * Selectors from captured DOM of https://www.anz.com.au/personal
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    const { document } = payload;
    const sections = payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    // Process sections in reverse order to avoid DOM position shifts
    const reversedSections = [...sections].reverse();

    reversedSections.forEach((section, reverseIndex) => {
      const originalIndex = sections.length - 1 - reverseIndex;

      // Skip metadata section (handled by import script)
      if (section.selector === 'head') return;

      // Find the section element using selector(s)
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      let sectionEl = null;

      // Support occurrence index for duplicate selectors (e.g., 2nd .container--eightfour)
      if (typeof section.occurrence === 'number') {
        for (const sel of selectors) {
          try {
            const matches = element.querySelectorAll(sel);
            if (matches.length > section.occurrence) {
              sectionEl = matches[section.occurrence];
            }
          } catch (e) {
            // Invalid selector, skip
          }
          if (sectionEl) break;
        }
      } else {
        for (const sel of selectors) {
          try {
            sectionEl = element.querySelector(sel);
          } catch (e) {
            // Invalid selector, skip
          }
          if (sectionEl) break;
        }
      }

      if (!sectionEl) return;

      // Add section-metadata block if section has a style
      if (section.style) {
        const sectionMeta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(sectionMeta);
      }

      // Add section break (hr) before section, but not for the first section
      if (originalIndex > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    });
  }
}
