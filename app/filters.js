// Search, filter and sort logic for the deal finder. Pure functions over the
// deal list: no network, no storage, nothing outside this file and deals.js.

export function discountOf(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function verdictRank(deal) {
  return { "new-low": 0, strong: 1, routine: 2 }[deal.verdict] ?? 3;
}

// state: { query, category, store, minDiscount, sort }
export function applyFilters(deals, state) {
  const q = (state.query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (q) {
      const hay = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.category && state.category !== "all" && deal.category !== state.category) return false;
    if (state.store && state.store !== "all" && deal.store !== state.store) return false;
    if (state.minDiscount && discountOf(deal) < Number(state.minDiscount)) return false;
    return true;
  });
}

export function sortDeals(deals, key) {
  const list = [...deals];
  switch (key) {
    case "discount":
      return list.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
    case "saving":
      return list.sort((a, b) => savingOf(b) - savingOf(a));
    case "price-low":
      return list.sort((a, b) => a.price - b.price);
    case "price-high":
      return list.sort((a, b) => b.price - a.price);
    case "verdict":
      return list.sort((a, b) => verdictRank(a) - verdictRank(b) || discountOf(b) - discountOf(a));
    default:
      return list;
  }
}

export function totals(deals) {
  const saving = deals.reduce((sum, d) => sum + savingOf(d), 0);
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  return { count: deals.length, saving: Math.round(saving), newLows };
}
