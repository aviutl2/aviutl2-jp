<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    ariaLabel?: string;
  }>(),
  {
    ariaLabel: "閉じる",
  },
);
</script>

<template>
  <button
    type="button"
    :aria-label="props.ariaLabel"
    un-inline-flex
    un-items="center"
    un-justify="center"
    un-size="10"
    un-rounded="full"
    un-bg="transparent hover:slate-100"
    un-text="xl slate-400 hover:slate-600"
    un-ring="1 transparent"
    un-border="transparent"
    un-transition
    un-cursor="pointer"
  >
    <slot>×</slot>
  </button>
</template>
