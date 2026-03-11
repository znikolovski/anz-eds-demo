/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroBannerParser from './parsers/hero-banner.js';
import columnsQuicklinksParser from './parsers/columns-quicklinks.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import columnsPromoParser from './parsers/columns-promo.js';
import cardsTilesParser from './parsers/cards-tiles.js';
import columnsApppromoParser from './parsers/columns-apppromo.js';
import accordionDisclaimerParser from './parsers/accordion-disclaimer.js';

// TRANSFORMER IMPORTS
import anzCleanupTransformer from './transformers/anz-cleanup.js';
import anzSectionsTransformer from './transformers/anz-sections.js';

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'ANZ personal banking homepage with hero banner, banking links, money matters content, calculators and tools, ANZ Plus app promotion, help section, and footer',
  urls: [
    'https://www.anz.com.au/personal',
  ],
  blocks: [
    {
      name: 'hero-banner',
      instances: ['.hero--container'],
    },
    {
      name: 'columns-quicklinks',
      instances: ['.container--four-columns'],
    },
    {
      name: 'columns-feature',
      instances: ['.container--three-columns:not(.container--matchheight)'],
    },
    {
      name: 'columns-promo',
      instances: ['.container--eightfour'],
    },
    {
      name: 'cards-tiles',
      instances: ['.container--foureight'],
    },
    {
      name: 'columns-apppromo',
      instances: ['.container--matchheight.container--three-columns'],
    },
    {
      name: 'accordion-disclaimer',
      instances: ['.accordion--open'],
    },
  ],
  sections: [
    {
      id: 'section-1-alert-banner',
      name: 'Alert Banner',
      selector: '.butter-bar',
      style: 'grey',
      blocks: [],
      defaultContent: ['.butter-bar__content p'],
    },
    {
      id: 'section-2-hero',
      name: 'Hero Carousel',
      selector: '.hero--container',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: [],
    },
    {
      id: 'section-3-banking-with-anz',
      name: 'Banking with ANZ',
      selector: '.container--four-columns',
      style: null,
      blocks: ['columns-quicklinks'],
      defaultContent: [],
    },
    {
      id: 'section-4-federal-court-notice',
      name: 'Federal Court Notice',
      selector: '.container--one-column .box--pale-blue',
      style: 'light-blue',
      blocks: [],
      defaultContent: ['.box--pale-blue .text.parbase p'],
    },
    {
      id: 'section-5-your-money-matters',
      name: 'Your Money Matters',
      selector: '.container--three-columns:not(.container--matchheight)',
      style: null,
      blocks: ['columns-feature'],
      defaultContent: [],
    },
    {
      id: 'section-6-cost-of-living',
      name: 'Cost of Living Support',
      selector: ['.container--eightfour.container--two-columns', '.container--eightfour:first-of-type'],
      style: null,
      blocks: ['columns-promo'],
      defaultContent: [],
    },
    {
      id: 'section-7-calculators',
      name: 'Calculators and Tools',
      selector: '.container--foureight',
      style: null,
      blocks: ['cards-tiles'],
      defaultContent: [],
    },
    {
      id: 'section-8-anz-plus',
      name: 'ANZ Plus',
      selector: '.container--matchheight.container--three-columns',
      style: null,
      blocks: ['columns-apppromo'],
      defaultContent: [],
    },
    {
      id: 'section-9-need-help',
      name: 'Need Help',
      selector: ['.container--eightfour:nth-of-type(2)', '.container--eightfour:last-of-type'],
      style: null,
      blocks: ['columns-promo'],
      defaultContent: [],
    },
    {
      id: 'section-10-important-info',
      name: 'Important Information',
      selector: '.accordion--open',
      style: null,
      blocks: ['accordion-disclaimer'],
      defaultContent: [],
    },
    {
      id: 'section-11-metadata',
      name: 'Page Metadata',
      selector: 'head',
      style: null,
      blocks: [],
      defaultContent: [],
    },
  ],
};

// PARSER REGISTRY
const parsers = {
  'hero-banner': heroBannerParser,
  'columns-quicklinks': columnsQuicklinksParser,
  'columns-feature': columnsFeatureParser,
  'columns-promo': columnsPromoParser,
  'cards-tiles': cardsTilesParser,
  'columns-apppromo': columnsApppromoParser,
  'accordion-disclaimer': accordionDisclaimerParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  anzCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [anzSectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, html, params } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. Execute afterTransform transformers (final cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
