<script setup lang="ts">
const gameStore = useGameStore()

const currentLine = computed(() => {
  return gameStore.currentMonthEndEpilogueLine
})

const isLastLine = computed(() => {
  return currentLine.value?.nextId === null
})

const advanceDialogue = async () => {
  const completed =
    gameStore.advanceMonthEndEpilogue()

  if (!completed) {
    return
  }

  await navigateTo('/result')
}
</script>

<template>
  <section
    v-if="currentLine"
    class="event-panel"
  >
    <header class="event-header">
      <p>4月・エピローグ</p>

      <h2>最初の一か月を終えて</h2>
    </header>

    <GameDialogueScene
      :line="currentLine"
      :line-key="
        `month-end-epilogue-${gameStore.monthEndEpilogueSceneId}`
      "
    >
      <div class="dialogue-box">
        <p class="speaker-name">
          {{ currentLine.speaker }}
        </p>

        <p class="dialogue-text">
          {{ currentLine.text }}
        </p>

        <button
          type="button"
          class="next-button"
          @click="advanceDialogue"
        >
          {{
            isLastLine
              ? '4月の結果を見る'
              : '次へ'
          }}
        </button>
      </div>
    </GameDialogueScene>
  </section>
</template>

<style scoped>
.event-panel {
  overflow: hidden;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.event-header {
  padding: 22px 26px;
  background: #202938;
  border-bottom: 1px solid #47546a;
}

.event-header p {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: 700;
  color: #aebbd0;
}

.event-header h2 {
  margin: 0;
  font-size: 27px;
}

.dialogue-box {
  position: relative;
  min-height: 190px;
  padding: 26px 28px 70px;
  background: rgba(26, 34, 47, 0.97);
  border-top: 1px solid #627189;
}

.speaker-name {
  display: inline-block;
  padding: 6px 12px;
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 700;
  color: #202938;
  background: #dce5f2;
  border-radius: 4px;
}

.dialogue-text {
  margin: 0;
  font-size: 17px;
  line-height: 1.9;
}

.next-button {
  position: absolute;
  right: 24px;
  bottom: 20px;
  min-width: 120px;
  padding: 11px 20px;
  font: inherit;
  font-weight: 700;
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
  border: 0;
  border-radius: 5px;
}
</style>