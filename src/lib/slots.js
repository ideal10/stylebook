/**
 * The name the page gave to the slot of a key. A template written in the page
 * (Financiero) reaches Vue in lower case, so `cell-statusName` can also come
 * as `cell-status-name` or `cell-statusname`.
 */
export function slotName(slots, prefix, key) {
  const exact = prefix + key;
  if (slots[exact]) {
    return exact;
  }
  const kebab = prefix + String(key).replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();
  const lower = exact.toLowerCase();
  return slots[kebab] ? kebab : slots[lower] ? lower : exact;
}
