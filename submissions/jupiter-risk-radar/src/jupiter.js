const DEFAULT_PRICE_BASE = "https://lite-api.jup.ag/price/v3";
const DEFAULT_TOKEN_BASE = "https://lite-api.jup.ag/tokens/v2";

export async function fetchPrices(ids, { apiKey = process.env.JUP_API_KEY, fetchImpl = fetch } = {}) {
  if (!ids.length) return {};
  const url = new URL(DEFAULT_PRICE_BASE);
  url.searchParams.set("ids", ids.join(","));
  const headers = apiKey ? { "x-api-key": apiKey } : {};
  const response = await fetchImpl(url, { headers });
  if (!response.ok) {
    throw new Error(`Price API failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export async function searchToken(query, { apiKey = process.env.JUP_API_KEY, fetchImpl = fetch } = {}) {
  const url = new URL(`${DEFAULT_TOKEN_BASE}/search`);
  url.searchParams.set("query", query);
  const headers = apiKey ? { "x-api-key": apiKey } : {};
  const response = await fetchImpl(url, { headers });
  if (!response.ok) {
    throw new Error(`Tokens API failed: ${response.status} ${response.statusText}`);
  }
  const payload = await response.json();
  return Array.isArray(payload) ? payload : payload.tokens ?? [];
}

export async function resolveWatchlist(symbols, options = {}) {
  const resolved = [];
  for (const symbol of symbols) {
    const results = await searchToken(symbol, options);
    const best = results.find((item) => item.symbol?.toLowerCase() === symbol.toLowerCase()) ?? results[0];
    if (best?.id || best?.mint) {
      resolved.push({
        query: symbol,
        mint: best.id ?? best.mint,
        symbol: best.symbol ?? symbol,
        name: best.name ?? symbol,
        organicScore: best.organicScore ?? best.organic_score ?? null,
        audit: best.audit ?? {}
      });
    }
  }
  return resolved;
}
