export function scoreToken({ priceChange24h = 0, liquidity = 0, organicScore = null, audit = {} }) {
  const changeRisk = Math.min(Math.abs(Number(priceChange24h) || 0) * 2, 40);
  const liquidityRisk = liquidity >= 10_000_000 ? 0 : liquidity >= 1_000_000 ? 10 : liquidity >= 100_000 ? 25 : 40;
  const organicRisk = organicScore == null ? 10 : organicScore >= 75 ? 0 : organicScore >= 50 ? 8 : organicScore >= 25 ? 18 : 30;
  const auditRisk = audit.isSus ? 25 : 0;
  const score = Math.min(Math.round(changeRisk + liquidityRisk + organicRisk + auditRisk), 100);
  const label = score >= 70 ? "high" : score >= 40 ? "medium" : "low";
  return { score, label, components: { changeRisk, liquidityRisk, organicRisk, auditRisk } };
}

export function rankTokens(tokens) {
  return tokens
    .map((token) => ({ ...token, risk: scoreToken(token) }))
    .sort((a, b) => b.risk.score - a.risk.score);
}
