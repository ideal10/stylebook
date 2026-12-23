<template>
  <ul class="ui-tree" :role="level === 1 ? 'tree' : 'group'">
    <li v-for="node in nodes" :key="node[nodeKey]" class="ui-tree__node" role="treeitem" :aria-expanded="hasChildren(node) ? (isOpen(node) ? 'true' : 'false') : null" :aria-selected="node[nodeKey] === selected ? 'true' : 'false'">
      <div class="ui-tree__row" :class="node[nodeKey] === selected ? 'ui-tree__row--selected' : null">
        <button v-if="hasChildren(node)" type="button" class="ui-tree__toggle" :class="isOpen(node) ? 'ui-tree__toggle--open' : null" :aria-label="node.label" @click="$emit('toggle', node)"><ui-icon name="chevron-right" /></button>
        <span v-else class="ui-tree__toggle" aria-hidden="true"></span>
        <button type="button" class="ui-tree__label" @click="$emit('select', node)"><slot name="node" :node="node"><span v-if="node.code" class="ui-tree__code">{{ node.code }}</span><span class="ui-tree__name">{{ node.label }}</span></slot></button>
      </div>
      <ui-tree v-if="hasChildren(node) && isOpen(node)" :nodes="node.children" :node-key="nodeKey" :selected="selected" :expanded="expanded" :level="level + 1" @toggle="$emit('toggle', $event)" @select="$emit('select', $event)">
        <template #node="{ node: child }"><slot name="node" :node="child"><span v-if="child.code" class="ui-tree__code">{{ child.code }}</span><span class="ui-tree__name">{{ child.label }}</span></slot></template>
      </ui-tree>
    </li>
  </ul>
</template>

<script>
import UiIcon from './UiIcon.vue';

/**
 * A catalog in levels, such as the chart of accounts. nodes: {id, code, label,
 * children}. The page keeps `expanded` (keys) and `selected`, so it can load
 * the children on `toggle`: a node with `children: []` and `lazy: true` still
 * shows its arrow.
 */
export default {
  name: 'UiTree',
  components: { UiIcon },
  props: {
    nodes: { type: Array, default: () => [] },
    nodeKey: { type: String, default: 'id' },
    expanded: { type: Array, default: () => [] },
    selected: { type: [String, Number], default: null },
    level: { type: Number, default: 1 },
  },
  emits: ['toggle', 'select'],
  setup(props) {
    return {
      hasChildren: (node) => Boolean(node.lazy || (node.children && node.children.length > 0)),
      isOpen: (node) => props.expanded.includes(node[props.nodeKey]),
    };
  },
};
</script>
