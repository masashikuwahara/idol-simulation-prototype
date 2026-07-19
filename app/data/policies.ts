import type { FirstPolicy } from '~/types/policy'

export const firstPolicies: FirstPolicy[] = [
  {
    id: 'team_balance',
    name: 'まずは4人の足並みをそろえる',
    description:
      '個人の成長よりも、4人が一緒に活動するための土台作りを優先します。',
    managerMessage:
      '今は誰かを前へ出すより、4人がお互いを知ることから始めよう。',
    effectLabels: [
      '全員の信頼 +1',
      '結束 +5',
      '事務所評価 -1',
    ],
    effects: {
      allMembers: {
        trust: 1,
      },
      unit: {
        bond: 5,
        officeEvaluation: -1,
      },
    },
  },

  {
    id: 'develop_strengths',
    name: 'それぞれの得意分野を伸ばす',
    description:
      '短期間で成果を出すため、現時点で評価されている個性を優先します。',
    managerMessage:
      '同じことをさせる必要はない。それぞれの得意なところから伸ばしていこう。',
    effectLabels: [
      '人気 +2',
      '事務所評価 +3',
      '結束 -1',
    ],
    effects: {
      unit: {
        popularity: 2,
        officeEvaluation: 3,
        bond: -1,
      },
    },
  },

  {
    id: 'support_d',
    name: '遅れているメンバーを重点的に支える',
    description:
      '現時点で基礎能力が低いDを支え、4人の能力差が広がることを防ぎます。',
    managerMessage:
      '最初から同じ速さで進めるとは思っていない。必要な人には時間を使う。',
    effectLabels: [
      'Dの信頼 +5',
      'Dのメンタル +3',
      '結束 +2',
      '事務所評価 -1',
    ],
    effects: {
      members: {
        D: {
          trust: 5,
          mental: 3,
        },
      },
      unit: {
        bond: 2,
        officeEvaluation: -1,
      },
    },
  },
]