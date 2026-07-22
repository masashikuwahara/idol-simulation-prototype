import type {
  MemberId,
  MemberStatKey,
  UnitStatKey,
} from '~/types/game'

import type {
  ExpressionId,
  LegacyCharacterId,
  ScenePresentation,
} from '~/types/presentation'

export type D01ChoiceId =
  | 'teach_now'
  | 'watch_quietly'
  | 'adjust_tomorrow'
  | 'practice_together'
  | 'respect_independence'
  | 'stop_for_today'

export type D01Speaker =
  | 'ナレーション'
  | 'ダンス講師'
  | '担当マネージャー'
  | 'A'
  | 'B'
  | 'C'
  | 'D'

export type D01DialogueLine = ScenePresentation & {
  speaker: D01Speaker
  text: string

  /**
   * 既存画面との互換用。
   */
  character?: LegacyCharacterId
  expression?: ExpressionId
}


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