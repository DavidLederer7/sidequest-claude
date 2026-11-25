// Some desktop previews proxy fetch through postMessage and cannot clone an
// AbortSignal. Bound the whole operation (including JSON) without sending one.
// A timeout never retries a POST: the service may have applied it already.
export async function fetchPreferences(endpoint, patch, runtime = globalThis) {
  let timer;
  try {
    return await Promise.race([
      (async () => {
        const response = await runtime.fetch(endpoint, {
          method: patch ? 'POST' : 'GET',
          ...(patch ? {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch),
          } : {}),
        });
        if (!response.ok) throw Error('Settings service unavailable');
        const data = await response.json();
        if (!data?.preferences) throw Error('Invalid settings response');
        return data.preferences;
      })(),
      new Promise((_, reject) => {
        timer = runtime.setTimeout(() => reject(Error('Settings request timed out')), 5000);
      }),
    ]);
  } finally {
    runtime.clearTimeout(timer);
  }
}
