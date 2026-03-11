export default function decorate(block) {
  const firstRow = block.querySelector(':scope > div:first-child');
  const img = firstRow?.querySelector('picture, img');
  if (!img) {
    block.classList.add('no-image');
  }
}
