import {
  bgmAssets,
  gameAssetConfig,
  sfxAssets,
} from '~/data/assetManifest'

import type {
  BgmId,
  PresentableLine,
  SfxId,
} from '~~/types/presentation'

let bgmElement: HTMLAudioElement | null = null

const activeSfxElements = new Set<HTMLAudioElement>()

export const useGameAudio = () => {
  const currentBgmId = useState<BgmId | null>(
    'game-audio-current-bgm',
    () => null,
  )

  const pendingBgmId = useState<BgmId | null>(
    'game-audio-pending-bgm',
    () => null,
  )

  const isUnlocked = useState<boolean>(
    'game-audio-unlocked',
    () => false,
  )

  const isMuted = useState<boolean>(
    'game-audio-muted',
    () => false,
  )

  const ensureBgmElement = (): HTMLAudioElement | null => {
    if (import.meta.server) {
      return null
    }

    if (!bgmElement) {
      bgmElement = new Audio()
      bgmElement.loop = true
      bgmElement.preload = 'auto'
    }

    return bgmElement
  }

  const unlockAudio = (): void => {
    isUnlocked.value = true

    if (pendingBgmId.value) {
      void playBgm(pendingBgmId.value)
    }
  }

  const playBgm = async (
    bgmId: BgmId,
  ): Promise<void> => {
    pendingBgmId.value = bgmId

    if (
      import.meta.server
      || !gameAssetConfig.audioEnabled
      || !isUnlocked.value
    ) {
      return
    }

    const audio = ensureBgmElement()

    if (!audio) {
      return
    }

    if (
      currentBgmId.value === bgmId
      && !audio.paused
    ) {
      pendingBgmId.value = null
      return
    }

    audio.pause()
    audio.currentTime = 0
    audio.src = bgmAssets[bgmId]
    audio.volume = isMuted.value ? 0 : 0.42

    try {
      await audio.play()

      currentBgmId.value = bgmId
      pendingBgmId.value = null
    }
    catch (error) {
      console.warn(
        `[game audio] BGMを再生できませんでした: ${bgmId}`,
        error,
      )
    }
  }

  const stopBgm = (): void => {
    pendingBgmId.value = null
    currentBgmId.value = null

    if (!bgmElement) {
      return
    }

    bgmElement.pause()
    bgmElement.currentTime = 0
    bgmElement.removeAttribute('src')
    bgmElement.load()
  }

  const playSfx = (
    sfxId: SfxId,
  ): void => {
    if (
      import.meta.server
      || !gameAssetConfig.audioEnabled
      || !isUnlocked.value
      || isMuted.value
    ) {
      return
    }

    const audio = new Audio(sfxAssets[sfxId])

    audio.preload = 'auto'
    audio.volume = 0.65

    activeSfxElements.add(audio)

    const dispose = () => {
      activeSfxElements.delete(audio)
    }

    audio.addEventListener(
      'ended',
      dispose,
      { once: true },
    )

    audio.addEventListener(
      'error',
      dispose,
      { once: true },
    )

    void audio.play().catch((error) => {
      dispose()

      console.warn(
        `[game audio] 効果音を再生できませんでした: ${sfxId}`,
        error,
      )
    })
  }

  const applySceneAudio = async (
    line: PresentableLine,
  ): Promise<void> => {
    if (line.bgm !== undefined) {
      if (line.bgm === null) {
        stopBgm()
      }
      else {
        await playBgm(line.bgm)
      }
    }

    line.sfx?.forEach((sfxId) => {
      playSfx(sfxId)
    })
  }

  const setMuted = (
    muted: boolean,
  ): void => {
    isMuted.value = muted

    if (bgmElement) {
      bgmElement.volume = muted ? 0 : 0.42
    }
  }

  const toggleMuted = (): void => {
    setMuted(!isMuted.value)
  }

  return {
    currentBgmId: readonly(currentBgmId),
    isMuted: readonly(isMuted),
    unlockAudio,
    playBgm,
    stopBgm,
    playSfx,
    applySceneAudio,
    setMuted,
    toggleMuted,
  }
}