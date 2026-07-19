import {
  readGameSave,
  writeGameSave,
} from '~/utils/gameSave'

export default defineNuxtPlugin(() => {
  const gameStore = useGameStore()

  const savedData = readGameSave<
    typeof gameStore.$state
  >()

  if (savedData) {
    gameStore.$patch(savedData.state)
  }

  gameStore.$subscribe(
    (_mutation, state) => {
      if (!state.flags.gameStarted) {
        return
      }

      writeGameSave(state)
    },
    {
      detached: true,
    },
  )
})