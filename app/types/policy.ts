import type {
  MemberId,
  MemberStatKey,
  UnitStatKey,
} from '~/types/game'

export type FirstPolicyId =
  | 'team_balance'
  | 'develop_strengths'
  | 'support_d'

export interface FirstPolicyEffects {
  allMembers?: Partial<Record<MemberStatKey, number>>

  members?: Partial<
    Record<
      MemberId,
      Partial<Record<MemberStatKey, number>>
    >
  >

  unit?: Partial<Record<UnitStatKey, number>>
}

export interface FirstPolicy {
  id: FirstPolicyId
  name: string
  description: string
  managerMessage: string
  effectLabels: string[]
  effects: FirstPolicyEffects
}