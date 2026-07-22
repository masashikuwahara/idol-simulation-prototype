import type { MemberId } from '~/types/game'

/**
 * 4月試作版で使用する背景ID
 *
 * ファイル名とは分離して管理する。
 * 例：
 * ID: bg_lesson_room_day
 * file: bg_lesson_room_day_v01.webp
 */
export type BackgroundId =
  | 'title_kv_desktop'
  | 'title_kv_mobile'
  | 'bg_office_hallway_day'
  | 'bg_meeting_room_day'
  | 'bg_lesson_room_day'
  | 'bg_lesson_room_evening'
  | 'bg_lesson_room_night'
  | 'bg_lesson_room_entrance_night'
  | 'bg_office_night'
  | 'bg_mini_stage_day'

/**
 * 画面へ表示可能な立ち絵ID
 *
 * マネージャーはプレイヤー視点のため、
 * 現時点では立ち絵対象に含めない。
 */
export type SceneCharacterId =
  | MemberId
  | 'INSTRUCTOR'

/**
 * 既存データとの互換用
 *
 * character / expressionを使用している既存画面が
 * 新しいcharacters配列へ対応するまで残す。
 */
export type LegacyCharacterId =
  | SceneCharacterId
  | 'ALL'
  | 'MANAGER'
  | 'NONE'

export type CharacterPosition =
  | 'far-left'
  | 'left'
  | 'center'
  | 'right'
  | 'far-right'

export type ExpressionId =
  | 'normal'
  | 'serious'
  | 'frustrated'
  | 'tired'
  | 'soft'
  | 'defiant'

export type OutfitId =
  | 'base'

export type PoseId =
  | 'standing'

export type SceneCharacter = {
  id: SceneCharacterId
  position: CharacterPosition
  expression: ExpressionId
  outfit?: OutfitId
  pose?: PoseId
}

/**
 * シーン切り替え
 */
export type SceneTransition =
  | 'none'
  | 'fade'
  | 'fade-black'
  | 'crossfade'

/**
 * 会話ウィンドウなどの表示形式
 */
export type SceneUiMode =
  | 'dialogue'
  | 'narration'
  | 'choice'
  | 'result'

/**
 * 静止画へ加える軽い演出
 */
export type SceneEffect =
  | 'none'
  | 'chapter-card'
  | 'dim-background'
  | 'small-zoom'

export type BgmId =
  | 'bgm_title'
  | 'bgm_april_start'
  | 'bgm_training'
  | 'bgm_d01_night'
  | 'bgm_month_end'

export type SfxId =
  | 'se_ui_open'
  | 'se_ui_select'
  | 'se_ui_decide'
  | 'se_door_open'
  | 'se_door_close'
  | 'se_footsteps'
  | 'se_training_step'
  | 'se_training_end'
  | 'se_applause_small'
  | 'se_result'

/**
 * シナリオ・イベント共通の演出指定
 */
export type ScenePresentation = {
  /**
   * 背景ID
   */
  background?: BackgroundId

  /**
   * 複数立ち絵の表示指定
   *
   * 既存のcharacter / expressionから段階的に移行する。
   */
  characters?: SceneCharacter[]

  /**
   * シーン切り替え方法
   */
  transition?: SceneTransition

  /**
   * 再生するBGM。
   *
   * undefined:
   * 現在のBGMをそのまま継続
   *
   * null:
   * 現在のBGMを停止
   *
   * BgmId:
   * 指定したBGMへ切り替え
   */
  bgm?: BgmId | null

  /**
   * この行が表示されたときに再生する効果音
   */
  sfx?: SfxId[]

  /**
   * 会話画面の表示形式
   */
  uiMode?: SceneUiMode

  /**
   * 画面へ加える簡易演出
   */
  effect?: SceneEffect
}