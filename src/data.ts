export type Link = {
  type: "link";
  title: string;
  url: string;
  official?: boolean;
};
export type Section = {
  type: "section";
  title: string;
  description: string;
  items: Array<SectionItem>;
};
export type SectionItem = Link & {
  description: string;
  maintainer: Maintainer;
};
export type Maintainer = {
  name: string;
  url: string;
};

export const data: Array<Section | Link> = [
  {
    type: "link",
    title: "公式サイト",
    url: "https://spring-fragrance.mints.ne.jp/aviutl/",
    official: true,
  },
  {
    type: "link",
    title: "非公式Web版ドキュメント",
    url: "https://docs.aviutl2.jp",
  },
  {
    type: "section",
    title: "コミュニティ",
    description: "AviUtl2に関連するコミュニティ。",
    items: [
      {
        type: "link",
        title: "Discord：AviUtl2の情報が知りたいだろって！！",
        maintainer: {
          name: "澪野悠",
          url: "https://twitter.com/Nemo_phila_",
        },
        description:
          "AviUtl2に関する情報交換や質問ができる非公式Discordサーバー。",
        url: "https://discord.gg/wBctkyVnEq",
      },
    ],
  },
  {
    type: "section",
    title: "開発関連リソース",
    description: "AviUtl2の拡張に役立つリソース。",
    items: [
      {
        type: "link",
        title: "aviutl2_sdk_mirror",
        description: "AviUtl2 Plugin SDKのミラー。",
        maintainer: {
          name: "名無し。",
          url: "https://github.com/sevenc-nanashi",
        },
        url: "https://github.com/sevenc-nanashi/aviutl2_sdk_mirror",
      },
      {
        type: "link",
        title: "aviutl2-rs",
        description: "AviUtl2 Plugin SDKのRustバインディング。",
        maintainer: {
          name: "名無し。",
          url: "https://github.com/sevenc-nanashi",
        },
        url: "https://github.com/sevenc-nanashi/aviutl2-rs",
      },
    ],
  },
  {
    type: "section",
    title: "リンク集",
    description: "AviUtl2に関連するリンク集。",
    items: [
      {
        type: "link",
        title: "AviUtl2のWiki",
        description:
          "AviUtl ExEdit2（通称：AviUtl2）についての情報をまとめるための非公式@Wiki。 ",
        maintainer: {
          name: "廣田 ひろあき（仮）",
          url: "https://x.com/hirota_hiroaki",
        },
        url: "https://w.atwiki.jp/aviutlexedit2/",
      },
      {
        type: "link",
        title: "AviUtl2 カタログ",
        description:
          " AviUtl2 のプラグインやスクリプトを、検索・インストール・アップデートまで一括管理できる デスクトップ向けカタログアプリです。 ",
        maintainer: {
          name: "Neosku",
          url: "https://x.com/Neosku_",
        },
        url: "https://github.com/Neosku/aviutl2-catalog",
      },
    ],
  },
];
