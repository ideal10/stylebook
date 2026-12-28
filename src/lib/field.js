import { computed } from 'vue';
import { nextId, useForward } from './instance.js';

/** The props every form control takes besides its own. */
export const fieldProps = {
  id: { type: String, default: '' },
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  /** A message or a list of them; with one, the control shows as invalid. */
  error: { type: [String, Array], default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  size: { type: String, default: 'md', validator: (value) => ['sm', 'md', 'lg'].includes(value) },
};

export const errorList = (error) => (Array.isArray(error) ? error : [error]).filter(Boolean);

/** Ids, aria attributes and forwarded attributes of a control inside <ui-field>. */
export function useField(props) {
  const fallback = nextId('ui-field');
  const inputId = computed(() => props.id || fallback);
  const invalid = computed(() => errorList(props.error).length > 0);
  const describedBy = computed(() => (invalid.value ? `${inputId.value}-error` : props.hint ? `${inputId.value}-hint` : null));
  const fieldBind = computed(() => ({
    for: inputId.value,
    label: props.label,
    hint: props.hint,
    error: props.error,
    required: props.required,
  }));
  const controlClass = computed(() => [
    'ui-control',
    props.size !== 'md' ? `ui-control--${props.size}` : '',
    invalid.value ? 'ui-control--invalid' : '',
  ]);
  const aria = computed(() => ({
    'aria-invalid': invalid.value ? 'true' : null,
    'aria-describedby': describedBy.value,
    'aria-required': props.required ? 'true' : null,
  }));

  return { inputId, invalid, fieldBind, controlClass, aria, ...useForward() };
}

/** {value, label} from an option that is a plain value or an object with its own keys. */
export function readOption(option, valueKey, labelKey) {
  if (option !== null && typeof option === 'object') {
    return { ...option, value: option[valueKey], label: String(option[labelKey] ?? option[valueKey] ?? '') };
  }
  return { value: option, label: String(option) };
}

export const optionProps = {
  /** Plain values or objects. */
  options: { type: Array, default: () => [] },
  valueKey: { type: String, default: 'value' },
  labelKey: { type: String, default: 'label' },
};

/**
 * Draws a native control again once the page has answered to its change: the
 * page may have refused it, and then the control has to show the model.
 */
export const showModel = (paint) => Promise.resolve().then(paint);
