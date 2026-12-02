'use strict';

if (typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function') {
  const dialog = document.createElement('dialog');
  dialog.className = 'screenshot-dialog';
  dialog.setAttribute('aria-labelledby', 'screenshot-dialog-title');
  dialog.innerHTML = `
    <div class="screenshot-toolbar">
      <h2 id="screenshot-dialog-title">Project screenshot</h2>
      <button type="button" data-close autofocus>Close</button>
    </div>
    <figure>
      <img alt="">
      <figcaption aria-live="polite"></figcaption>
    </figure>
    <div class="screenshot-toolbar" data-navigation>
      <button type="button" data-previous>Previous</button>
      <span data-position aria-live="polite"></span>
      <button type="button" data-next>Next</button>
    </div>`;
  document.body.append(dialog);

  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const navigation = dialog.querySelector('[data-navigation]');
  const position = dialog.querySelector('[data-position]');
  const close = dialog.querySelector('[data-close]');
  let screenshots = [];
  let current = 0;
  let opener;

  function show(index) {
    current = (index + screenshots.length) % screenshots.length;
    const link = screenshots[current];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    caption.textContent = link.dataset.caption || image.alt;
    position.textContent = `${current + 1} / ${screenshots.length}`;
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-screenshot]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const project = link.closest('article');
    if (!project) return;

    event.preventDefault();
    opener = link;
    screenshots = [...project.querySelectorAll('a[data-screenshot]')];
    const heading = project.querySelector('h3')?.cloneNode(true);
    heading?.querySelectorAll('[aria-hidden="true"], .sr-only').forEach(node => node.remove());
    title.textContent = heading?.textContent.trim() || 'Project screenshot';
    navigation.hidden = screenshots.length < 2;
    show(screenshots.indexOf(link));
    dialog.showModal();
    close.focus();
  });

  close.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-previous]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', event => {
    if (screenshots.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus();
  });
}
