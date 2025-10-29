<script setup lang="ts">
import { computed } from "vue";
import type { Section } from "../data.ts";

const props = defineProps<{
  section?: Section;
}>();

const emit = defineEmits<{
  (event: "close"): void;
}>();

const activeSection = computed(() => props.section);
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div
        v-if="activeSection"
        role="dialog"
        aria-modal="true"
        un-fixed
        un-inset="0"
        un-bg="black/40"
        un-backdrop-blur="md"
        un-flex
        un-items="center"
        un-justify="center"
        un-z="50"
        @click.self="emit('close')"
      >
        <div
          un-bg="white"
          un-rounded="xl"
          un-shadow="xl"
          un-max-w="md"
          un-w="full"
          un-p="6"
          un-space-y="4"
        >
          <header un-flex un-justify="between" un-items="start" un-gap="4">
            <div>
              <h2 un-text="2xl">{{ activeSection.title }}</h2>
              <p un-text="sm slate-600">{{ activeSection.description }}</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              un-inline-flex
              un-items="center"
              un-justify="center"
              un-size="10"
              un-rounded="full"
              un-bg="transparent hover:slate-100"
              un-text="xl slate-400 hover:slate-600"
              un-ring="1 transparent"
              un-transition
              un-cursor="pointer"
              @click="emit('close')"
            >
              ×
            </button>
          </header>
          <ul un-space-y="2">
            <li v-for="item in activeSection.items" :key="item.url">
              <h3>
                <a
                  :href="item.url"
                  target="_blank"
                  rel="noreferrer"
                  un-text="lg hover:underline"
                >
                  {{ item.title }}
                </a>
              </h3>
              <p un-text="xs slate-600" un-mb="2">
                by <a>{{ item.maintainer.name }}</a>
              </p>
              <p un-text="sm">{{ item.description }}</p>
            </li>
          </ul>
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
