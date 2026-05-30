#!/usr/bin/env node
import { fetchPrices, resolveWatchlist } from "./jupiter.js";
import { rankTokens } from "./risk.js";
import { pathToFileURL } from "node:url";

const DEFAULT_WATCHLIST = ["SOL", "JUP", "USDC", "BONK", "WIF"];

function parseArgs(argv) {
  const args = new Map();
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index].startsWith("--")) {
      args.set(argv[index].slice(2), argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[++index] : true);
    }
  }
  return args;
}

function renderTable(rows) {
  const header = ["risk", "label", "symbol", "price", "24h", "liquidity", "mint"];
  const lines = [header.join("\t")];
  for (const row of rows) {
    lines.push([
      row.risk.score,
      row.risk.label,
      row.symbol,
      row.usdPrice?.toFixed?.(6) ?? "n/a",
      `${row.priceChange24h ?? "n/a"}%`,
      Math.round(row.liquidity ?? 0),
      row.mint
    ].join("\t"));
  }
  return lines.join("\n");
}

export async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  const watchlist = String(args.get("watchlist") || DEFAULT_WATCHLIST.join(","))
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const resolved = await resolveWatchlist(watchlist);
  const prices = await fetchPrices(resolved.map((item) => item.mint));
  const merged = resolved.map((item) => ({ ...item, ...(prices[item.mint] ?? {}) }));
  const ranked = rankTokens(merged);

  if (args.get("json")) {
    console.log(JSON.stringify({ generatedAt: new Date().toISOString(), watchlist, ranked }, null, 2));
  } else {
    console.log(renderTable(ranked));
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
