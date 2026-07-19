import type {
  MemberState,
  UnitStats,
} from '~/types/game'

import type {
  MonthlyEvaluationGrade,
  MonthlyEvaluationResult,
} from '~/types/evaluation'

const calculateAverage = (
  values: number[],
): number => {
  if (values.length === 0) {
    return 0
  }

  const total = values.reduce(
    (sum, value) => sum + value,
    0,
  )

  return total / values.length
}

const getFatiguePenalty = (
  averageFatigue: number,
): number => {
  if (averageFatigue >= 80) {
    return 15
  }

  if (averageFatigue >= 60) {
    return 10
  }

  if (averageFatigue >= 40) {
    return 5
  }

  return 0
}

const getGrade = (
  score: number,
): MonthlyEvaluationGrade => {
  if (score >= 65) {
    return 'S'
  }

  if (score >= 55) {
    return 'A'
  }

  if (score >= 48) {
    return 'B'
  }

  return 'C'
}

const evaluationMessages: Record<
  MonthlyEvaluationGrade,
  {
    title: string
    summary: string
    effects: {
      popularity: number
      bond: number
      officeEvaluation: number
    }
  }
> = {
  S: {
    title: '期待を大きく上回る発表',
    summary:
      '結成直後とは思えない完成度を見せ、企画責任者と講師から高く評価されました。',
    effects: {
      popularity: 8,
      officeEvaluation: 6,
      bond: 2,
    },
  },

  A: {
    title: '今後を期待させる発表',
    summary:
      'それぞれに課題は残りましたが、4人の可能性を十分に感じさせる発表となりました。',
    effects: {
      popularity: 5,
      officeEvaluation: 4,
      bond: 1,
    },
  },

  B: {
    title: '課題と可能性が見えた発表',
    summary:
      '完成度はまだ高くありませんが、4人それぞれの個性と成長の兆しが確認されました。',
    effects: {
      popularity: 3,
      officeEvaluation: 2,
      bond: 0,
    },
  },

  C: {
    title: '多くの課題が残る発表',
    summary:
      '準備不足と連携の弱さが目立ちました。今後の育成方針を見直す必要があります。',
    effects: {
      popularity: 1,
      officeEvaluation: -2,
      bond: -2,
    },
  },
}

export const calculateMonthlyEvaluation = (
  members: MemberState[],
  unit: UnitStats,
): MonthlyEvaluationResult => {
  const averagePerformance = calculateAverage(
    members.map(
      member => member.stats.performance,
    ),
  )

  const averageMental = calculateAverage(
    members.map(
      member => member.stats.mental,
    ),
  )

  const averageFatigue = calculateAverage(
    members.map(
      member => member.stats.fatigue,
    ),
  )

  const fatiguePenalty = getFatiguePenalty(
    averageFatigue,
  )

  const rawScore =
    15
    + averagePerformance * 0.45
    + averageMental * 0.15
    + unit.bond * 0.15
    + unit.officeEvaluation * 0.15
    - fatiguePenalty

  const score = Math.min(
    100,
    Math.max(0, Math.round(rawScore)),
  )

  const grade = getGrade(score)
  const message = evaluationMessages[grade]

  return {
    grade,
    score,
    title: message.title,
    summary: message.summary,

    breakdown: {
      averagePerformance:
        Math.round(averagePerformance),
      averageMental:
        Math.round(averageMental),
      averageFatigue:
        Math.round(averageFatigue),
      bond: unit.bond,
      officeEvaluation:
        unit.officeEvaluation,
      fatiguePenalty,
    },

    effects: {
      ...message.effects,
    },
  }
}