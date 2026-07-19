export type MemberId = 'A' | 'B' | 'C' | 'D'

export interface MemberStats {
  performance: number
  talk: number
  expression: number
  mental: number
  fatigue: number
  trust: number
}

export type MemberStatKey = keyof MemberStats

export interface MemberState {
  id: MemberId
  name: string
  role: string
  stats: MemberStats
}

export interface UnitStats {
  popularity: number
  bond: number
  officeEvaluation: number
}

export type UnitStatKey = keyof UnitStats

export type TrainingActionId =
  | 'performance_lesson'
  | 'talk_lesson'
  | 'expression_lesson'
  | 'joint_practice'
  | 'individual_meeting'
  | 'rest'

export type TrainingTargetType = 'member' | 'all'

export interface TrainingActionEffects {
  targetMember?: Partial<Record<MemberStatKey, number>>
  allMembers?: Partial<Record<MemberStatKey, number>>
  unit?: Partial<Record<UnitStatKey, number>>
}

export interface TrainingAction {
  id: TrainingActionId
  name: string
  description: string
  targetType: TrainingTargetType
  effects: TrainingActionEffects
  effectLabels: string[]
}

export interface CompletedTrainingAction {
  actionId: TrainingActionId
  targetMemberId: MemberId | null
}