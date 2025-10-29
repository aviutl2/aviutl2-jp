<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { data, type Section } from "./data.ts";
import SectionInfo from "./components/SectionInfo.vue";
import AboutDialog from "./components/AboutDialog.vue";

const section = ref<Section | undefined>(undefined);
const showAbout = ref(false);

const openSection = (value: Section) => {
  showAbout.value = false;
  section.value = value;
};

const closeSection = () => {
  section.value = undefined;
};

const openAbout = () => {
  closeSection();
  showAbout.value = true;
};

const closeAbout = () => {
  showAbout.value = false;
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    if (section.value) {
      closeSection();
    } else if (showAbout.value) {
      closeAbout();
    }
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
    <div
      un-flex
      un-size="max"
      un-flex-col
      un-items="center"
      un-gap="6"
      un-px="4"
      md:un-px="0"
      un-w="full"
      md:un-w="auto"
    >
      <h1 un-text="3xl md:4xl">AviUtl2 User Portal</h1>
      <nav
        id="nav"
        aria-label="主要リンク"
        un-flex="~ col md:row"
        un-items="center"
        un-justify="center"
        un-gap="2"
        un-w="full"
      >
        <template v-for="(item, index) in data" :key="index">
          <a
            v-if="item.type === 'link'"
            :href="item.url"
            target="_blank"
            rel="noreferrer"
            :un-font="item.official ? 'bold' : 'normal'"
          >
            {{ item.title }}
          </a>
          <a
            v-else-if="item.type === 'section'"
            role="button"
            un-cursor="pointer"
            @click="openSection(item)"
          >
            {{ item.title }}
          </a>
          <span
            v-if="index < data.length - 1"
            un-hidden="~"
            un-inline-block="md:~"
          >
            |
          </span>
        </template>
      </nav>
    </div>
  </main>
  <SectionInfo :section="section" @close="closeSection" />
  <AboutDialog :open="showAbout" @close="closeAbout" />
  <footer
    un-text="sm slate-500 center"
    un-py="6"
    un-bg="white/50"
    un-backdrop-blur="md"
    un-gap="3"
    md:un-gap="4"
    un-flex="~ col md:row"
    un-items="center"
    un-justify="center"
  >
    <span
      >Created by
      <a
        href="https://sevenc7c.com"
        target="_blank"
        rel="noreferrer"
        un-text="[#48b0d5]"
        >Nanashi.</a
      ></span
    >
    <span aria-hidden="true" un-hidden un-inline-block="md:~"> | </span>
    <span
      >Source Available on
      <a
        href="https://github.com/aviutl2/aviutl2-jp"
        target="_blank"
        rel="noreferrer"
        >GitHub</a
      ></span
    >
    <span aria-hidden="true" un-hidden un-inline-block="md:~"> | </span>
    <a
      type="button"
      un-cursor="pointer"
      un-text="slate-500 hover:underline"
      @click="openAbout"
    >
      このページについて
    </a>
  </footer>
</template>

<style scoped lang="scss">
#nav {
  --at-apply: text-slate-500;
}
</style>
