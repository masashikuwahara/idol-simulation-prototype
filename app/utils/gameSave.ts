export const GAME_SAVE_KEY =
  'idol-simulation-prototype-save-v1'

const GAME_SAVE_VERSION = 1

export interface GameSavePayload<T> {
  version: number
  savedAt: string
  state: T
}

export const writeGameSave = <T>(
  state: T,
): boolean => {
  if (!import.meta.client) {
    return false
  }

  try {
    const payload: GameSavePayload<T> = {
      version: GAME_SAVE_VERSION,
      savedAt: new Date().toISOString(),
      state: JSON.parse(JSON.stringify(state)) as T,
    }

    localStorage.setItem(
      GAME_SAVE_KEY,
      JSON.stringify(payload),
    )

    return true
  }
  catch (error) {
    console.error(
      'セーブデータの保存に失敗しました。',
      error,
    )

    return false
  }
}

export const readGameSave = <T>():
  GameSavePayload<T> | null => {
  if (!import.meta.client) {
    return null
  }

  try {
    const savedData =
      localStorage.getItem(GAME_SAVE_KEY)

    if (!savedData) {
      return null
    }

    const payload = JSON.parse(
      savedData,
    ) as GameSavePayload<T>

    if (
      payload.version !== GAME_SAVE_VERSION
      || !payload.state
    ) {
      return null
    }

    return payload
  }
  catch (error) {
    console.error(
      'セーブデータの読み込みに失敗しました。',
      error,
    )

    return null
  }
}

export const hasGameSave = (): boolean => {
  return readGameSave() !== null
}

export const deleteGameSave = (): boolean => {
  if (!import.meta.client) {
    return false
  }

  try {
    localStorage.removeItem(GAME_SAVE_KEY)

    return true
  }
  catch (error) {
    console.error(
      'セーブデータの削除に失敗しました。',
      error,
    )

    return false
  }
}