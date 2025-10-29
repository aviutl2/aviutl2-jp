<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  open: boolean;
  ariaLabelledby?: string;
  ariaDescribedby?: string;
}>();

const emit = defineEmits<{
  (event: "close"): void;
}>();

const isOpen = computed(() => props.open);
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div
        v-if="isOpen"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="ariaLabelledby"
        :aria-describedby="ariaDescribedby"
        un-fixed
        un-inset="0"
        un-bg="black/40"
        un-backdrop-blur="md"
        un-flex
        un-items="center"
        un-justify="center"
        un-z="50"
        un-p="4 md:8"
        @click.self="emit('close')"
      >
        <div
          un-bg="white"
          un-rounded="xl"
          un-shadow="xl"
          un-max-w="xl"
          un-w="full"
          un-p="4 md:6"
          un-max-h="full"
          un-overflow="y-auto"
        >
          <slot />
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
