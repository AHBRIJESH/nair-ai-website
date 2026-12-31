/* Choosing and uploading files. */
import { api } from './api';
import { toast } from './ui';

/** Makes a picture smaller in the browser before it is uploaded. SVG files are sent as they are. */
async function shrink(file, max) {
  if (/svg/.test(file.type)) return file;
  const picture = await createImageBitmap(file),
    scale = Math.min(1, max / picture.width),
    canvas = document.createElement('canvas');
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
  const small = await new Promise((done) => canvas.toBlob(done, 'image/webp', 0.86));
  return small && small.size < file.size ? small : file;
}

export function chooseFile(accept, ok) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = accept;
  input.onchange = () => input.files[0] && ok(input.files[0]);
  input.click();
}

async function sendFile(blob, name, ok) {
  const form = new FormData();
  form.append('file', blob, name);
  toast('Uploading');
  try {
    const saved = await api('/api/admin/uploads', {
      method: 'POST',
      body: form,
    });
    ok(saved.url, name, saved.kb);
  } catch (error) {
    toast(error.message, 'bad');
  }
}

export function pickImg(cb, max = 1400) {
  chooseFile('image/*', async (file) => {
    let small;
    try {
      small = await shrink(file, max);
    } catch (error) {
      return toast('That file is not an image', 'bad');
    }
    sendFile(small, file.name, cb);
  });
}

export function pickFile(cb, mb = 10) {
  chooseFile('.pdf,.doc,.docx,.png,.jpg', (file) =>
    file.size > mb * 1048576
      ? toast('Please choose a file under ' + mb + ' MB', 'bad')
      : sendFile(file, file.name, cb),
  );
}
