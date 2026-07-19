import type { TrainingAction } from '~/types/game'

export const trainingActions: TrainingAction[] = [
  {
    id: 'performance_lesson',
    name: 'パフォーマンスレッスン',
    description: '歌唱とダンスの基礎を重点的に練習します。',
    targetType: 'member',
    effects: {
      targetMember: {
        performance: 4,
        fatigue: 5,
        mental: -1,
      },
    },
    effectLabels: [
      '対象メンバーのパフォーマンス +4',
      '対象メンバーの疲労 +5',
      '対象メンバーのメンタル -1',
    ],
  },
  {
    id: 'talk_lesson',
    name: 'トークレッスン',
    description: '自己紹介や受け答えの練習を行います。',
    targetType: 'member',
    effects: {
      targetMember: {
        talk: 4,
        fatigue: 3,
      },
    },
    effectLabels: [
      '対象メンバーのトーク +4',
      '対象メンバーの疲労 +3',
    ],
  },
  {
    id: 'expression_lesson',
    name: '表現力レッスン',
    description: '歌詞や振り付けに感情を込める練習を行います。',
    targetType: 'member',
    effects: {
      targetMember: {
        expression: 4,
        mental: 1,
        fatigue: 3,
      },
    },
    effectLabels: [
      '対象メンバーの表現力 +4',
      '対象メンバーのメンタル +1',
      '対象メンバーの疲労 +3',
    ],
  },
  {
    id: 'joint_practice',
    name: '合同練習',
    description: '4人全員でフォーメーションを確認します。',
    targetType: 'all',
    effects: {
      allMembers: {
        performance: 1,
        fatigue: 3,
      },
      unit: {
        bond: 4,
        officeEvaluation: 1,
      },
    },
    effectLabels: [
      '全員のパフォーマンス +1',
      '全員の疲労 +3',
      '結束 +4',
      '事務所評価 +1',
    ],
  },
  {
    id: 'individual_meeting',
    name: '個別面談',
    description: '一人と向き合い、現在の悩みや目標を確認します。',
    targetType: 'member',
    effects: {
      targetMember: {
        trust: 5,
        mental: 4,
        fatigue: -1,
      },
    },
    effectLabels: [
      '対象メンバーの信頼 +5',
      '対象メンバーのメンタル +4',
      '対象メンバーの疲労 -1',
    ],
  },
  {
    id: 'rest',
    name: '休養',
    description: '仕事と練習を休ませ、心身の回復を優先します。',
    targetType: 'member',
    effects: {
      targetMember: {
        fatigue: -10,
        mental: 5,
      },
    },
    effectLabels: [
      '対象メンバーの疲労 -10',
      '対象メンバーのメンタル +5',
    ],
  },
]