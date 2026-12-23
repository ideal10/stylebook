<template>
  <ui-field v-bind="{ ...fieldBind, error: messages }" :class="$attrs.class" :style="$attrs.style">
    <div class="ui-file" :class="{ 'ui-file--over': isOver, 'ui-file--disabled': disabled }" @dragover.prevent="isOver = !disabled" @dragleave="isOver = false" @drop.prevent="onDrop">
      <ui-icon class="ui-file__icon" name="cloud" />
      <span class="ui-file__text">
        <span class="ui-file__title">{{ placeholder || (multiple ? t('files') : t('file')) }}</span>
        <span v-if="accept || maxSize" class="ui-file__hint">{{ limits }}</span>
      </span>
      <input ref="input" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="file" class="ui-file__input" :multiple="multiple" :accept="accept || null" :disabled="disabled" :title="t('file')" @change="onChange">
    </div>
    <ul v-if="files.length" class="ui-file-list">
      <li v-for="(file, index) in files" :key="file.name + index" class="ui-file-list__item">
        <ui-icon name="document" />
        <span class="ui-file-list__name" :title="file.name">{{ file.name }}</span>
        <span class="ui-file-list__size">{{ formatBytes(file.size) }}</span>
        <button type="button" class="ui-close" :aria-label="t('remove') + ' ' + file.name" :title="t('remove')" :disabled="disabled" @click="removeFile(index)"><ui-icon name="close" size="sm" /></button>
      </li>
    </ul>
  </ui-field>
</template>

<script>
import { computed, ref } from 'vue';
import { errorList, fieldProps, useField } from '../lib/field.js';
import { formatBytes } from '../lib/format.js';
import { t } from '../lib/locale.js';
import UiField from './UiField.vue';
import UiIcon from './UiIcon.vue';

/** One file (v-model: File or null) or several (`multiple`: a list), picked or dropped. */
export default {
  name: 'UiFileInput',
  components: { UiField, UiIcon },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: [Object, Array], default: null },
    multiple: { type: Boolean, default: false },
    /** As the browser's: ".pdf,.xlsx,image/*". Dropped files are checked too. */
    accept: { type: String, default: '' },
    /** In bytes. */
    maxSize: { type: Number, default: 0 },
    placeholder: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const input = ref(null);
    const isOver = ref(false);
    const problems = ref([]);
    const files = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]).filter(Boolean));

    function isAccepted(file) {
      const rules = props.accept.split(',').map((rule) => rule.trim().toLowerCase()).filter(Boolean);
      return rules.length === 0 || rules.some((rule) => {
        if (rule.startsWith('.')) {
          return file.name.toLowerCase().endsWith(rule);
        }
        return rule.endsWith('/*') ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule;
      });
    }
    function add(picked) {
      problems.value = [];
      const valid = [...picked].filter((file) => {
        if (!isAccepted(file)) {
          problems.value.push(t('fileType', file.name));
          return false;
        }
        if (props.maxSize && file.size > props.maxSize) {
          problems.value.push(t('fileTooLarge', file.name, formatBytes(props.maxSize)));
          return false;
        }
        return true;
      });
      if (valid.length > 0) {
        emit('update:modelValue', props.multiple ? [...files.value, ...valid] : valid[0]);
      }
    }

    return {
      ...useField(props),
      t, input, isOver, files, formatBytes,
      messages: computed(() => [...errorList(props.error), ...problems.value]),
      limits: computed(() => [props.accept.replace(/,\s*/g, ', '), props.maxSize ? `máx. ${formatBytes(props.maxSize)}` : ''].filter(Boolean).join(' · ')),
      onChange(event) {
        add(event.target.files);
        // Picking the same file again must fire `change` again.
        event.target.value = '';
      },
      onDrop(event) {
        isOver.value = false;
        if (!props.disabled) {
          add(event.dataTransfer.files);
        }
      },
      removeFile(index) {
        problems.value = [];
        emit('update:modelValue', props.multiple ? files.value.filter((_, position) => position !== index) : null);
      },
    };
  },
};
</script>
