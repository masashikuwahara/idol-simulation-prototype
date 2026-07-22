<script setup lang="ts">
const gameStore = useGameStore()

const currentLine = computed(() => {
  return gameStore.currentDialogueLine
})

const isLastLine = computed(() => {
  return currentLine.value?.nextId === null
})

const advance = () => {
  gameStore.advanceDialogue()
}
</script>

<template>
  <GameDialogueScene
    v-if="currentLine"
    :line="currentLine"
    :line-key="gameStore.currentSceneId"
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
        @click="advance"
      >
        {{ isLastLine ? '育成へ進む' : '次へ' }}
      </button>
    </div>
  </GameDialogueScene>
</template>

<style scoped>
.dialogue-box {
  position: relative;
  min-height: 190px;
  padding: 28px 30px 70px;
  color: #eef2f7;
  background: rgba(26, 34, 47, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.42);
  border-radius: 12px;
  box-shadow:
    0 12px 32px rgba(15, 23, 42, 0.28);
  backdrop-filter: blur(8px);
}

.speaker-name {
  display: inline-block;
  min-width: 130px;
  padding: 7px 14px;
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
  color: #202938;
  background: #dce5f2;
  border-radius: 4px;
}

.dialogue-text {
  margin: 0;
  font-size: 18px;
  line-height: 2;
  letter-spacing: 0.02em;
}

.next-button {
  position: absolute;
  right: 26px;
  bottom: 22px;
  min-width: 120px;
  padding: 11px 20px;
  font: inherit;
  font-weight: 700;
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
  border: 0;
  border-radius: 5px;
  transition:
    transform 150ms ease,
    background-color 150ms ease;
}

.next-button:hover {
  background: #ffffff;
  transform: translateY(-2px);
}

@media (max-width: 767px) {
  .dialogue-box {
    min-height: 210px;
    padding: 22px 20px 72px;
    border-radius: 0 0 14px 14px;
  }

  .dialogue-text {
    font-size: 16px;
  }

  .next-button {
    right: 18px;
  }
}
</style>