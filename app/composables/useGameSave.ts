import {
  deleteGameSave,
  hasGameSave,
  readGameSave,
} from '~/utils/gameSave'

export const useGameSave = () => {
  const gameStore = useGameStore()

  const hasSaveData = ref(false)
  const savedAt = ref<string | null>(null)

  const refreshSaveStatus = () => {
    const saveData = readGameSave<
      typeof gameStore.$state
    >()

    hasSaveData.value = saveData !== null
    savedAt.value = saveData?.savedAt ?? null
  }

  const loadGame = (): boolean => {
    const saveData = readGameSave<
      typeof gameStore.$state
    >()

    if (!saveData) {
      refreshSaveStatus()

      return false
    }

    gameStore.$patch(saveData.state)

    refreshSaveStatus()

    return true
  }

  const removeSave = (): boolean => {
    const deleted = deleteGameSave()

    if (deleted) {
      hasSaveData.value = false
      savedAt.value = null
    }

    return deleted
  }

  const savedAtLabel = computed(() => {
    if (!savedAt.value) {
      return null
    }

    const date = new Date(savedAt.value)

    if (Number.isNaN(date.getTime())) {
      return null
    }

    return new Intl.DateTimeFormat('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  })

  onMounted(() => {
    refreshSaveStatus()
  })

  return {
    hasSaveData,
    savedAt,
    savedAtLabel,
    refreshSaveStatus,
    loadGame,
    removeSave,
    hasGameSave,
  }
}