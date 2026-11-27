// DealBeacon: the app shell. Wires the search box, the category / store /
// discount filters and the sort control to the deal list, and routes between
// the list (#/) and one deal's page (#/deal/<id>). Static data only.

import { DEALS, CATEGORIES, STORES, CHECKED_LABEL, CHECKED_AT } from "./deals.js";
import { applyFilters, sortDeals, totals } from "./filters.js";
import { dealCard, dealDetail, emptyState } from "./views.js";

const app = document.getElementById("app");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("min-discount");
const sortEl = document.getElementById("sort");

function fillOptions(select, values, allLabel) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
  void allLabel;
}

fillOptions(categoryEl, CATEGORIES);
fillOptions(storeEl, STORES);

// A filtered view can be linked to: /?q=sony, /?category=TVs&sort=saving, ...
const params = new URLSearchParams(window.location.search);
if (params.get("q")) searchEl.value = params.get("q");
if (params.get("category") && CATEGORIES.includes(params.get("category"))) categoryEl.value = params.get("category");
if (params.get("store") && STORES.includes(params.get("store"))) storeEl.value = params.get("store");
if (params.get("min")) discountEl.value = params.get("min");
if (params.get("sort")) sortEl.value = params.get("sort");

const stats = totals(DEALS);
document.getElementById("stat-deals").textContent = String(stats.count);
document.getElementById("stat-saving").textContent = "$" + stats.saving.toLocaleString("en-US");
document.getElementById("stat-lows").textContent = String(stats.newLows);
document.getElementById("checked-line").textContent =
  `All ${stats.count} prices checked ${CHECKED_LABEL} from the sources named on each deal.`;

function readState() {
  return {
    query: searchEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: discountEl.value,
    sort: sortEl.value,
  };
}

function renderList() {
  const state = readState();
  const found = sortDeals(applyFilters(DEALS, state), state.sort);
  countEl.textContent =
    found.length === DEALS.length
      ? `Showing all ${found.length} deals`
      : `Showing ${found.length} of ${DEALS.length} deals`;
  app.innerHTML = found.length ? `<div class="grid">${found.map(dealCard).join("")}</div>` : emptyState();
}

function render() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      countEl.textContent = `${deal.store} · ${deal.category}`;
      app.innerHTML = dealDetail(deal, DEALS);
      window.scrollTo(0, 0);
      return;
    }
  }
  renderList();
}

for (const el of [searchEl, categoryEl, storeEl, discountEl, sortEl]) {
  el.addEventListener("input", () => {
    if (window.location.hash && window.location.hash !== "#/") window.location.hash = "#/";
    renderList();
  });
}

document.getElementById("clear-filters").addEventListener("click", () => {
  searchEl.value = "";
  categoryEl.value = "all";
  storeEl.value = "all";
  discountEl.value = "";
  sortEl.value = "discount";
  window.location.hash = "#/";
  renderList();
});

window.addEventListener("hashchange", render);
render();
