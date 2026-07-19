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
  <section
    v-if="currentLine"
    class="dialogue-screen"
  >
    <div class="background-label">
      {{ currentLine.background }}
    </div>

    <div class="scene-area">
      <div class="character-placeholder">
        <span
          v-if="
            currentLine.speaker !== 'ナレーション'
              && currentLine.speaker !== '担当マネージャー'
          "
        >
          {{ currentLine.speaker }}
        </span>

        <span v-else>
          SCENE
        </span>
      </div>
    </div>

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
  </section>
</template>

<style scoped>
.dialogue-screen {
  position: relative;
  min-height: 620px;
  overflow: hidden;
  background:
    linear-gradient(
      180deg,
      rgba(46, 57, 75, 0.4),
      rgba(22, 29, 40, 0.94)
    ),
    #536174;
  border: 1px solid #526076;
  border-radius: 8px;
}

.background-label {
  position: absolute;
  top: 18px;
  left: 18px;
  z-index: 2;
  padding: 7px 11px;
  font-size: 12px;
  color: #dce5f2;
  background: rgba(24, 32, 44, 0.78);
  border-radius: 4px;
}

.scene-area {
  display: grid;
  min-height: 400px;
  place-items: center;
  padding: 64px 24px 24px;
}

.character-placeholder {
  display: grid;
  width: 180px;
  height: 300px;
  place-items: center;
  font-size: 30px;
  font-weight: 700;
  color: #718096;
  background:
    linear-gradient(
      160deg,
      rgba(255, 255, 255, 0.88),
      rgba(203, 213, 225, 0.88)
    );
  border: 2px solid rgba(255, 255, 255, 0.55);
  border-radius: 90px 90px 18px 18px;
  box-shadow: 0 22px 50px rgba(15, 23, 42, 0.3);
}

.dialogue-box {
  position: relative;
  min-height: 190px;
  padding: 28px 30px 70px;
  color: #eef2f7;
  background: rgba(26, 34, 47, 0.96);
  border-top: 1px solid #627189;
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

@media (max-width: 600px) {
  .dialogue-screen {
    min-height: 560px;
  }

  .scene-area {
    min-height: 340px;
  }

  .character-placeholder {
    width: 145px;
    height: 245px;
    font-size: 25px;
  }

  .dialogue-box {
    min-height: 210px;
    padding: 22px 20px 72px;
  }

  .dialogue-text {
    font-size: 16px;
  }

  .next-button {
    right: 18px;
  }
}
</style>