function toSet(csv) {
  return new Set((csv || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean));
}

function jaccard(a, b) {
  const inter = new Set([...a].filter(x => b.has(x))).size;
  const uni = new Set([...a, ...b]).size || 1;
  return inter / uni;
}

function priceProximity(a, b) {
  const diff = Math.abs(a - b);
  const pct = a === 0 ? 0 : diff / a;
  if (pct <= 0.2) return 1;
  if (pct >= 1) return 0;
  return 1 - (pct - 0.2) / 0.8;
}

function isEco(tagsCsv, description = '') {
  const s = (tagsCsv + ' ' + description).toLowerCase();
  const cues = ['eco', 'organic', 'recycled', 'biodegradable', 'plastic-free', 'reusable'];
  return cues.some(c => s.includes(c));
}

function scoreRecommendations(base, candidates) {
  const baseTags = toSet(base.tags);
  return candidates.map(c => {
    const tagScore = jaccard(baseTags, toSet(c.tags));
    const sameCategory = base.category === c.category ? 1 : 0;
    const priceScore = priceProximity(base.price, c.price);
    const score = 0.5 * sameCategory + 0.3 * tagScore + 0.2 * priceScore;
    return { product: c, score };
  }).sort((a, b) => b.score - a.score).map(x => x.product);
}

function attachEco(p) {
  return { ...p, is_eco: isEco(p.tags, p.description) };
}

module.exports = {
  scoreRecommendations,
  attachEco
};