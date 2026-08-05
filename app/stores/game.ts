import { trainingActions } from '~/data/actions'
import { createInitialMembers } from '~/data/members'
import { firstPolicies } from '~/data/policies'
import {
  chapter01Intro,
  chapter01MonthEndIntro,
  chapter01MonthlyPerformance,
  chapter01MonthEndEpilogue,
} from '~/data/scenarios/chapter01'
import {
  d01Choices,
  d01IntroLines,
} from '~/data/scenarios/d01'

import {
  calculateMonthlyEvaluation,
} from '~/utils/monthlyEvaluation'

import type {
  MonthlyEvaluationResult,
} from '~/types/evaluation'

import type {
  D01ChoiceId,
} from '~/types/event'

import type {
  CompletedTrainingAction,
  MemberId,
  MemberStatKey,
  TrainingActionId,
  UnitStatKey,
  UnitStats,
} from '~/types/game'

import type {
  FirstPolicyId,
} from '~/types/policy'

const clampParameter = (value: number): number => {
  return Math.min(100, Math.max(0, value))
}

const createInitialUnitStats = (): UnitStats => ({
  popularity: 5,
  bond: 35,
  officeEvaluation: 20,
})

const parameterEntries = <Key extends string>(
  values: Partial<Record<Key, number>>,
): Array<[Key, number]> => {
  return Object.entries(values) as Array<[Key, number]>
}

const buildMonthlyEvaluationReasons = (
  result: MonthlyEvaluationResult,
  dPerformance: number,
): string[] => {
  const {
    averagePerformance,
    averageMental,
    averageFatigue,
    bond,
    officeEvaluation,
    fatiguePenalty,
  } = result.breakdown

  const reasons: string[] = []

  if (averagePerformance >= 55) {
    reasons.push(
      '4人の平均パフォーマンスは、発表を安定して成立させられる水準でした。',
    )
  } else if (averagePerformance >= 48) {
    reasons.push(
      '4人で発表を最後まで成立させましたが、技術面にはまだばらつきが残りました。',
    )
  } else {
    reasons.push(
      '基礎的なパフォーマンス力が不足し、発表の完成度に影響しました。',
    )
  }

  if (dPerformance >= 40) {
    reasons.push(
      'Dにも練習の成果が見られ、4人の中で役割を果たし始めています。',
    )
  } else {
    reasons.push(
      'Dの基礎力にはまだ不安があり、ユニット全体の課題として残りました。',
    )
  }

  if (fatiguePenalty > 0) {
    reasons.push(
      `疲労の蓄積により、評価へ${fatiguePenalty}点の減点が発生しました。`,
    )
  } else if (
    averageFatigue <= 20
    && averageMental >= 50
  ) {
    reasons.push(
      '大きな疲労や精神面の乱れがなく、落ち着いて発表に臨めました。',
    )
  } else if (averageMental < 45) {
    reasons.push(
      '精神面の不安定さが、一部のパフォーマンスに影響しました。',
    )
  } else {
    reasons.push(
      '体調面に大きな問題はありませんでしたが、余裕のある状態とはいえませんでした。',
    )
  }

  if (
    bond >= 40
    && officeEvaluation >= 25
  ) {
    reasons.push(
      '4人の連携と事務所からの期待の両方に、今後につながる兆しが見られました。',
    )
  } else if (bond >= 40) {
    reasons.push(
      '4人の連携は改善していますが、事務所からの評価はまだ十分ではありません。',
    )
  } else if (officeEvaluation >= 25) {
    reasons.push(
      '事務所から一定の評価を得ましたが、4人の連携には改善の余地があります。',
    )
  } else {
    reasons.push(
      '結束と事務所評価は、どちらもまだ発展途上の段階です。',
    )
  }

  return reasons
}

export const useGameStore = defineStore('game', {
  state: () => ({
    currentMonth: 4,

    currentSceneId: 'chapter01_intro',

    monthEndIntroSceneId:
      'chapter01_month_end_intro_01',
    
    monthlyPerformanceSceneId:
      'chapter01_monthly_performance_01',
    
    monthEndEpilogueSceneId:
      'chapter01_month_end_epilogue_01',

    members: createInitialMembers(),

    unit: createInitialUnitStats(),

    growthPoints: {
      A: 0,
      B: 0,
      C: 0,
      D: 0,
    } as Record<MemberId, number>,

    selectedFirstPolicyId: null as FirstPolicyId | null,

    lastTrainingAction: null as CompletedTrainingAction | null,

    d01SceneIndex: 0,

    d01ResultSceneIndex: 0,

    selectedD01ChoiceId: null as D01ChoiceId | null,

    monthlyEvaluationResult: null as MonthlyEvaluationResult | null,

    flags: {
      gameStarted: false,
      introCompleted: false,
      firstPolicySelected: false,
      trainingCompleted: false,
      trainingResultConfirmed: false,
      d01IntroCompleted: false,
      d01Completed: false,
      d01ResultConfirmed: false,
      monthEndIntroCompleted: false,
      monthlyPerformanceStarted: false,
      monthlyPerformanceCompleted: false,
      monthlyEvaluationCompleted: false,
      monthlyResultConfirmed: false,
      monthEndEpilogueCompleted: false,
    },
  }),

  getters: {
    currentMonthLabel: state => `${state.currentMonth}月`,

    currentDialogueLine: state => {
      return chapter01Intro[state.currentSceneId] ?? null
    },

    currentD01Line: state => {
      return d01IntroLines[state.d01SceneIndex] ?? null
    },

    currentMonthEndIntroLine: state => {
      return chapter01MonthEndIntro[
        state.monthEndIntroSceneId
      ] ?? null
    },

    currentMonthlyPerformanceLine: state => {
      return chapter01MonthlyPerformance[
        state.monthlyPerformanceSceneId
      ] ?? null
    },

    currentMonthEndEpilogueLine: state => {
      return chapter01MonthEndEpilogue[
        state.monthEndEpilogueSceneId
      ] ?? null
    },

    currentD01ResultLine: state => {
      const choice = d01Choices.find(
        item => item.id === state.selectedD01ChoiceId,
      )

      return (
        choice?.resultLines[state.d01ResultSceneIndex]
        ?? null
      )
    },

    averagePerformance: state => {
      const members = Object.values(state.members)

      const total = members.reduce(
        (sum, member) => sum + member.stats.performance,
        0,
      )

      return Math.round(total / members.length)
    },

    averageFatigue: state => {
      const members = Object.values(state.members)

      const total = members.reduce(
        (sum, member) => sum + member.stats.fatigue,
        0,
      )

      return Math.round(total / members.length)
    },

    averageTrust: state => {
      const members = Object.values(state.members)

      const total = members.reduce(
        (sum, member) => sum + member.stats.trust,
        0,
      )

      return Math.round(total / members.length)
    },
  },

  actions: {
    advanceDialogue() {
      const currentLine = chapter01Intro[this.currentSceneId]

      if (!currentLine) {
        this.flags.introCompleted = true
        return
      }

      if (currentLine.nextId) {
        this.currentSceneId = currentLine.nextId
        return
      }

      this.flags.introCompleted = true
    },

    confirmTrainingResult(): boolean {
      if (!this.flags.trainingCompleted) {
        return false
      }

      this.flags.trainingResultConfirmed = true

      return true
    },

    advanceD01Dialogue() {
      if (this.flags.d01IntroCompleted) {
        return
      }

      if (
        this.d01SceneIndex
        < d01IntroLines.length - 1
      ) {
        this.d01SceneIndex += 1
        return
      }

      this.flags.d01IntroCompleted = true
    },
    
    advanceD01ResultDialogue() {
      const selectedChoice = d01Choices.find(
        choice => choice.id === this.selectedD01ChoiceId,
      )

      if (!selectedChoice) {
        return
      }

      const lastIndex =
        selectedChoice.resultLines.length - 1

      if (this.d01ResultSceneIndex >= lastIndex) {
        this.flags.d01ResultDialogueCompleted = true

        return
      }

      this.d01ResultSceneIndex += 1
    },

    advanceMonthEndIntro() {
      if (
        !this.flags.d01ResultConfirmed
        || this.flags.monthEndIntroCompleted
      ) {
        return
      }

      const currentLine =
        chapter01MonthEndIntro[
          this.monthEndIntroSceneId
        ]

      if (!currentLine) {
        console.error(
          '月末導入シーンが見つかりません:',
          this.monthEndIntroSceneId,
        )

        this.monthEndIntroSceneId =
          'chapter01_month_end_intro_01'

        return
      }

      const nextId = currentLine.nextId

      if (!nextId) {
        this.flags.monthEndIntroCompleted = true
        return
      }

      const nextLine =
        chapter01MonthEndIntro[nextId]

      if (!nextLine) {
        console.error(
          '月末導入の遷移先が見つかりません:',
          nextId,
        )

        // 空白画面で停止させず、月末評価へ進めます。
        this.flags.monthEndIntroCompleted = false
        return
      }

      this.monthEndIntroSceneId = nextId
    },

    advanceMonthEndEpilogue(): boolean {
      if (
        !this.flags.monthlyResultConfirmed
        || this.flags.monthEndEpilogueCompleted
      ) {
        return false
      }

      const currentLine =
        chapter01MonthEndEpilogue[
          this.monthEndEpilogueSceneId
        ]

      if (!currentLine) {
        this.flags.monthEndEpilogueCompleted = true
        return true
      }

      if (currentLine.nextId) {
        this.monthEndEpilogueSceneId =
          currentLine.nextId

        return false
      }

      this.flags.monthEndEpilogueCompleted = false

      return true
    },

    executeD01Choice(
      choiceId: D01ChoiceId,
    ): boolean {
      if (
        !this.flags.d01IntroCompleted
        || this.flags.d01Completed
      ) {
        return false
      }

      const choice = d01Choices.find(
        item => item.id === choiceId,
      )

      if (!choice) {
        return false
      }

      if (choice.effects.memberD) {
        for (
          const [stat, amount]
          of parameterEntries<MemberStatKey>(
            choice.effects.memberD,
          )
        ) {
          this.changeMemberStat(
            'D',
            stat,
            amount,
          )
        }
      }

      if (choice.effects.unit) {
        for (
          const [stat, amount]
          of parameterEntries<UnitStatKey>(
            choice.effects.unit,
          )
        ) {
          this.changeUnitStat(
            stat,
            amount,
          )
        }
      }

      if (choice.effects.growthPoint) {
        this.addGrowthPoint(
          'D',
          choice.effects.growthPoint,
        )
      }

      this.selectedD01ChoiceId = choiceId
      this.flags.d01Completed = true

      return true
    },

    confirmD01Result(): boolean {
      if (
        !this.flags.d01Completed
        || !this.flags.d01ResultDialogueCompleted
      ) {
        return false
      }

      this.flags.d01ResultConfirmed = true

      return true
    },

    runMonthlyEvaluation(): boolean {
        if (
          !this.flags.monthEndIntroCompleted
          || !this.flags.monthlyPerformanceCompleted
          || this.flags.monthlyEvaluationCompleted
        ) {
          return false
        }

      const baseResult = calculateMonthlyEvaluation(
        Object.values(this.members),
        this.unit,
      )

      const result: MonthlyEvaluationResult = {
        ...baseResult,
        reasons: buildMonthlyEvaluationReasons(
          baseResult,
          this.members.D.stats.performance,
        ),
      }

      this.monthlyEvaluationResult = result

      this.changeUnitStat(
        'popularity',
        result.effects.popularity,
      )

      this.changeUnitStat(
        'bond',
        result.effects.bond,
      )

      this.changeUnitStat(
        'officeEvaluation',
        result.effects.officeEvaluation,
      )

      this.flags.monthlyEvaluationCompleted = true

      return true
    },

    startMonthlyPerformance(): boolean {
      if (
        !this.flags.monthEndIntroCompleted
        || this.flags.monthlyPerformanceStarted
        || this.flags.monthlyEvaluationCompleted
      ) {
        return false
      }

      this.flags.monthlyPerformanceStarted = true

      return true
    },

    advanceMonthlyPerformance(): boolean {
      if (
        !this.flags.monthlyPerformanceStarted
        || this.flags.monthlyPerformanceCompleted
      ) {
        return false
      }

      const currentLine =
        chapter01MonthlyPerformance[
          this.monthlyPerformanceSceneId
        ]

      if (!currentLine) {
        console.error(
          '月末発表シーンが見つかりません:',
          this.monthlyPerformanceSceneId,
        )

        return false
      }

      const nextId = currentLine.nextId

      if (nextId) {
        const nextLine =
          chapter01MonthlyPerformance[nextId]

        if (!nextLine) {
          console.error(
            '月末発表の遷移先が見つかりません:',
            nextId,
          )

          return false
        }

        this.monthlyPerformanceSceneId = nextId

        return false
      }

      this.flags.monthlyPerformanceCompleted = true

      return true
    },

    confirmMonthlyResult(): boolean {
      if (!this.flags.monthlyEvaluationCompleted) {
        return false
      }

      this.flags.monthlyResultConfirmed = true

      return true
    },

    executeFirstPolicy(
      policyId: FirstPolicyId,
    ): boolean {
      if (this.flags.firstPolicySelected) {
        return false
      }

      const policy = firstPolicies.find(
        item => item.id === policyId,
      )

      if (!policy) {
        return false
      }

      if (policy.effects.allMembers) {
        const memberIds = Object.keys(
          this.members,
        ) as MemberId[]

        for (const memberId of memberIds) {
          for (
            const [stat, amount]
            of parameterEntries<MemberStatKey>(
              policy.effects.allMembers,
            )
          ) {
            this.changeMemberStat(
              memberId,
              stat,
              amount,
            )
          }
        }
      }

      if (policy.effects.members) {
        const memberEffects = Object.entries(
          policy.effects.members,
        ) as Array<
          [
            MemberId,
            Partial<Record<MemberStatKey, number>>,
          ]
        >

        for (
          const [memberId, effects]
          of memberEffects
        ) {
          for (
            const [stat, amount]
            of parameterEntries<MemberStatKey>(
              effects,
            )
          ) {
            this.changeMemberStat(
              memberId,
              stat,
              amount,
            )
          }
        }
      }

      if (policy.effects.unit) {
        for (
          const [stat, amount]
          of parameterEntries<UnitStatKey>(
            policy.effects.unit,
          )
        ) {
          this.changeUnitStat(
            stat,
            amount,
          )
        }
      }

      this.selectedFirstPolicyId = policyId
      this.flags.firstPolicySelected = true

      return true
    },
    
    changeMemberStat(
      memberId: MemberId,
      stat: MemberStatKey,
      amount: number,
    ) {
      const currentValue = this.members[memberId].stats[stat]

      this.members[memberId].stats[stat] = clampParameter(
        currentValue + amount,
      )
    },

    changeUnitStat(
      stat: UnitStatKey,
      amount: number,
    ) {
      const currentValue = this.unit[stat]

      this.unit[stat] = clampParameter(
        currentValue + amount,
      )
    },

    addGrowthPoint(
      memberId: MemberId,
      amount = 1,
    ) {
      this.growthPoints[memberId] = Math.max(
        0,
        this.growthPoints[memberId] + amount,
      )
    },

    executeTrainingAction(
      actionId: TrainingActionId,
      targetMemberId: MemberId | null = null,
    ): boolean {
      if (this.flags.trainingCompleted) {
        return false
      }

      const action = trainingActions.find(
        item => item.id === actionId,
      )

      if (!action) {
        return false
      }

      if (
        action.targetType === 'member'
        && targetMemberId === null
      ) {
        return false
      }

      if (
        action.effects.targetMember
        && targetMemberId !== null
      ) {
        for (
          const [stat, amount]
          of parameterEntries<MemberStatKey>(
            action.effects.targetMember,
          )
        ) {
          this.changeMemberStat(
            targetMemberId,
            stat,
            amount,
          )
        }
      }

      if (action.effects.allMembers) {
        const memberIds = Object.keys(
          this.members,
        ) as MemberId[]

        for (const memberId of memberIds) {
          for (
            const [stat, amount]
            of parameterEntries<MemberStatKey>(
              action.effects.allMembers,
            )
          ) {
            this.changeMemberStat(
              memberId,
              stat,
              amount,
            )
          }
        }
      }

      if (action.effects.unit) {
        for (
          const [stat, amount]
          of parameterEntries<UnitStatKey>(
            action.effects.unit,
          )
        ) {
          this.changeUnitStat(
            stat,
            amount,
          )
        }
      }

      this.lastTrainingAction = {
        actionId,
        targetMemberId:
          action.targetType === 'member'
            ? targetMemberId
            : null,
      }

      this.flags.trainingCompleted = true

      return true
    },

    startNewGame() {
      this.resetGame()
      this.flags.gameStarted = true
    },

    resetGame() {
      this.currentMonth = 4
      this.currentSceneId = 'chapter01_intro'

      this.monthlyPerformanceSceneId =
        'chapter01_monthly_performance_01'

      this.flags.monthlyPerformanceStarted = false
      this.flags.monthlyPerformanceCompleted = false

      this.members = createInitialMembers()
      this.unit = createInitialUnitStats()

      this.growthPoints = {
        A: 0,
        B: 0,
        C: 0,
        D: 0,
      }
      this.d01ResultSceneIndex = 0

      this.selectedFirstPolicyId = null
      this.lastTrainingAction = null
      this.d01SceneIndex = 0
      this.selectedD01ChoiceId = null
      this.monthlyEvaluationResult = null

      this.monthEndIntroSceneId =
        'chapter01_month_end_intro_01'

      this.monthEndEpilogueSceneId =
        'chapter01_month_end_epilogue_01'

      this.flags = {
        gameStarted: false,
        introCompleted: false,
        firstPolicySelected: false,
        trainingCompleted: false,
        trainingResultConfirmed: false,
        d01IntroCompleted: false,
        d01Completed: false,
        d01ResultDialogueCompleted: false,
        d01ResultConfirmed: false,

        monthEndIntroCompleted: false,

        monthlyEvaluationCompleted: false,
        monthlyResultConfirmed: false,

        monthEndEpilogueCompleted: false,
      }
    },
  },
})