import type {
  MemberStatKey,
  UnitStatKey,
} from '~/types/game'

export type D01ChoiceId =
  | 'teach_now'
  | 'watch_quietly'
  | 'adjust_tomorrow'

export interface EventDialogueLine {
  speaker: string
  text: string
  background: string
}

export interface D01ChoiceEffects {
  memberD?: Partial<Record<MemberStatKey, number>>
  unit?: Partial<Record<UnitStatKey, number>>
  growthPoint?: number
}

export interface D01Choice {
  id: D01ChoiceId
  label: string
  description: string
  managerMessage: string
  resultText: string
  effectLabels: string[]
  effects: D01ChoiceEffects
}