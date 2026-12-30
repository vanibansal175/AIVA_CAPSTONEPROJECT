/**
 * Centralized API helper for AIVA frontend.
 * - Always sends HTTP-only session cookies (`credentials: 'include'`)
 * - Safely parses JSON without throwing `Unexpected end of JSON input`
 * - Throws user-friendly Error messages for non-2xx responses and network failures
 */
export async function apiRequest(url, options = {}) {
  const { body, headers = {}, ...rest } = options;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  let res;
  try {
    res = await fetch(url, {
      credentials: 'include',
      headers: {
        ...(!isFormData && body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: isFormData || body === undefined || typeof body === 'string'
        ? body
        : JSON.stringify(body),
      ...rest,
    });
  } catch {
    throw new Error('Unable to connect to the server. Please check your connection and try again.');
  }

  const text = await res.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }
  }

  if (!res.ok) {
    if (data && typeof data.message === 'string' && data.message.trim()) {
      const err = new Error(data.message);
      err.status = res.status;
      throw err;
    }

    if (res.status >= 500) {
      const err = new Error('Server error. Please make sure the backend is running and try again.');
      err.status = res.status;
      throw err;
    }

    const err = new Error(`Request failed (${res.status}). Please try again.`);
    err.status = res.status;
    throw err;
  }

  return data;
}
