// Rendering: one deal card for the list, and one full page for a single deal.
// All markup is built from the deal data; nothing is fetched or loaded.

import { money, percentOff, savingText, checkedText } from "./format.js";
import { discountOf } from "./filters.js";

const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG PRICE",
  routine: "ROUTINE SALE",
};

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}" title="${escapeHtml(deal.verdictWhy)}">${VERDICT_LABEL[deal.verdict] || "DEAL"}</span>`;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function dealCard(deal) {
  return `
  <article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="category">${escapeHtml(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h2 class="card-title"><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h2>
    <div class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${percentOff(deal)}</span>
    </div>
    <p class="saving">${savingText(deal)} &middot; ${discountOf(deal)}% off</p>
    <p class="why">${escapeHtml(deal.verdictWhy)}</p>
    <div class="card-meta">
      <span>Checked ${checkedText(deal.checked)}</span>
      <span class="source">${escapeHtml(deal.source)}</span>
    </div>
    <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article>`;
}

export function dealDetail(deal, allDeals) {
  const same = allDeals.filter((d) => d.id !== deal.id && d.category === deal.category).slice(0, 3);
  const sameList = same.length
    ? `<section class="similar"><h2>More ${escapeHtml(deal.category)} deals</h2><div class="grid">${same.map(dealCard).join("")}</div></section>`
    : "";
  return `
  <article class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="category">${escapeHtml(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h1>${escapeHtml(deal.title)}</h1>
    <div class="price-row big">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${percentOff(deal)}</span>
    </div>
    <p class="saving big">${savingText(deal)} &middot; ${discountOf(deal)}% off the usual price</p>
    <h2>Is it really a deal?</h2>
    <p class="why big">${escapeHtml(deal.verdictWhy)}</p>
    ${deal.alsoAt ? `<p class="also">${escapeHtml(deal.alsoAt)}</p>` : ""}
    <h2>Price check</h2>
    <dl class="check">
      <div><dt>Checked</dt><dd>${checkedText(deal.checked)}</dd></div>
      <div><dt>Source</dt><dd>${escapeHtml(deal.source)}</dd></div>
      <div><dt>Store</dt><dd>${escapeHtml(deal.store)}</dd></div>
    </dl>
    <p class="check-note">Prices move during Black Friday: confirm the price at checkout before you buy.</p>
    <a class="store-link big" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article>
  ${sameList}`;
}

export function emptyState() {
  return `<div class="empty"><h2>No deals match</h2><p>Try a different search word, or clear a filter.</p></div>`;
}
