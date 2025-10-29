<script setup lang="ts">
import { computed } from "vue";
import type { Section } from "../data.ts";
import BaseDialog from "./BaseDialog.vue";
import CloseButton from "./CloseButton.vue";

const props = defineProps<{
  section?: Section;
}>();

const emit = defineEmits<{
  (event: "close"): void;
}>();

const activeSection = computed(() => props.section);
const titleId = "section-info-title";
const descriptionId = "section-info-description";
</script>

<template>
  <BaseDialog
    :open="Boolean(activeSection)"
    :aria-labelledby="activeSection ? titleId : undefined"
    :aria-describedby="activeSection ? descriptionId : undefined"
    @close="emit('close')"
  >
    <div v-if="activeSection" un-space-y="4">
      <header un-flex un-justify="between" un-items="start" un-gap="4">
        <div>
          <h2 :id="titleId" un-text="2xl">{{ activeSection.title }}</h2>
          <p :id="descriptionId" un-text="sm slate-600">
            {{ activeSection.description }}
          </p>
        </div>
        <CloseButton @click="emit('close')" />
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
          <p un-text="xs slate-600" un-mb="1">
            by <a>{{ item.maintainer.name }}</a>
          </p>
          <p un-text="sm">{{ item.description }}</p>
        </li>
      </ul>
    </div>
  </BaseDialog>
</template>
