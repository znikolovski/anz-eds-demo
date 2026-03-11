var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-banner.js
  function parse(element, { document }) {
    const bgImg = element.querySelector(".hero-frame img, .focuspoint img");
    const infoArea = element.querySelector(".hero__default.hero__info, .hero__info");
    const textParbase = infoArea ? infoArea.querySelector(".text.parbase") : null;
    const heading = textParbase ? textParbase.querySelector("h1, h2") : element.querySelector("h1, h2");
    const descParagraphs = textParbase ? Array.from(textParbase.querySelectorAll(":scope > p")).filter(
      (p) => !p.querySelector("a.btn") && !p.querySelector(".pill--text--grey, .pill--text--dark")
    ) : [];
    const cta = textParbase ? textParbase.querySelector("a.btn") : element.querySelector("a.btn");
    const cells = [];
    if (bgImg) {
      cells.push([bgImg]);
    }
    const contentWrapper = document.createElement("div");
    if (heading) contentWrapper.append(heading);
    descParagraphs.forEach((p) => contentWrapper.append(p));
    if (cta) {
      const ctaP = document.createElement("p");
      ctaP.append(cta);
      contentWrapper.append(ctaP);
    }
    if (contentWrapper.childNodes.length > 0) {
      cells.push([contentWrapper]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-quicklinks.js
  function parse2(element, { document }) {
    const items = Array.from(element.querySelectorAll(".container__item.container__main__element"));
    const headingItem = items[0];
    const heading = headingItem ? headingItem.querySelector("h2, h3") : null;
    const linkColumns = items.slice(1);
    const cells = [];
    const row = [];
    linkColumns.forEach((col) => {
      const wrapper = document.createElement("div");
      const links = col.querySelectorAll(".text.parbase p");
      links.forEach((p) => wrapper.append(p));
      row.push(wrapper);
    });
    if (row.length > 0) {
      cells.push(row);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-quicklinks", cells });
    if (heading) {
      element.before(heading);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse3(element, { document }) {
    const items = Array.from(element.querySelectorAll(".container__item.container__main__element"));
    const headingItem = items[0];
    const heading = headingItem ? headingItem.querySelector("h2, h3") : null;
    const textItem = items[1];
    const textWrapper = document.createElement("div");
    if (textItem) {
      const textParbase = textItem.querySelector(".text.parbase");
      if (textParbase) {
        Array.from(textParbase.children).forEach((child) => {
          if (child.tagName === "P" && child.textContent.trim() === "") return;
          textWrapper.append(child);
        });
      }
    }
    const imageItem = items[2];
    const img = imageItem ? imageItem.querySelector("img") : null;
    const imageWrapper = document.createElement("div");
    if (img) imageWrapper.append(img);
    const cells = [];
    const row = [textWrapper];
    if (img) row.push(imageWrapper);
    cells.push(row);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    if (heading) {
      element.before(heading);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-promo.js
  function parse4(element, { document }) {
    const mainCol = element.querySelector(".container__items.container__main");
    const img = mainCol ? mainCol.querySelector("img") : null;
    const asideCol = element.querySelector(".container__items.container__aside");
    const textParbase = asideCol ? asideCol.querySelector(".text.parbase") : null;
    const imageWrapper = document.createElement("div");
    if (img) imageWrapper.append(img);
    const contentWrapper = document.createElement("div");
    if (textParbase) {
      Array.from(textParbase.children).forEach((child) => {
        if (child.tagName === "P" && child.textContent.trim() === "") return;
        contentWrapper.append(child);
      });
    }
    const cells = [];
    cells.push([imageWrapper, contentWrapper]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-tiles.js
  function parse5(element, { document }) {
    const heading = element.querySelector(".container__items.container__main h2, .container__items.container__main h3");
    const tiles = Array.from(element.querySelectorAll("li.inpage-nav__link"));
    if (tiles.length === 0) {
      element.remove();
      return;
    }
    const cells = [];
    tiles.forEach((tile) => {
      const link = tile.querySelector("a");
      const textEl = tile.querySelector(".inpage-nav__link-text");
      const text = textEl ? textEl.textContent.trim() : "";
      if (link && text) {
        const cardLink = document.createElement("a");
        cardLink.href = link.href;
        cardLink.textContent = text;
        const p = document.createElement("p");
        p.append(cardLink);
        cells.push([p]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-tiles", cells });
    if (heading) {
      element.before(heading);
    }
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-apppromo.js
  function parse6(element, { document }) {
    const items = Array.from(element.querySelectorAll(".container__item.container__main__element"));
    const cells = [];
    const row = [];
    items.forEach((item) => {
      const wrapper = document.createElement("div");
      const img = item.querySelector("img");
      const textParbase = item.querySelector(".text.parbase");
      if (img && !textParbase) {
        wrapper.append(img);
      } else if (textParbase) {
        Array.from(textParbase.children).forEach((child) => {
          if (child.tagName === "P" && child.textContent.trim() === "") return;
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
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-apppromo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-disclaimer.js
  function parse7(element, { document }) {
    const headingEl = element.querySelector(".accordion__heading, .accordion__span");
    const headingText = headingEl ? headingEl.textContent.trim() : "Important information";
    const contentArea = element.querySelector(".accordion__content");
    if (!contentArea) {
      const block2 = WebImporter.Blocks.createBlock(document, { name: "accordion-disclaimer", cells: [] });
      element.replaceWith(block2);
      return;
    }
    const cells = [];
    const mainContent = contentArea.querySelector(":scope > div:not(#disclaimer)");
    if (mainContent) {
      const titleCell = document.createElement("div");
      const title = document.createElement("p");
      title.textContent = headingText;
      titleCell.append(title);
      const bodyCell = document.createElement("div");
      Array.from(mainContent.children).forEach((child) => {
        if (child.tagName === "P" && child.textContent.trim() === "") return;
        bodyCell.append(child);
      });
      if (bodyCell.childNodes.length > 0) {
        cells.push([titleCell, bodyCell]);
      }
    }
    const disclaimerSection = contentArea.querySelector("#disclaimer");
    if (disclaimerSection) {
      const disclaimerItems = Array.from(disclaimerSection.querySelectorAll(":scope > div[id]"));
      disclaimerItems.forEach((item) => {
        const id = item.id || "";
        const titleParts = id.split("_").filter((p) => p && p !== "content" && p !== "anzcomau" && p !== "en" && p !== "reusable");
        const titleText = titleParts.join(" / ") || "Disclaimer";
        const titleCell = document.createElement("div");
        const titleP = document.createElement("p");
        titleP.textContent = titleText;
        titleCell.append(titleP);
        const bodyCell = document.createElement("div");
        const paragraphs = item.querySelectorAll("p");
        paragraphs.forEach((p) => {
          if (p.textContent.trim()) bodyCell.append(p);
        });
        bodyCell.querySelectorAll("a.back-to-origin").forEach((a) => a.remove());
        if (bodyCell.childNodes.length > 0) {
          cells.push([titleCell, bodyCell]);
        }
      });
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-disclaimer", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/anz-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [".overlay"]);
      WebImporter.DOMUtils.remove(element, [
        ".navigation",
        ".primary__nav",
        ".secondary__nav",
        ".site-search__input",
        ".log_skip",
        ".main_skip",
        ".back-to-top",
        ".extra"
      ]);
      element.querySelectorAll("button.access-mobile-close").forEach((btn) => btn.remove());
      element.querySelectorAll("p").forEach((p) => {
        const text = p.textContent.trim();
        if (text.startsWith("End of mobile menu") || text.includes("Find ANZ")) {
          p.remove();
        }
        if (text === "" && !p.querySelector("img, picture, video, svg")) {
          p.remove();
        }
      });
      element.querySelectorAll(".text.parbase").forEach((div) => {
        const img = div.querySelector("img");
        if (!img) return;
        const alt = (img.getAttribute("alt") || "").trim();
        const pText = div.textContent.replace(/[\s\u00a0]+/g, "").trim();
        if (alt === "" && pText === "") {
          div.remove();
        }
      });
      WebImporter.DOMUtils.remove(element, [".backtotop__link"]);
      element.querySelectorAll(".end").forEach((el) => el.remove());
      element.querySelectorAll(".match-height--separator").forEach((el) => el.remove());
      element.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src") || "";
        if (src.includes("no-padding-horizontal-line") || src.includes("/Line.png")) {
          const parent = img.closest("p") || img.parentElement;
          if (parent) parent.remove();
        }
      });
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        "footer",
        "noscript",
        "iframe",
        "link",
        "script",
        "style"
      ]);
      element.querySelectorAll('a[href="#"]').forEach((a) => {
        if (!a.textContent.trim()) {
          const parent = a.closest("p");
          if (parent) parent.remove();
          else a.remove();
        }
      });
      element.querySelectorAll('a[href="#skiptocontent"]').forEach((a) => {
        const parent = a.closest("p");
        if (parent) parent.remove();
        else a.remove();
      });
    }
  }

  // tools/importer/transformers/anz-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.beforeTransform) {
      const { document } = payload;
      const sections = payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const reversedSections = [...sections].reverse();
      reversedSections.forEach((section, reverseIndex) => {
        const originalIndex = sections.length - 1 - reverseIndex;
        if (section.selector === "head") return;
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        if (typeof section.occurrence === "number") {
          for (const sel of selectors) {
            try {
              const matches = element.querySelectorAll(sel);
              if (matches.length > section.occurrence) {
                sectionEl = matches[section.occurrence];
              }
            } catch (e) {
            }
            if (sectionEl) break;
          }
        } else {
          for (const sel of selectors) {
            try {
              sectionEl = element.querySelector(sel);
            } catch (e) {
            }
            if (sectionEl) break;
          }
        }
        if (!sectionEl) return;
        if (section.style) {
          const sectionMeta = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMeta);
        }
        if (originalIndex > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      });
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "ANZ personal banking homepage with hero banner, banking links, money matters content, calculators and tools, ANZ Plus app promotion, help section, and footer",
    urls: [
      "https://www.anz.com.au/personal"
    ],
    blocks: [
      {
        name: "hero-banner",
        instances: [".hero--container"]
      },
      {
        name: "columns-quicklinks",
        instances: [".container--four-columns"]
      },
      {
        name: "columns-feature",
        instances: [".container--three-columns:not(.container--matchheight)"]
      },
      {
        name: "columns-promo",
        instances: [".container--eightfour"]
      },
      {
        name: "cards-tiles",
        instances: [".container--foureight"]
      },
      {
        name: "columns-apppromo",
        instances: [".container--matchheight.container--three-columns"]
      },
      {
        name: "accordion-disclaimer",
        instances: [".accordion--open"]
      }
    ],
    sections: [
      {
        id: "section-1-alert-banner",
        name: "Alert Banner",
        selector: ".butter-bar",
        style: "grey",
        blocks: [],
        defaultContent: [".butter-bar__content p"]
      },
      {
        id: "section-2-hero",
        name: "Hero Carousel",
        selector: ".hero--container",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-3-banking-with-anz",
        name: "Banking with ANZ",
        selector: ".container--four-columns",
        style: null,
        blocks: ["columns-quicklinks"],
        defaultContent: []
      },
      {
        id: "section-4-federal-court-notice",
        name: "Federal Court Notice",
        selector: ".container--one-column .box--pale-blue",
        style: "light-blue",
        blocks: [],
        defaultContent: [".box--pale-blue .text.parbase p"]
      },
      {
        id: "section-5-your-money-matters",
        name: "Your Money Matters",
        selector: ".container--three-columns:not(.container--matchheight)",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "section-6-cost-of-living",
        name: "Cost of Living Support",
        selector: [".container--eightfour.container--two-columns", ".container--eightfour:first-of-type"],
        style: null,
        blocks: ["columns-promo"],
        defaultContent: []
      },
      {
        id: "section-7-calculators",
        name: "Calculators and Tools",
        selector: ".container--foureight",
        style: null,
        blocks: ["cards-tiles"],
        defaultContent: []
      },
      {
        id: "section-8-anz-plus",
        name: "ANZ Plus",
        selector: ".container--matchheight.container--three-columns",
        style: null,
        blocks: ["columns-apppromo"],
        defaultContent: []
      },
      {
        id: "section-9-need-help",
        name: "Need Help",
        selector: ".container--eightfour",
        occurrence: 1,
        style: null,
        blocks: ["columns-promo"],
        defaultContent: []
      },
      {
        id: "section-10-important-info",
        name: "Important Information",
        selector: ".accordion--open",
        style: null,
        blocks: ["accordion-disclaimer"],
        defaultContent: []
      },
      {
        id: "section-11-metadata",
        name: "Page Metadata",
        selector: "head",
        style: null,
        blocks: [],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-banner": parse,
    "columns-quicklinks": parse2,
    "columns-feature": parse3,
    "columns-promo": parse4,
    "cards-tiles": parse5,
    "columns-apppromo": parse6,
    "accordion-disclaimer": parse7
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
