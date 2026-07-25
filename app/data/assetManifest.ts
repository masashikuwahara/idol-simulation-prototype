import type {
  BackgroundId,
  BgmId,
  SceneCharacter,
  SceneCharacterId,
  SfxId,
} from '~~/types/presentation'

export type BackgroundAsset = {
  src: string
  focalPoint: string
  fallbackLabel: string
}

export const gameAssetConfig = {
  /**
   * 正式素材を配置するまではfalse。
   * falseの場合は仮の背景・立ち絵を表示する。
   */
  backgroundsEnabled: true,
  charactersEnabled: true,
  audioEnabled: false,
} as const

export const backgroundAssets: Record<
  BackgroundId,
  BackgroundAsset
> = {
  title_kv_desktop: {
    src: '/game/images/title/title_kv_desktop_v01.webp',
    focalPoint: '50% 50%',
    fallbackLabel: 'TITLE / DESKTOP',
  },

  title_kv_mobile: {
    src: '/game/images/title/title_kv_mobile_v01.webp',
    focalPoint: '50% 50%',
    fallbackLabel: 'TITLE / MOBILE',
  },

  bg_office_hallway_day: {
    src: '/game/images/backgrounds/office/bg_office_hallway_day_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: '芸能事務所の廊下・昼',
  },

  bg_meeting_room_day: {
    src: '/game/images/backgrounds/meeting-room/bg_meeting_room_day_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: '会議室・昼',
  },

  bg_lesson_room_day: {
    src: '/game/images/backgrounds/lesson-room/bg_lesson_room_day_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: 'レッスン室・昼',
  },

  bg_lesson_room_evening: {
    src: '/game/images/backgrounds/lesson-room/bg_lesson_room_evening_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: 'レッスン室・夕方',
  },

  bg_lesson_room_night: {
    src: '/game/images/backgrounds/lesson-room/bg_lesson_room_night_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: 'レッスン室・夜',
  },

  bg_lesson_room_entrance_night: {
    src: '/game/images/backgrounds/lesson-room/bg_lesson_room_entrance_night_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: 'レッスン室前・夜',
  },

  bg_office_night: {
    src: '/game/images/backgrounds/office/bg_office_night_v01.webp',
    focalPoint: '50% 48%',
    fallbackLabel: '芸能事務所・夜',
  },

  bg_mini_stage_day: {
    src: '/game/images/backgrounds/stage/bg_mini_stage_day_v01.webp',
    focalPoint: '50% 45%',
    fallbackLabel: '社内ミニ発表ステージ',
  },
}

export const characterAccentColors: Record<
  SceneCharacterId,
  string
> = {
  A: '#b58c78',
  B: '#8582ae',
  C: '#79967e',
  D: '#c87885',
  INSTRUCTOR: '#6b7280',
}

const availableCharacterExpressions: Partial<
  Record<
    SceneCharacterId,
    readonly SceneCharacter['expression'][]
  >
> = {
  A: ['normal'],
  B: ['normal'],
  C: ['normal'],
  D: [
    'normal',
    'serious',
    'frustrated',
    'tired',
    'defiant',
    'soft',
  ],
}

export const getCharacterSpritePath = (
  character: SceneCharacter,
): string => {
  const outfit = character.outfit ?? 'base'
  const pose = character.pose ?? 'standing'
  const id = character.id.toLowerCase()

  if (character.id === 'INSTRUCTOR') {
    return [
      '/game/images/characters/staff/instructor',
      outfit,
      `chr_instructor_${outfit}_${pose}_${character.expression}_v01.webp`,
    ].join('/')
  }

  const requestedExpression =
    character.expression ?? 'normal'

  const supportedExpressions =
    availableCharacterExpressions[character.id]
    ?? ['normal']

  const availableExpression =
    supportedExpressions.includes(requestedExpression)
      ? requestedExpression
      : 'normal'

  return [
    `/game/images/characters/${id}`,
    outfit,
    `chr_${id}_${outfit}_${pose}_${availableExpression}_v01.webp`,
  ].join('/')
}

export const bgmAssets: Record<BgmId, string> = {
  bgm_title: '/game/audio/bgm/bgm_title.mp3',
  bgm_april_start: '/game/audio/bgm/bgm_april_start.mp3',
  bgm_training: '/game/audio/bgm/bgm_training.mp3',
  bgm_d01_night: '/game/audio/bgm/bgm_d01_night.mp3',
  bgm_month_end: '/game/audio/bgm/bgm_month_end.mp3',
}

export const sfxAssets: Record<SfxId, string> = {
  se_ui_open: '/game/audio/sfx/se_ui_open.mp3',
  se_ui_select: '/game/audio/sfx/se_ui_select.mp3',
  se_ui_decide: '/game/audio/sfx/se_ui_decide.mp3',
  se_door_open: '/game/audio/sfx/se_door_open.mp3',
  se_door_close: '/game/audio/sfx/se_door_close.mp3',
  se_footsteps: '/game/audio/sfx/se_footsteps.mp3',
  se_training_step: '/game/audio/sfx/se_training_step.mp3',
  se_training_end: '/game/audio/sfx/se_training_end.mp3',
  se_applause_small: '/game/audio/sfx/se_applause_small.mp3',
  se_result: '/game/audio/sfx/se_result.mp3',
}