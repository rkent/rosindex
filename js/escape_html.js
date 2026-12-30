// Text from packages and from GitHub can contain anything, so escape it before adding it to html.
function escapeHtml(value) {
  const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  return String(value ?? '').replace(/[&<>"']/g, (c) => entities[c]);
}

// Tooltip for Tabulator columns. Tabulator does not escape the value when using "tooltip:true".
function escapedTooltip(e, cell) {
  return escapeHtml(cell.getValue());
}
