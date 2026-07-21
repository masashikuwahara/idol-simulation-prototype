import type {
  MemberId,
  MemberStatKey,
  UnitStatKey,
} from '~/types/game'

export type D01ChoiceId =
  | 'teach_now'
  | 'watch_quietly'
  | 'adjust_tomorrow'

export type EventVisualCharacter =
  | MemberId
  | 'ALL'
  | 'MANAGER'
  | 'INSTRUCTOR'
  | 'NONE'

export type EventExpression =
  | 'normal'
  | 'serious'
  | 'frustrated'
  | 'tired'
  | 'surprised'
  | 'soft'
  | 'defiant'

export interface EventDialogueLine {
  speaker: string
  text: string
  background: string
  character?: EventVisualCharacter
  expression?: EventExpression
  transition?: 'none' | 'fade'
}

export interface EventResultLine {
  speaker: string
  text: string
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
  resultLines: EventDialogueLine[]
  effectLabels: string[]
  effects: {
    memberD?: Partial<Record<MemberStatKey, number>>
    unit?: Partial<Record<UnitStatKey, number>>
    growthPoint?: number
  }
}