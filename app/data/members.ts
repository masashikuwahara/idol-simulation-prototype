import type {
  MemberId,
  MemberState,
} from '~/types/game'

export const createInitialMembers = (): Record<MemberId, MemberState> => ({
  A: {
    id: 'A',
    name: 'A',
    role: '長身のまとめ役',
    stats: {
      performance: 62,
      talk: 42,
      expression: 48,
      mental: 62,
      fatigue: 10,
      trust: 25,
    },
  },

  B: {
    id: 'B',
    name: 'B',
    role: '静かな才能型',
    stats: {
      performance: 58,
      talk: 30,
      expression: 68,
      mental: 50,
      fatigue: 10,
      trust: 20,
    },
  },

  C: {
    id: 'C',
    name: 'C',
    role: '上品なムードメーカー',
    stats: {
      performance: 43,
      talk: 65,
      expression: 52,
      mental: 54,
      fatigue: 10,
      trust: 25,
    },
  },

  D: {
    id: 'D',
    name: 'D',
    role: '反発型の晩成メンバー',
    stats: {
      performance: 30,
      talk: 46,
      expression: 38,
      mental: 45,
      fatigue: 10,
      trust: 20,
    },
  },
})