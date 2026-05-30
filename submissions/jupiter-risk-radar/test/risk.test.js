import assert from "node:assert/strict";
import test from "node:test";
import { rankTokens, scoreToken } from "../src/risk.js";

test("scores low risk for liquid, calm, high-organic tokens", () => {
  const result = scoreToken({ priceChange24h: 1, liquidity: 50_000_000, organicScore: 90 });
  assert.equal(result.label, "low");
  assert.ok(result.score < 20);
});

test("scores high risk for illiquid, volatile, suspicious tokens", () => {
  const result = scoreToken({ priceChange24h: -45, liquidity: 20_000, organicScore: 10, audit: { isSus: true } });
  assert.equal(result.label, "high");
  assert.ok(result.score >= 70);
});

test("ranks highest risk first", () => {
  const ranked = rankTokens([
    { symbol: "SAFE", priceChange24h: 0.5, liquidity: 20_000_000, organicScore: 90 },
    { symbol: "WILD", priceChange24h: 80, liquidity: 10_000, organicScore: 5 }
  ]);
  assert.equal(ranked[0].symbol, "WILD");
});
