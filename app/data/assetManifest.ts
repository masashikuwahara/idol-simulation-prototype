import type {
  BackgroundAsset,
  BgmAsset,
  SfxAsset,
} from '~~/types/assets'

import type {
  BackgroundId,
  BgmId,
  SceneCharacter,
  SceneCharacterId,
  SfxId,
} from '~~/types/presentation'

// export type BackgroundAsset = {
//   src: string
//   focalPoint: string
//   fallbackLabel: string
// }

export type {
  BackgroundAsset,
  BgmAsset,
  SfxAsset,
} from '~~/types/assets'

export const gameAssetConfig = {
  /**
   * 正式素材を配置するまではfalse。
   * falseの場合は仮の背景・立ち絵を表示する。
   */
  backgroundsEnabled: true,
  charactersEnabled: true,
  audioEnabled: true,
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
  A: [
    'normal',
    'serious',
    'soft',
  ],
  B: [
    'normal',
    'serious',
    'soft',
  ],
  C: [
    'normal',
    'serious',
    'soft',
  ],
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

export const bgmAssets: Record<BgmId, BgmAsset> = {
  bgm_title: {
    src: '/game/audio/bgm/bgm_title_v01.mp3',
    volume: 0.35,
    loop: true,
    fadeInMs: 600,
    fadeOutMs: 800,
  },

  bgm_april_start: {
    src: '/game/audio/bgm/bgm_april_start_v01.mp3',
    volume: 0.35,
    loop: true,
    fadeInMs: 600,
    fadeOutMs: 800,
  },

  bgm_training: {
    src: '/game/audio/bgm/bgm_training_v01.mp3',
    volume: 0.34,
    loop: true,
    fadeInMs: 600,
    fadeOutMs: 800,
  },

  bgm_d01_night: {
    src: '/game/audio/bgm/bgm_d01_night_v01.mp3',
    volume: 0.32,
    loop: true,
    fadeInMs: 800,
    fadeOutMs: 800,
  },

  bgm_month_end: {
    src: '/game/audio/bgm/bgm_month_end_v01.mp3',
    volume: 0.35,
    loop: true,
    fadeInMs: 600,
    fadeOutMs: 800,
  },
}

export const sfxAssets: Record<SfxId, SfxAsset> = {
  se_ui_open: {
    src: '/game/audio/sfx/se_ui_open_v01.mp3',
    volume: 0.42,
    maxInstances: 1,
  },

  se_ui_select: {
    src: '/game/audio/sfx/se_ui_select_v01.mp3',
    volume: 0.80,
    maxInstances: 1,
  },

  se_ui_decide: {
    src: '/game/audio/sfx/se_ui_decide_v01.mp3',
    volume: 0.80,
    maxInstances: 1,
  },

  se_door_open: {
    src: '/game/audio/sfx/se_door_open_v01.mp3',
    volume: 0.75,
    maxInstances: 1,
  },

  se_door_close: {
    src: '/game/audio/sfx/se_door_close_v01.wav',
    volume: 0.55,
    maxInstances: 1,
  },

  se_footsteps: {
    src: '/game/audio/sfx/se_footsteps_v01.wav',
    volume: 0.95,
    maxInstances: 1,
  },

  se_training_step: {
    src: '/game/audio/sfx/se_training_step_v01.wav',
    volume: 0.95,
    maxInstances: 1,
  },

  se_training_end: {
    src: '/game/audio/sfx/se_training_end_v01.wav',
    volume: 0.5,
    maxInstances: 1,
  },

  se_applause_small: {
    src: '/game/audio/sfx/se_applause_small_v01.mp3',
    volume: 0.52,
    maxInstances: 1,
  },

  se_result: {
    src: '/game/audio/sfx/se_result_v01.mp3',
    volume: 0.52,
    maxInstances: 1,
  },
}