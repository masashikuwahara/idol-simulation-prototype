import type { DialogueLine } from '~/types/scenario'

export const chapter01Intro: Record<string, DialogueLine> = {
  chapter01_intro: {
    id: 'chapter01_intro',
    speaker: 'ナレーション',
    text: '四月。まだ少し冷たい風が残る朝、あなたは事務所の会議室へ向かっていた。',
    background: '芸能事務所・廊下',
    nextId: 'chapter01_intro_02',
  },

  chapter01_intro_02: {
    id: 'chapter01_intro_02',
    speaker: 'ナレーション',
    text: '今日から始まるのは、事務所にとって初めてのアイドル育成プロジェクト。',
    background: '芸能事務所・廊下',
    nextId: 'chapter01_intro_03',
  },

  chapter01_intro_03: {
    id: 'chapter01_intro_03',
    speaker: '企画責任者',
    text: '来たか。今日から君には、あの四人を担当してもらう。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_04',
  },

  chapter01_intro_04: {
    id: 'chapter01_intro_04',
    speaker: '企画責任者',
    text: '活動期間は一年。その間の実績を見て、正式デビューさせるか判断する。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_05',
  },

  chapter01_intro_05: {
    id: 'chapter01_intro_05',
    speaker: 'A',
    text: '本日からお世話になります。まだ分からないことばかりですが、できる限り頑張ります。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_06',
  },

  chapter01_intro_06: {
    id: 'chapter01_intro_06',
    speaker: 'C',
    text: 'できる限り、ではなくて、できるところまで頑張ります。限界を先に決めるのはもったいないですから。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_07',
  },

  chapter01_intro_07: {
    id: 'chapter01_intro_07',
    speaker: 'D',
    text: 'それ、言い方を変えただけじゃないですか。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_08',
  },

  chapter01_intro_08: {
    id: 'chapter01_intro_08',
    speaker: 'C',
    text: '違います。少しだけ前向きになっています。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_09',
  },

  chapter01_intro_09: {
    id: 'chapter01_intro_09',
    speaker: 'B',
    text: '……同じ場所にいても、見えている景色は違うと思います。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_10',
  },

  chapter01_intro_10: {
    id: 'chapter01_intro_10',
    speaker: 'A',
    text: 'それでも、一緒に進めるようにしたいです。',
    background: '芸能事務所・会議室',
    nextId: 'chapter01_intro_11',
  },

  chapter01_intro_11: {
    id: 'chapter01_intro_11',
    speaker: '担当マネージャー',
    text: '性格も経験も違う四人。ここから一年間の活動が始まる。',
    background: '芸能事務所・会議室',
    nextId: null,
  },
}