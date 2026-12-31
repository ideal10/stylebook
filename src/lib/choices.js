import { focusedNear } from './overlay.js';

/** Arrow keys, Home and End between the buttons of a radiogroup or tablist. */
export function moveChoice(event, choose) {
  const steps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: 'first', End: 'last' };
  const step = steps[event.key];
  if (step === undefined) {
    return;
  }
  const all = [...event.currentTarget.querySelectorAll('button')];
  const enabled = all.filter((button) => !button.disabled);
  if (enabled.length === 0) {
    return;
  }
  event.preventDefault();
  const current = enabled.indexOf(focusedNear(event.currentTarget));
  const target = step === 'first' ? enabled[0] : step === 'last' ? enabled[enabled.length - 1] : enabled[(current + step + enabled.length) % enabled.length];
  target.focus();
  choose(all.indexOf(target));
}
