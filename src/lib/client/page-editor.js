/**
 * Runs inside the page preview of the admin panel. It tells the panel which words, pictures and links
 * exist on the page, and shows unpublished changes. Visitors never load this file.
 *
 * Changes are kept by their original value:
 *   t:<words>    new words        i:<address>  new picture
 *   l:<address>  new link         h:<number>   hidden section (the value is its CSS path)
 *   add          sections added below an existing one
 */
const EVERY_PAGE = '*';
const TEXT_NODE = 3;
const IGNORED = 'script,style,noscript,textarea,.editor-only,.fix,.scrim';

const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );

export function startPageEditor() {
  const path = location.pathname.replace(/(.)\/$/, '$1');
  const originals = new WeakMap();
  let changes = { page: {}, global: {} };
  let sections = [];
  let timer = 0;

  const isIgnored = (element) => element.closest(IGNORED);
  const scopeOf = (element) => (element.closest('main') ? path : EVERY_PAGE);
  const changesFor = (element) => (element.closest('main') ? changes.page : changes.global);

  /* ---------- showing changes ---------- */
  function show(node, current, prefix, apply) {
    const known = originals.get(node);
    const original = known && known.shown === current ? known.original : current;
    const key = prefix + original.trim();
    const map = changesFor(node.nodeType === TEXT_NODE ? node.parentElement : node);
    const next = map[key] != null ? original.replace(original.trim(), () => map[key]) : original;
    if (next !== current) apply(next);
    originals.set(node, { original, shown: next });
  }

  function showText(node) {
    const parent = node.parentElement;
    if (!parent || isIgnored(parent) || !/[\p{L}\d]/u.test(node.nodeValue)) return;
    show(node, node.nodeValue, 't:', (value) => (node.nodeValue = value));
  }

  function textNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function sectionContainer() {
    const main = document.querySelector('main');
    if (!main) return null;
    const children = visibleChildren(main);
    return children.length === 1 && children[0].tagName !== 'SECTION' ? children[0] : main;
  }

  const visibleChildren = (element) =>
    [...element.children].filter((child) => !child.classList.contains('editor-only'));

  function findSections() {
    const container = sectionContainer();
    if (!container) return [];
    const split = (element) => {
      const children = visibleChildren(element);
      const isGroup =
        element.tagName !== 'SECTION' &&
        element.querySelector(':scope > section') &&
        children.every((child) => child.tagName === 'SECTION' || child.children.length);
      return isGroup ? children : [element];
    };
    return visibleChildren(container)
      .flatMap(split)
      .filter((element) => element.textContent.trim() || element.querySelector('img'));
  }

  function cssPath(element) {
    const parts = [];
    for (let node = element; node && node.tagName !== 'MAIN'; node = node.parentElement) {
      const position = visibleChildren(node.parentElement).indexOf(node) + 1;
      parts.unshift(`${node.tagName.toLowerCase()}:nth-child(${position})`);
    }
    return ['main', ...parts].join(' > ');
  }

  /** The place of a section among the direct children of the page, used to add a section below it. */
  function positionOf(element) {
    const container = sectionContainer();
    return visibleChildren(container).findIndex((child) => child.contains(element));
  }

  function showAddedSections() {
    const added = changes.page.add || [];
    document.querySelectorAll('[data-added]').forEach((element) => {
      if (!added.some((item) => item.id === element.dataset.added)) element.remove();
    });
    const container = sectionContainer();
    if (!container) return;
    const places = visibleChildren(container);
    for (const item of added) {
      let element = document.querySelector(`[data-added="${CSS.escape(item.id)}"]`);
      if (!element) {
        element = document.createElement('section');
        element.className = 'sec editor-only';
        element.dataset.added = item.id;
        places[Math.min(Number(item.after) || 0, places.length - 1)]?.after(element);
      }
      const html = `<div class="w two" style="align-items:center"><div><h2 class="h2">${escapeHtml(item.h)}</h2>
        <p class="lead" style="margin-top:16px;white-space:pre-line">${escapeHtml(item.p)}</p>
        ${item.bt ? `<div class="row" style="margin-top:24px"><a class="btn red">${escapeHtml(item.bt)}</a></div>` : ''}</div>
        ${item.img ? `<img src="${escapeHtml(item.img)}" alt="" style="width:100%;border-radius:26px">` : ''}</div>`;
      if (element.lastHtml !== html) {
        element.innerHTML = html;
        element.lastHtml = html;
      }
    }
  }

  function refresh() {
    timer = 0;
    textNodes(document.body).forEach(showText);
    document.querySelectorAll('img').forEach((picture) => {
      if (!isIgnored(picture))
        show(picture, picture.getAttribute('src') || '', 'i:', (value) => picture.setAttribute('src', value));
    });
    document.querySelectorAll('a[href]').forEach((anchor) => {
      if (!isIgnored(anchor))
        show(anchor, anchor.getAttribute('href') || '', 'l:', (value) => anchor.setAttribute('href', value));
    });
    findSections().forEach((section, index) => {
      section.style.opacity = changes.page['h:' + index] ? '.28' : '';
    });
    showAddedSections();
    if (editor.ready && editor.onchange) editor.onchange();
    editor.ready = true;
  }

  const refreshSoon = () => {
    if (!timer) timer = setTimeout(refresh, 60);
  };

  /* ---------- reading the page ---------- */
  function originalTitle(section) {
    const heading = section.querySelector('h1,h2,h3') || section;
    return textNodes(heading)
      .map((node) => originals.get(node)?.original ?? node.nodeValue)
      .join('')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 40);
  }

  function itemsOf(root) {
    const items = [];
    const seen = new Set();
    const add = (item) => {
      if (seen.has(item.k)) return;
      seen.add(item.k);
      items.push(item);
    };
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const known = originals.get(node);
      if (!known) continue;
      if (node.nodeType === TEXT_NODE) {
        const parent = node.parentElement;
        const words = known.original.trim();
        if (isIgnored(parent) || parent.closest('svg') || words.length < 2 || !/\p{L}/u.test(words)) continue;
        const kind = parent.closest('h1,h2,h3')
          ? 'Heading'
          : parent.closest('a,button')
            ? 'Button or link'
            : 'Text';
        add({ y: 't', k: 't:' + words, v: words, n: kind });
        const anchor = parent.closest('a');
        const address = anchor && originals.get(anchor)?.original;
        if (address && !address.startsWith('#'))
          add({ y: 'link', k: 'l:' + address, v: address, n: words.slice(0, 30) });
      } else if (node.tagName === 'IMG' && known.original) {
        add({ y: 'img', k: 'i:' + known.original, v: known.original });
      }
    }
    return items;
  }

  function scan() {
    const found = findSections();
    const list = found.map((section, index) => ({
      t: originalTitle(section) || 'Section ' + (index + 1),
      s: path,
      n: positionOf(section),
      h: 'h:' + index,
      path: cssPath(section),
      i: itemsOf(section),
    }));
    sections = found;
    const main = document.querySelector('main');
    const shared = [
      ['Header on every page', main && main.previousElementSibling],
      ['Footer on every page', document.querySelector('footer')],
    ];
    for (const [title, element] of shared) {
      if (!element) continue;
      list.push({ t: title, s: EVERY_PAGE, i: itemsOf(element) });
      sections.push(element);
    }
    return list;
  }

  function mark(key) {
    document.querySelectorAll('.editor-mark').forEach((element) => element.classList.remove('editor-mark'));
    if (!key.startsWith('t:')) return;
    const node = textNodes(document.body).find(
      (item) => 't:' + (originals.get(item)?.original || '').trim() === key,
    );
    if (!node) return;
    const element = node.parentElement;
    element.classList.add('editor-mark');
    const box = element.getBoundingClientRect();
    if (box.top < 80 || box.bottom > innerHeight - 40)
      element.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  /* ---------- choosing something with a click ---------- */
  function textUnder(event) {
    const range = document.caretRangeFromPoint?.(event.clientX, event.clientY);
    const node = range && range.startContainer;
    if (node && node.nodeType === TEXT_NODE && event.target.contains(node)) return node;
    return textNodes(event.target)[0];
  }

  function onClick(event) {
    if (event.target.closest('a')) event.preventDefault();
    const picture = event.target.closest('img');
    if (picture && originals.has(picture)) {
      editor.onpick?.(scopeOf(picture), 'i:' + originals.get(picture).original);
      return;
    }
    const node = textUnder(event);
    const known = node && originals.get(node);
    if (!known || !editor.onpick) return;
    const key = 't:' + known.original.trim();
    mark(key);
    editor.onpick(scopeOf(node.parentElement), key);
  }

  const editor = {
    ready: false,
    onchange: null,
    onpick: null,
    /** Shows published content together with the changes that are not published yet. */
    load({ live, draft }) {
      const both = (key) => ({ ...(live[key] || {}), ...(draft[key] || {}) });
      changes = { page: both(path), global: both(EVERY_PAGE) };
      refresh();
    },
    scan,
    mark,
    goto: (index) => sections[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  };

  const style = document.createElement('style');
  style.textContent = `.editor-mark{outline:3px solid #2563EB!important;outline-offset:4px;border-radius:6px}
    body *{cursor:pointer!important}
    main :is(h1,h2,h3,p,b,span,a,img):hover,footer a:hover{outline:2px dashed #2563EB;outline-offset:3px}`;
  document.head.append(style);
  document.addEventListener('click', onClick, true);
  const observer = new MutationObserver(refreshSoon);
  refresh();
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  window.pageEditor = editor;

  return () => {
    observer.disconnect();
    clearTimeout(timer);
    document.removeEventListener('click', onClick, true);
    style.remove();
    delete window.pageEditor;
  };
}
