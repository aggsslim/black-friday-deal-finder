// Formatting helpers: money, percentages and the check time, one job each.

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function percentOff(deal) {
  if (!deal.was || deal.was <= 0) return "0%";
  return Math.round((1 - deal.price / deal.was) * 100) + "%";
}

export function savingText(deal) {
  return "Save " + money(+(deal.was - deal.price).toFixed(2));
}

// "2026-11-27T07:25:00Z" -> "27 Nov 2026, 07:25 UTC"
export function checkedText(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`;
}
