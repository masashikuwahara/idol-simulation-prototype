import type {
  D01Choice,
  EventDialogueLine,
} from '~/types/event'

export const d01IntroLines: EventDialogueLine[] = [
  {
    speaker: 'ナレーション',
    text: 'その日の練習が終わり、事務所の照明もほとんど消えていた。',
    background: '芸能事務所・夜',
  },
  {
    speaker: 'ナレーション',
    text: '忘れ物を取りにレッスン室へ戻ると、扉の向こうから小さな足音が聞こえた。',
    background: 'レッスン室前・夜',
  },
  {
    speaker: 'D',
    text: '……もう一回。今のは全然合ってない。',
    background: 'レッスン室・夜',
  },
  {
    speaker: '担当マネージャー',
    text: '消灯時間は過ぎている。それでもDは、一人で同じ振り付けを繰り返していた。',
    background: 'レッスン室・夜',
  },
  {
    speaker: 'D',
    text: '見てたんですか。別に、残れって言われたわけじゃないです。',
    background: 'レッスン室・夜',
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
    resultText:
      'Dは不満そうな顔をしながらも、指摘された動きを何度も確認した。',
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
    resultText:
      'Dはしばらく黙っていたが、最後に小さな声で礼を言った。',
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
    resultText:
      'Dは反論しかけたが、専用の練習時間を用意すると聞いて素直に荷物を片付けた。',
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