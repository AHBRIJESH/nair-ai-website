export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Sends a request to the server. `json` is sent as the body. */
export async function api(url, { json, ...options } = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      ...(json ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(json) } : {}),
    });
  } catch {
    throw new ApiError('The server cannot be reached. Please check your connection.', 0);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new ApiError(data.error || 'Something went wrong. Please try again.', response.status);
  return data;
}
