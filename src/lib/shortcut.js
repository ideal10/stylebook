/* Keyboard shortcuts written as text: "Alt+G", "Ctrl+Shift+P", "F2". */

/** True when the keys pressed are the ones of the shortcut, and no others. */
export function isShortcut(event, shortcut) {
  const parts = shortcut.toLowerCase().split('+').map((part) => part.trim());
  const key = parts.pop();
  if (parts.includes('ctrl') !== (event.ctrlKey || event.metaKey) || parts.includes('alt') !== event.altKey || parts.includes('shift') !== event.shiftKey) {
    return false;
  }
  /* On a Mac, Alt and a letter write another character: there the place of the key tells. */
  const pressed = event.key.toLowerCase();
  return pressed === key || (!/^[a-z0-9]$/.test(pressed) && /^[a-z]$/.test(key) && event.code === `Key${key.toUpperCase()}`);
}
