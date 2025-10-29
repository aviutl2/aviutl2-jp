<script setup lang="ts">
import BaseDialog from "./BaseDialog.vue";
import CloseButton from "./CloseButton.vue";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (event: "close"): void;
}>();

const titleId = "about-dialog-title";
</script>

<template>
  <BaseDialog
    :open="props.open"
    :aria-labelledby="props.open ? titleId : undefined"
    @close="emit('close')"
  >
    <div un-space-y="4">
      <header un-flex un-justify="between" un-items="start" un-gap="4">
        <div>
          <h2 :id="titleId" un-text="2xl">このページについて</h2>
        </div>
        <CloseButton @click="emit('close')" />
      </header>
      <p>
        aviutl2.jp は、AviUtl2
        に関連するリンクや情報を整理・共有するための非公式ハブサイトです。
        <br />
        このドメインは、悪用を防ぐ目的で事前に取得されたものであり、公式や開発関係者による運営ではありません。<br />
        将来的に、KENくん様など信頼できる方からの要望があれば譲渡する予定です。<br />
      </p>
      <p>
        このサイトへのリンクの追加は歓迎しております。
        <a
          href="https://github.com/aviutl2/aviutl2-jp"
          target="_blank"
          un-text="hover:underline"
          >GitHubリポジトリ</a
        >からPull Requestを送信してください。
      </p>
      <p>
        サブドメインやaviutl2のGitHub
        Organizationは、AviUtl2に自体に強く関連するプロジェクトやコミュニティに対して可能な限り提供したいと考えています。<br />
        サブドメインの作成やリポジトリの移管を希望する場合は、<a
          href="https://github.com/aviutl2/transfer-requests"
          target="_blank"
          un-text="hover:underline"
          >こちらのリポジトリ</a
        >のIssueからリクエストを提出してください。<br />
      </p>
    </div>
  </BaseDialog>
</template>
