import type {
  ExpressionId,
  LegacyCharacterId,
  ScenePresentation,
  BackgroundId,
} from '~/types/presentation'

export type ScenarioSpeaker =
  | 'ナレーション'
  | '企画責任者'
  | '講師'
  | 'マネージャー'
  | 'A'
  | 'B'
  | 'C'
  | 'D'

export type ScenarioLine = ScenePresentation & {
  speaker: ScenarioSpeaker
  text: string
  nextId?: string

  /**
   * 既存画面との互換用。
   * CharacterLayerがcharacters配列へ対応した後に削除予定。
   */
  character?: LegacyCharacterId
  expression?: ExpressionId
}

export type ScenarioMap = Record<string, ScenarioLine>

export interface DialogueLine {
  id: string
  speaker: string
  text: string
  background: BackgroundId
  nextId: string | null
}