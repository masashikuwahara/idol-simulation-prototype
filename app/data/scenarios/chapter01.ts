import type { ScenarioMap } from '~/types/scenario'

import {
  createFourMemberLineup,
} from '~/utils/sceneCharacters'

export const chapter01Intro = {
  chapter01_intro: {
    id: 'chapter01_intro',
    speaker: 'ナレーション',
    text: '四月。まだ少し冷たい風が残る朝、あなたは事務所の会議室へ向かっていた。',

    background: 'bg_office_hallway_day',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'fade',
    bgm: 'bgm_april_start',
    sfx: ['se_footsteps'],
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_entry_01',
  },

  chapter01_intro_entry_01: {
    id: 'chapter01_intro_entry_01',
    speaker: 'ナレーション',
    text: '会議室の前で足を止める。扉の向こうからは、控えめな話し声が聞こえていた。',

    background: 'bg_office_hallway_day',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_entry_02',
  },

  chapter01_intro_entry_02: {
    id: 'chapter01_intro_entry_02',
    speaker: 'ナレーション',
    text: '扉を開けると、企画責任者と、席に着いていた四人が一斉にこちらを振り返った。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'fade',
    bgm: 'bgm_april_start',
    sfx: ['se_door_open'],
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_02',
  },

  chapter01_intro_02: {
    id: 'chapter01_intro_02',
    speaker: 'ナレーション',
    text: '机の上には、「新人アイドル育成プロジェクト」と書かれた資料が、四人分並べられている。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_03',
  },

  chapter01_intro_03: {
    id: 'chapter01_intro_03',
    speaker: '企画責任者',
    text: 'そろったな。今日から君には、この四人を担当してもらう。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_intro_members_01',
  },

  chapter01_intro_members_01: {
    id: 'chapter01_intro_members_01',
    speaker: 'ナレーション',
    text: 'まだ互いとの距離を測りかねているのか、四人の間には少しだけ硬い空気が残っていた。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_members_02',
  },

  chapter01_intro_members_02: {
    id: 'chapter01_intro_members_02',
    speaker: 'ナレーション',
    text: '背筋を伸ばして周囲へ気を配るA。資料を静かに見つめるB。穏やかな笑顔で室内を見回すC。そして、責任者の言葉を確かめるように見返しているD。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'normal',
      C: 'soft',
      D: 'defiant',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_intro_04',
  },

  chapter01_intro_04: {
    id: 'chapter01_intro_04',
    speaker: '企画責任者',
    text: '活動期間は一年。その間の実績を見て、正式デビューさせるかを判断する。継続の保証はない。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_05',
  },

  chapter01_intro_05: {
    id: 'chapter01_intro_05',
    speaker: 'D',
    text: '始まる前から、終わるときの話をするんですね。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_06',
  },

  chapter01_intro_06: {
    id: 'chapter01_intro_06',
    speaker: '企画責任者',
    text: '期待だけを話す方が不誠実だ。君たちには、一年後を自分たちで変えてもらう。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_07',
  },

  chapter01_intro_07: {
    id: 'chapter01_intro_07',
    speaker: 'C',
    text: 'では、終了のお話は一年後に。今は、始まる方のお話を伺ってもよろしいですか？',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_08',
  },

  chapter01_intro_08: {
    id: 'chapter01_intro_08',
    speaker: 'A',
    text: 'その前に、自己紹介をしませんか。まだ、お互いをどう呼べばいいのかも分からないので。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_09',
  },

  chapter01_intro_09: {
    id: 'chapter01_intro_09',
    speaker: 'A',
    text: 'Aです。進行や確認が必要なことがあれば、私がまとめます。皆さんが困る前に動ければと思っています。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_10',
  },

  chapter01_intro_10: {
    id: 'chapter01_intro_10',
    speaker: 'D',
    text: 'もう、まとめ役をやるつもりなんですか。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_11',
  },

  chapter01_intro_11: {
    id: 'chapter01_intro_11',
    speaker: 'A',
    text: 'そういうつもりでは……。ただ、誰かが困ってからでは遅いこともありますから。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_12',
  },

  chapter01_intro_12: {
    id: 'chapter01_intro_12',
    speaker: 'C',
    text: '入室してすぐ、椅子の向きをそろえていましたものね。まとめ役としては、かなり有望です。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_13',
  },

  chapter01_intro_13: {
    id: 'chapter01_intro_13',
    speaker: 'A',
    text: '……見られていたんですね。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_14',
  },

  chapter01_intro_14: {
    id: 'chapter01_intro_14',
    speaker: 'B',
    text: '資料の角も、四人分そろっています。見ている方が、話すより楽なので。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_15',
  },

  chapter01_intro_15: {
    id: 'chapter01_intro_15',
    speaker: 'C',
    text: 'では、Bさんは観察係ですね。私は会話係を担当いたしましょう。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_16',
  },

  chapter01_intro_16: {
    id: 'chapter01_intro_16',
    speaker: 'B',
    text: '自分で話します。歌うときなら、もう少し。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_17',
  },

  chapter01_intro_17: {
    id: 'chapter01_intro_17',
    speaker: 'D',
    text: '歌で話す人と、椅子をそろえる人と、勝手に係を決める人。変な四人ですね。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_18',
  },

  chapter01_intro_18: {
    id: 'chapter01_intro_18',
    speaker: 'C',
    text: 'ご自分を数え忘れていますよ。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_19',
  },

  chapter01_intro_19: {
    id: 'chapter01_intro_19',
    speaker: 'D',
    text: '私は普通です。できない前提で扱われなければ、それでいいです。',
    background: 'bg_meeting_room_day',
    nextId: 'chapter01_intro_20',
  },

  chapter01_intro_20: {
    id: 'chapter01_intro_20',
    speaker: '企画責任者',
    text: '見ての通り、同じ方法で全員が伸びるとは限らない。担当として、君はこの四人をどこから育てる？',
    background: 'bg_meeting_room_day',
    nextId: null,
  },

} satisfies ScenarioMap

export const chapter01MonthEndIntro = {
  chapter01_month_end_intro_01: {
    id: 'chapter01_month_end_intro_01',
    speaker: 'ナレーション',
    text: 'Dの居残り練習から、数日が過ぎた。',

    background: 'bg_office_hallway_day',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'fade',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_02',
  },

  chapter01_month_end_intro_02: {
    id: 'chapter01_month_end_intro_02',
    speaker: 'ナレーション',
    text: '四月最後のレッスンを終えた四人は、再び会議室へ集められていた。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'fade',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_03',
  },

  chapter01_month_end_intro_03: {
    id: 'chapter01_month_end_intro_03',
    speaker: '企画責任者',
    text: '今日は、四月の活動を確認するため、社内スタッフの前で短い発表をしてもらう。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'normal',
      C: 'normal',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_04',
  },

  chapter01_month_end_intro_04: {
    id: 'chapter01_month_end_intro_04',
    speaker: 'C',
    text: '社内とはいえ、ちゃんとお客さんがいるんですね。急に緊張してまいりました。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'normal',
      C: 'soft',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_05',
  },

  chapter01_month_end_intro_05: {
    id: 'chapter01_month_end_intro_05',
    speaker: 'A',
    text: '今まで練習してきたことを、できるだけ出せるようにしましょう。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'normal',
      C: 'normal',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_06',
  },

  chapter01_month_end_intro_06: {
    id: 'chapter01_month_end_intro_06',
    speaker: 'B',
    text: '……拍手、もらえるかな。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'normal',
      C: 'normal',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_07',
  },

  chapter01_month_end_intro_07: {
    id: 'chapter01_month_end_intro_07',
    speaker: 'D',
    text: '練習どおりやればいいだけです。……やります。',

    background: 'bg_meeting_room_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'normal',
      C: 'soft',
      D: 'serious',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_intro_08',
  },

  chapter01_month_end_intro_08: {
    id: 'chapter01_month_end_intro_08',
    speaker: 'ナレーション',
    text: '四月、月末。四人にとって初めての発表が、始まろうとしていた。',

    background: 'bg_mini_stage_day',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'fade',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: null,
  },
} satisfies ScenarioMap

export const chapter01MonthlyPerformance = {
  chapter01_monthly_performance_01: {
    id: 'chapter01_monthly_performance_01',
    speaker: 'ナレーション',
    text: '四人は、社内スタッフが見守る小さなステージへ並んだ。',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'serious',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'serious',
      C: 'serious',
      D: 'serious',
    }),

    transition: 'fade',
    bgm: 'bgm_training',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_monthly_performance_02',
  },

  chapter01_monthly_performance_02: {
    id: 'chapter01_monthly_performance_02',
    speaker: 'A',
    text: 'よろしくお願いします。',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'serious',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'serious',
      C: 'serious',
      D: 'serious',
    }),

    transition: 'none',
    bgm: 'bgm_training',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_monthly_performance_03',
  },

  chapter01_monthly_performance_03: {
    id: 'chapter01_monthly_performance_03',
    speaker: 'ナレーション',
    text: '音楽が始まる。四人は、これまで繰り返してきた動きを一つずつつないでいった。',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'serious',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'serious',
      C: 'serious',
      D: 'serious',
    }),

    transition: 'none',
    bgm: 'bgm_training',
    uiMode: 'narration',
    effect: 'small-zoom',

    nextId: 'chapter01_monthly_performance_04',
  },

  chapter01_monthly_performance_04: {
    id: 'chapter01_monthly_performance_04',
    speaker: 'ナレーション',
    text: 'まだ動きには固さがあり、呼吸も完全にはそろっていない。それでも、誰も途中で止まらなかった。',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'serious',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'serious',
      C: 'serious',
      D: 'serious',
    }),

    transition: 'none',
    bgm: 'bgm_training',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_monthly_performance_05',
  },

  chapter01_monthly_performance_05: {
    id: 'chapter01_monthly_performance_05',
    speaker: 'ナレーション',
    text: '最後の動きを終える。短い静寂の後、社内スタッフから控えめな拍手が送られた。',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'soft',
      B: 'normal',
      C: 'soft',
      D: 'normal',
    }),

    transition: 'none',
    bgm: null,
    sfx: ['se_applause_small'],
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_monthly_performance_06',
  },

  chapter01_monthly_performance_06: {
    id: 'chapter01_monthly_performance_06',
    speaker: '企画責任者',
    text: '発表は以上だ。それでは、四月の活動を評価する。今月の結果は――',

    background: 'bg_mini_stage_day',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'serious',
      B: 'serious',
      C: 'serious',
      D: 'serious',
    }),

    transition: 'fade',
    bgm: null,
    uiMode: 'dialogue',
    effect: 'none',

    nextId: null,
  },
} satisfies ScenarioMap

export const chapter01MonthEndEpilogue = {
  chapter01_month_end_epilogue_01: {
    id: 'chapter01_month_end_epilogue_01',
    speaker: 'ナレーション',
    text: '発表と評価を終えた頃には、事務所の外はすっかり暗くなっていた。',

    background: 'bg_office_night',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'fade',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_02',
  },

  chapter01_month_end_epilogue_02: {
    id: 'chapter01_month_end_epilogue_02',
    speaker: 'C',
    text: 'ものすごく緊張しましたけど、終わってみると少し楽しかったですね。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'normal',
      C: 'soft',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_03',
  },

  chapter01_month_end_epilogue_03: {
    id: 'chapter01_month_end_epilogue_03',
    speaker: 'A',
    text: 'まだ課題はあります。でも、四人で最後までできました。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'soft',
      B: 'normal',
      C: 'normal',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_04',
  },

  chapter01_month_end_epilogue_04: {
    id: 'chapter01_month_end_epilogue_04',
    speaker: 'B',
    text: '……拍手、思っていたより近かった。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'soft',
      C: 'normal',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_05',
  },

  chapter01_month_end_epilogue_05: {
    id: 'chapter01_month_end_epilogue_05',
    speaker: 'D',
    text: '次は、もっとちゃんとできます。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'normal',
      C: 'normal',
      D: 'serious',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_06',
  },

  chapter01_month_end_epilogue_06: {
    id: 'chapter01_month_end_epilogue_06',
    speaker: 'C',
    text: 'では来月は、もっと大きな拍手を目指しましょう。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'normal',
      B: 'normal',
      C: 'soft',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_07',
  },

  chapter01_month_end_epilogue_07: {
    id: 'chapter01_month_end_epilogue_07',
    speaker: 'D',
    text: '急に話を大きくしないでください。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup({
      A: 'soft',
      B: 'soft',
      C: 'soft',
      D: 'normal',
    }),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'dialogue',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_08',
  },

  chapter01_month_end_epilogue_08: {
    id: 'chapter01_month_end_epilogue_08',
    speaker: 'ナレーション',
    text: 'こうして、四人の最初の一か月が終わった。',

    background: 'bg_office_night',
    character: 'ALL',
    expression: 'normal',
    characters: createFourMemberLineup(),

    transition: 'none',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    nextId: 'chapter01_month_end_epilogue_09',
  },

  chapter01_month_end_epilogue_09: {
    id: 'chapter01_month_end_epilogue_09',
    speaker: 'ナレーション',
    text: 'まだ同じ場所に立っただけ。それでも四人は、昨日までとは少し違っていた。',

    background: 'bg_office_night',
    character: 'NONE',
    expression: 'normal',
    characters: [],

    transition: 'fade',
    bgm: 'bgm_april_start',
    uiMode: 'narration',
    effect: 'none',

    // ここで4月終了、END、または結果画面終了処理へ移ります。
    nextId: null,
  },
} satisfies ScenarioMap