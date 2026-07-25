import type {
  D01Choice,
  D01DialogueLine,
} from '~/types/event'

import {
  createFourMemberLineup,
  createSoloCharacter,
} from '~/utils/sceneCharacters'

export const d01IntroLines: D01DialogueLine[] = [
  {
    speaker: 'ナレーション',
    text: '数日後。四人はレッスン室で、基礎的な振り入れを受けていた。',

    background: 'bg_lesson_room_day',
    character: 'ALL',
    expression: 'serious',
    transition: 'fade',

    characters: [
      {
        id: 'A',
        position: 'far-left',
        expression: 'serious',
      },
      {
        id: 'B',
        position: 'left',
        expression: 'serious',
      },
      {
        id: 'C',
        position: 'right',
        expression: 'serious',
      },
      {
        id: 'D',
        position: 'far-right',
        expression: 'serious',
      },
    ],

    bgm: 'bgm_training',
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: '講師',
    text: 'そこ、もう一度。今度は全員で合わせて。',

    background: 'bg_lesson_room_day',
    character: 'ALL',
    expression: 'serious',
    transition: 'none',

    characters: [
      {
        id: 'A',
        position: 'far-left',
        expression: 'serious',
      },
      {
        id: 'B',
        position: 'left',
        expression: 'serious',
      },
      {
        id: 'C',
        position: 'right',
        expression: 'serious',
      },
      {
        id: 'D',
        position: 'far-right',
        expression: 'frustrated',
      },
    ],

    sfx: ['se_training_step'],
    uiMode: 'dialogue',
    effect: 'none',
  },

  {
    speaker: 'D',
    text: '……大丈夫です。次は合わせます。',

    background: 'bg_lesson_room_day',
    character: 'D',
    expression: 'defiant',
    transition: 'none',

    characters: [
      {
        id: 'A',
        position: 'far-left',
        expression: 'serious',
      },
      {
        id: 'B',
        position: 'left',
        expression: 'serious',
      },
      {
        id: 'C',
        position: 'right',
        expression: 'normal',
      },
      {
        id: 'D',
        position: 'far-right',
        expression: 'defiant',
      },
    ],

    uiMode: 'dialogue',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: 'レッスンが終わり、窓から差し込む光は、いつの間にか夕方の色へ変わっていた。',

    background: 'bg_lesson_room_evening',
    character: 'ALL',
    expression: 'normal',
    transition: 'fade',

    characters: [
      {
        id: 'A',
        position: 'far-left',
        expression: 'soft',
      },
      {
        id: 'B',
        position: 'left',
        expression: 'normal',
      },
      {
        id: 'C',
        position: 'right',
        expression: 'soft',
      },
      {
        id: 'D',
        position: 'far-right',
        expression: 'frustrated',
      },
    ],

    bgm: null,
    sfx: ['se_training_end'],
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: 'それから、数時間後。',

    character: 'NONE',
    expression: 'normal',
    transition: 'fade-black',

    characters: [],
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: '仕事を終えて事務所へ戻ると、廊下の奥にだけ明かりが残っていた。',

    background: 'bg_office_night',
    character: 'NONE',
    expression: 'normal',
    transition: 'fade',

    characters: [],
    bgm: 'bgm_d01_night',
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: 'レッスン室の扉の向こうから、何度も同じ足音が聞こえてくる。',

    background: 'bg_lesson_room_entrance_night',
    character: 'NONE',
    expression: 'normal',
    transition: 'none',

    characters: [],
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: '扉を開けると、Dが一人で同じ動きを繰り返していた。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'tired',
    transition: 'fade',

    characters: [
      {
        id: 'D',
        position: 'center',
        expression: 'tired',
      },
    ],

    sfx: ['se_door_open'],
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: 'D',
    text: '……七、八。違う。もう一回。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'tired',
    characters: createSoloCharacter('D', 'tired'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    sfx: ['se_training_step'],
    uiMode: 'dialogue',
    effect: 'none',
  },

  {
    speaker: 'ナレーション',
    text: '照明を半分だけ残したレッスン室で、Dは一人、同じ振り付けを繰り返していた。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'serious',
    characters: createSoloCharacter('D', 'serious'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    uiMode: 'narration',
    effect: 'small-zoom',
  },

  {
    speaker: 'ナレーション',
    text: '額には汗が浮かび、呼吸も乱れている。それでも、音楽を最初から再生しようとする。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'tired',
    characters: createSoloCharacter('D', 'tired'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    uiMode: 'narration',
    effect: 'none',
  },

  {
    speaker: '担当マネージャー',
    text: 'まだ練習していたのか。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'normal',
    characters: createSoloCharacter('D', 'normal'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    uiMode: 'dialogue',
    effect: 'none',
  },

  {
    speaker: 'D',
    text: '……見てたんですか。別に、残れって言われたわけじゃないです。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'defiant',
    characters: createSoloCharacter('D', 'defiant'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    uiMode: 'dialogue',
    effect: 'none',
  },

  {
    speaker: 'D',
    text: 'あと少しで合うんです。できないまま帰る方が、気持ち悪いので。',

    background: 'bg_lesson_room_night',
    character: 'D',
    expression: 'serious',
    characters: createSoloCharacter('D', 'serious'),

    transition: 'none',
    bgm: 'bgm_d01_night',
    uiMode: 'dialogue',
    effect: 'none',
  },
]

export const d01Choices: D01Choice[] = [
  {
    id: 'teach_now',
    label: 'その場で改善点を指導する',
    description:
      'Dの練習を止めず、今すぐ技術的な指導を行います。',
    managerMessage:
      '続けるなら、同じ間違いを繰り返さないようにしよう。',
    resultLines: [
      {
        speaker: '担当マネージャー',
        text: '続けるなら、同じ間違いを繰り返さないようにしよう。右足が半拍遅れている。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'frustrated',
        transition: 'fade',
      },
      {
        speaker: 'D',
        text: '……分かっています。そこを直そうとしていたんです。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'defiant',
      },
      {
        speaker: '担当マネージャー',
        text: '分かっているなら、一度速さを落とそう。形を確認してから音に合わせる。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'serious',
      },
      {
        speaker: 'ナレーション',
        text: 'Dは不満そうに口を結んだが、言われたとおり、動きを一つずつ確認し始めた。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'frustrated',
      },
      {
        speaker: 'D',
        text: '……今のは、さっきより合っていますか。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'serious',
      },
      {
        speaker: '担当マネージャー',
        text: '合っている。その感覚を忘れないように。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'surprised',
      },
      {
        speaker: 'ナレーション',
        text: 'Dは返事をせず、すぐに音楽を再生した。動きは改善したが、練習を切り上げる様子はなかった。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'serious',
      },
    ],
    effectLabels: [
      'Dのパフォーマンス +4',
      'Dの疲労 +5',
      'Dの信頼 -1',
      '事務所評価 +1',
    ],
    effects: {
      memberD: {
        performance: 4,
        fatigue: 5,
        trust: -1,
      },
      unit: {
        officeEvaluation: 1,
      },
    },
  },

  {
    id: 'watch_quietly',
    label: '少し離れて見守る',
    description:
      'すぐには声をかけず、Dが自分で答えを見つけるまで待ちます。',
    managerMessage:
      '納得するまでやってみるといい。ただし、無理はするな。',
    resultLines: [
      {
        speaker: '担当マネージャー',
        text: '納得するまでやってみるといい。ただし、無理はするな。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'surprised',
        transition: 'fade',
      },
      {
        speaker: 'D',
        text: '……帰らないんですか。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'surprised',
      },
      {
        speaker: '担当マネージャー',
        text: '君が区切りをつけるまでは、ここにいる。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'serious',
      },
      {
        speaker: 'D',
        text: '監視されているみたいで、やりにくいんですけど。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'defiant',
      },
      {
        speaker: 'ナレーション',
        text: 'そう言いながらも、Dはあなたを追い出そうとはしなかった。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'soft',
      },
      {
        speaker: 'ナレーション',
        text: '何度か動きを繰り返した後、Dはようやく音楽を止める。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'tired',
      },
      {
        speaker: 'D',
        text: '……次は、最初から見てください。今みたいに、途中からじゃなくて。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'soft',
      },
      {
        speaker: '担当マネージャー',
        text: '分かった。次は最初から見る。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'soft',
      },
    ],
    effectLabels: [
      'Dのパフォーマンス +2',
      'Dの疲労 +2',
      'Dのメンタル +2',
      'Dの信頼 +4',
      'Dの成長ポイント +1',
    ],
    effects: {
      memberD: {
        performance: 2,
        fatigue: 2,
        mental: 2,
        trust: 4,
      },
      growthPoint: 1,
    },
  },

  {
    id: 'adjust_tomorrow',
    label: '明日の練習予定を調整する',
    description:
      '今夜の練習を切り上げさせ、翌日にD専用の練習時間を確保します。',
    managerMessage:
      '今日は終わりにしよう。その代わり、明日は君のための時間を作る。',
    resultLines: [
      {
        speaker: '担当マネージャー',
        text: '今日は終わりにしよう。その代わり、明日は君のための時間を作る。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'surprised',
        transition: 'fade',
      },
      {
        speaker: 'D',
        text: 'できないから、私だけ特別扱いするんですか。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'defiant',
      },
      {
        speaker: '担当マネージャー',
        text: '違う。疲れた状態で続けるより、必要な練習を明日に移す。担当としての判断だ。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'serious',
      },
      {
        speaker: 'D',
        text: '……私が頼んだわけではないです。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'frustrated',
      },
      {
        speaker: '担当マネージャー',
        text: 'それでも、必要だと思った。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'surprised',
      },
      {
        speaker: 'ナレーション',
        text: 'Dは反論しかけたが、しばらく黙った後、音楽を止めて荷物を片付け始めた。',
        background: 'bg_lesson_room_night',
        character: 'D',
        expression: 'soft',
      },
      {
        speaker: 'D',
        text: '明日、その時間を別の予定に変えたりしないでくださいね。',
        background: 'bg_lesson_room_entrance_night',
        character: 'D',
        expression: 'normal',
        transition: 'fade',
      },
      {
        speaker: '担当マネージャー',
        text: '約束する。',
        background: 'bg_lesson_room_entrance_night',
        character: 'D',
        expression: 'soft',
      },
    ],
    effectLabels: [
      'Dの疲労 -3',
      'Dのメンタル +4',
      'Dの信頼 +2',
      'Dの成長ポイント +1',
      '事務所評価 -1',
    ],
    effects: {
      memberD: {
        fatigue: -3,
        mental: 4,
        trust: 2,
      },
      unit: {
        officeEvaluation: -1,
      },
      growthPoint: 1,
    },
  },
]