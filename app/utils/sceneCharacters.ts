import type {
  ExpressionId,
  SceneCharacter,
} from '~/types/presentation'

type MemberExpressions = Partial<
  Record<'A' | 'B' | 'C' | 'D', ExpressionId>
>

export const createFourMemberLineup = (
  expressions: MemberExpressions = {},
): SceneCharacter[] => {
  return [
    {
      id: 'A',
      position: 'far-left',
      expression: expressions.A ?? 'normal',
      outfit: 'base',
      pose: 'standing',
    },
    {
      id: 'B',
      position: 'left',
      expression: expressions.B ?? 'normal',
      outfit: 'base',
      pose: 'standing',
    },
    {
      id: 'C',
      position: 'right',
      expression: expressions.C ?? 'normal',
      outfit: 'base',
      pose: 'standing',
    },
    {
      id: 'D',
      position: 'far-right',
      expression: expressions.D ?? 'normal',
      outfit: 'base',
      pose: 'standing',
    },
  ]
}

export const createSoloCharacter = (
  id: 'A' | 'B' | 'C' | 'D',
  expression: ExpressionId = 'normal',
): SceneCharacter[] => {
  return [
    {
      id,
      position: 'center',
      expression,
      outfit: 'base',
      pose: 'standing',
    },
  ]
}