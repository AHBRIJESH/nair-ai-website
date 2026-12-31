export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function submit(url, body) {
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    });
  } catch {
    throw new ApiError('We could not reach the server. Please check your connection and try again.', 0);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new ApiError(data.error || 'Something went wrong. Please try again.', response.status);
  return data;
}

/** An id that nobody else can guess. */
export function newId(prefix) {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return prefix + Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Messages of one conversation are sent one after another, so they arrive in the order they were written. */
let chatQueue = Promise.resolve();
export function chatRequest(id, body) {
  const request = chatQueue.then(() => submit(`/api/chat/${id}`, body));
  chatQueue = request.catch(() => {});
  return request;
}
