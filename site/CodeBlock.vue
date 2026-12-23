<template>
  <div class="code">
    <button type="button" class="code__copy ui-btn ui-btn--sm" @click="copy">{{ isCopied ? L('Copiado', 'Copied') : L('Copiar', 'Copy') }}</button>
    <pre class="code__text" tabindex="0"><code><span v-for="(token, index) in tokens" :key="index" :class="token.kind">{{ token.text }}</span></code></pre>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { L } from './state.js';

const props = defineProps({ code: { type: String, required: true } });
const isCopied = ref(false);

/** Enough color to read by: comments, texts, tags and the words of the language. */
const RULE = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/[^\n]*|(?<=^|\s)#[^\n{"'=>]*$)|('(?:[^'\\\n]|\\.)*'|"[^"]*"|`(?:[^`\\]|\\.)*`)|(<\/?[\w-]+|\/?>)|\b(import|from|export|default|const|let|function|return|async|await|if|else|new|this)\b/gm;
const tokens = computed(() => {
  const list = [];
  let at = 0;
  for (const match of props.code.matchAll(RULE)) {
    if (match.index > at) {
      list.push({ kind: null, text: props.code.slice(at, match.index) });
    }
    list.push({ kind: ['code--comment', 'code--text', 'code--tag', 'code--word'][match.slice(1).findIndex((part) => part !== undefined)], text: match[0] });
    at = match.index + match[0].length;
  }
  list.push({ kind: null, text: props.code.slice(at) });
  return list;
});

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code);
  } catch {
    // Without permission for the clipboard, the old way.
    const area = document.createElement('textarea');
    area.value = props.code;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  isCopied.value = true;
  setTimeout(() => { isCopied.value = false; }, 1500);
}
</script>
