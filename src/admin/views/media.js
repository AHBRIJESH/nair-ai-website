import { moveToBin } from '../bin';
import { find } from '../dom';
import { currentTime, escapeHtml, newId, timeAgo } from '../format';
import { can, need } from '../permissions';
import { actions, views } from '../registry';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import { box, button, closeModal, field, head, modal, modalValues, toast } from '../ui';
import { pickImg } from '../uploads';

const mediaGrid = (a) =>
  `<div class="mg">${app.db.media.map((m) => `<button type="button" data-a="${a}" data-v="${m.id}"><img src="${escapeHtml(m.src)}" alt="" loading="lazy"><span>${escapeHtml(m.n)}</span></button>`).join('')}</div>`;
let onMediaChosen = null;

export function media(cb) {
  onMediaChosen = cb;
  modal(
    'Choose a picture',
    button('Upload from this computer', 'mupl', '', 'pri', 'plus') + mediaGrid('mpick'),
    null,
    '',
    'wide',
  );
}

actions.mpick = (id) => {
  const m = app.db.media.find((x) => x.id === id),
    f = onMediaChosen;
  closeModal();
  f && f(m.src, m.id);
};

const addMedia = (s, n, kb) => {
  const m = {
    id: newId('G'),
    src: s,
    n: n.replace(/\.\w+$/, ''),
    at: currentTime(),
    kb,
  };
  app.db.media.unshift(m);
  log('Uploaded a picture', m.n, 'media');
  save();
  return m;
};

actions.mupl = () =>
  need('media') &&
  pickImg((s, n, kb) => {
    const m = addMedia(s, n, kb),
      f = onMediaChosen;
    if (find('.mod').hidden || !f) {
      render();
      toast('Picture added');
    } else {
      closeModal();
      f(m.src, m.id);
    }
  });

views.media = () =>
  head(
    'Media library',
    'Every picture used on the website, in one place.',
    can('media', 2) ? button('Upload a picture', 'mupl0', '', 'pri', 'plus') : '',
  ) + box('', mediaGrid('mopen'));

actions.mupl0 = () => {
  onMediaChosen = null;
  actions.mupl();
};

actions.mopen = (id) => {
  const m = app.db.media.find((x) => x.id === id);
  modal(
    m.n,
    `<img src="${escapeHtml(m.src)}" alt="" style="width:100%;border-radius:10px"><p>${m.fixed ? 'Part of the original website.' : `Added ${timeAgo(m.at)}, ${m.kb} KB.`}</p>${field('Name', 'n', m.n)}<div class="row">${button('Copy address', 'mcopy', id)}${m.fixed || !can('media', 2) ? '' : button('Delete', 'mdel', id)}</div>`,
    can('media', 2)
      ? () => {
          m.n = modalValues().n;
          save();
          render();
          return true;
        }
      : null,
    can('media', 2) ? 'Save name' : '',
  );
};

actions.mcopy = (id) => {
  navigator.clipboard &&
    navigator.clipboard.writeText(app.db.media.find((x) => x.id === id).src).then(
      () => toast('Address copied'),
      () => toast('Copying was blocked', 'bad'),
    );
};

actions.mdel = (id) => {
  const i = app.db.media.findIndex((x) => x.id === id);
  closeModal();
  moveToBin('media', i, app.db.media[i].n);
  render();
};
