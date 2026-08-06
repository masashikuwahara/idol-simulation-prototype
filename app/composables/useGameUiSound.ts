export const useGameUiSound = () => {
  const {
    isMuted,
    unlockAudio,
    playSfx,
  } = useGameAudio()

  const playSelectSound = (
    enabled = true,
  ) => {
    if (
      !enabled
      || isMuted.value
    ) {
      return
    }

    unlockAudio()
    playSfx('se_ui_select')
  }

  const playDecisionSound = (
    enabled = true,
  ) => {
    if (
      !enabled
      || isMuted.value
    ) {
      return
    }

    unlockAudio()
    playSfx('se_ui_decide')
  }

  /**
   * マウスクリックによるfocusではなく、
   * キーボード操作のfocus時だけ選択音を鳴らします。
   */
  const playSelectSoundOnFocus = (
    event: FocusEvent,
    enabled = true,
  ) => {
    const target = event.currentTarget

    if (
      !(target instanceof HTMLElement)
      || !target.matches(':focus-visible')
    ) {
      return
    }

    playSelectSound(enabled)
  }

  return {
    playSelectSound,
    playDecisionSound,
    playSelectSoundOnFocus,
  }
}