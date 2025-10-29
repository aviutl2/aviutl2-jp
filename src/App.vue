<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { data, type Section } from "./data.ts";
import SectionInfo from "./components/SectionInfo.vue";

const section = ref<Section | undefined>(undefined);
const clearSection = () => {
  section.value = undefined;
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    clearSection();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
  <main un-grid un-place-items="center">
    <div un-flex un-size="max" un-flex-col un-items="center" un-gap="6">
      <h1 un-text="4xl">AviUtl2 User Portal</h1>
      <nav id="nav" un-flex un-gap="3" un-justify="center">
        <template v-for="(item, index) in data" :key="index">
          <a
            v-if="item.type === 'link'"
            :href="item.url"
            target="_blank"
            un-text="hover:underline"
            >{{ item.title }}</a
          >
          <a v-else-if="item.type === 'section'" @click="section = item">
            {{ item.title }}
          </a>
          <span v-if="index < data.length - 1">|</span>
        </template>
      </nav>
    </div>
  </main>
  <SectionInfo :section="section" @close="clearSection" />
  <footer
    un-text="sm"
    un-py="6"
    un-text-slate-500
    un-bg="white/50"
    un-backdrop-blur="md"
    un-gap="4"
    un-flex
    un-justify="center"
  >
    <span
      >Created by
      <a href="https://sevenc7c.com" target="_blank" un-text="[#48b0d5]"
        >Nanashi.</a
      ></span
    >
    |
    <span
      >Source Available on
      <a href="https://github.com/aviutl2/aviutl2-jp" target="_blank"
        >GitHub</a
      ></span
    >
  </footer>
</template>

<style scoped lang="scss">
#nav {
  --at-apply: text-slate-500;
}
</style>
