import { computed, ref } from 'vue';

/** What folds: v-model is true while it is folded and, without it (null), it keeps the state itself. */
export function useFold(props, emit) {
  const own = ref(false);
  const isFolded = computed(() => (props.modelValue === null ? own.value : props.modelValue));
  return {
    isFolded,
    toggle() {
      own.value = !isFolded.value;
      emit('update:modelValue', own.value);
    },
  };
}
