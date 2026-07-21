<script setup lang="ts">
import { gameSettings } from '~/data/gameSettings'
import {
  d01Choices,
  d01IntroLines,
} from '~/data/scenarios/d01'

import type {
  D01ChoiceId,
} from '~/types/event'

const gameStore = useGameStore()

const selectedChoiceId = ref<D01ChoiceId | null>(
  null,
)

const choiceDetailRef = ref<HTMLElement | null>(null)

watch(selectedChoiceId, async (choiceId) => {
  if (!choiceId || !import.meta.client) {
    return
  }

  await nextTick()

  const isMobile = window.matchMedia(
    '(max-width: 760px)',
  ).matches

  if (!isMobile) {
    return
  }

  choiceDetailRef.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
})

const isLastIntroLine = computed(() => {
  return (
    gameStore.d01SceneIndex
    === d01IntroLines.length - 1
  )
})

const currentLine = computed(() => {
  return gameStore.currentD01Line
})

const selectedChoice = computed(() => {
  const choiceId =
    gameStore.selectedD01ChoiceId
    ?? selectedChoiceId.value

  return d01Choices.find(
    choice => choice.id === choiceId,
  ) ?? null
})

const currentResultLine = computed(() => {
  return gameStore.currentD01ResultLine
})

const selectedResultLines = computed(() => {
  return selectedChoice.value?.resultLines ?? []
})

const isLastResultLine = computed(() => {
  return (
    gameStore.d01ResultSceneIndex
    === selectedResultLines.value.length - 1
  )
})

const advanceResultDialogue = () => {
  gameStore.advanceD01ResultDialogue()
}

const advanceDialogue = () => {
  gameStore.advanceD01Dialogue()
}

const decideChoice = () => {
  if (!selectedChoiceId.value) {
    return
  }

  gameStore.executeD01Choice(
    selectedChoiceId.value,
  )
}

const continueToMonthlyEvent = () => {
  gameStore.confirmD01Result()
}
</script>

<template>
  <section class="event-panel">
    <header class="event-header">
      <p>D個別イベント・D01</p>

      <h2>消灯後のステップ</h2>
    </header>

    <section
      v-if="
        !gameStore.flags.d01IntroCompleted
        && currentLine
      "
      class="dialogue-scene"
    >
      <div class="background-label">
        {{ currentLine.background }}
      </div>

      <div class="character-area">
        <div class="character-placeholder">
          {{
            currentLine.speaker === 'D'
              ? 'D'
              : 'SCENE'
          }}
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
          @click="advanceDialogue"
        >
          {{
            isLastIntroLine
              ? 'どう対応する？'
              : '次へ'
          }}
        </button>
      </div>
    </section>

    <section
      v-else-if="!gameStore.flags.d01Completed"
      class="choice-section"
    >
      <h3>Dへどのように対応しますか？</h3>

      <div class="choice-grid">
        <button
          v-for="choice in d01Choices"
          :key="choice.id"
          type="button"
          class="choice-card"
          :class="{
            'choice-card-selected':
              selectedChoiceId === choice.id,
          }"
          @click="selectedChoiceId = choice.id"
        >
          <strong>{{ choice.label }}</strong>

          <span>{{ choice.description }}</span>
        </button>
      </div>

      <section
        v-if="selectedChoice"
        ref="choiceDetailRef"
        class="choice-detail"
      >
        <p class="manager-label">
          担当マネージャー
        </p>

        <p class="manager-message">
          「{{ selectedChoice.managerMessage }}」
        </p>

        <template v-if="gameSettings.showDebugEffects">
          <h4>予想される変化</h4>

          <ul>
            <li
              v-for="effect in selectedChoice.effectLabels"
              :key="effect"
            >
              {{ effect }}
            </li>
          </ul>
        </template>

        <button
          type="button"
          class="decide-button"
          @click="decideChoice"
        >
          この対応を選ぶ
        </button>
      </section>
    </section>

    <section
      v-else-if="
        gameStore.flags.d01Completed
        && !gameStore.flags.d01ResultDialogueCompleted
        && currentResultLine
      "
      :key="`result-${gameStore.d01ResultSceneIndex}`"
      class="dialogue-scene"
      :class="{
        'dialogue-scene-fade':
          currentResultLine.transition === 'fade',
      }"
    >
      <div class="background-label">
        {{ currentResultLine.background }}
      </div>

      <div class="character-area">
        <div class="character-placeholder">
          {{
            currentResultLine.character === 'ALL'
              ? 'A B C D'
              : currentResultLine.character === 'NONE'
                ? 'SCENE'
                : currentResultLine.character
          }}

          <small v-if="currentResultLine.expression">
            {{ currentResultLine.expression }}
          </small>
        </div>
      </div>

      <div class="dialogue-box">
        <p class="speaker-name">
          {{ currentResultLine.speaker }}
        </p>

        <p class="dialogue-text">
          {{ currentResultLine.text }}
        </p>

        <button
          type="button"
          class="next-button"
          @click="advanceResultDialogue"
        >
          {{
            isLastResultLine
              ? '結果を確認する'
              : '次へ'
          }}
        </button>
      </div>
    </section>

    <section
      v-else-if="
        selectedChoice
        && gameStore.flags.d01ResultDialogueCompleted
      "
      class="result-section"
    >
      <p class="result-label">
        イベント結果
      </p>

      <h3>{{ selectedChoice.label }}</h3>

      <ul>
        <li
          v-for="effect in selectedChoice.effectLabels"
          :key="effect"
        >
          {{ effect }}
        </li>
      </ul>

      <div
        v-if="gameSettings.showDebugEffects"
        class="growth-point"
      >
        現在のD成長ポイント：
        <strong>
          {{ gameStore.growthPoints.D }}
        </strong>
      </div>

      <button
        type="button"
        class="decide-button"
        @click="continueToMonthlyEvent"
      >
        月末イベントへ進む
      </button>
    </section>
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

.dialogue-scene {
  position: relative;
  min-height: 590px;
  background:
    linear-gradient(
      180deg,
      rgba(34, 44, 59, 0.35),
      rgba(15, 23, 42, 0.9)
    ),
    #465466;
}

.background-label {
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 7px 11px;
  font-size: 12px;
  background: rgba(24, 32, 44, 0.8);
  border-radius: 4px;
}

.character-area {
  display: grid;
  min-height: 380px;
  place-items: center;
  padding: 60px 24px 20px;
}

.character-placeholder {
  display: grid;
  width: 175px;
  height: 290px;
  place-items: center;
  font-size: 30px;
  font-weight: 700;
  color: #718096;
  background: #dce5f2;
  border-radius: 90px 90px 16px 16px;
}

.dialogue-box {
  position: relative;
  min-height: 190px;
  padding: 26px 28px 70px;
  background: rgba(26, 34, 47, 0.97);
  border-top: 1px solid #627189;
}

.speaker-name,
.manager-label {
  display: inline-block;
  padding: 6px 12px;
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 700;
  color: #202938;
  background: #dce5f2;
  border-radius: 4px;
}

.dialogue-text,
.manager-message,
.result-text {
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

.choice-section,
.result-section {
  padding: 28px;
}

.choice-section h3,
.result-section h3 {
  margin: 0 0 22px;
}

.choice-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.choice-card {
  min-height: 170px;
  padding: 18px;
  font: inherit;
  color: #e8edf5;
  text-align: left;
  cursor: pointer;
  background: #354052;
  border: 1px solid #526076;
  border-radius: 6px;
}

.choice-card-selected {
  border-color: #ffffff;
  box-shadow:
    0 0 0 2px rgba(220, 229, 242, 0.18);
}

.choice-card strong,
.choice-card span {
  display: block;
}

.choice-card strong {
  margin-bottom: 10px;
}

.choice-card span {
  font-size: 13px;
  line-height: 1.8;
  color: #b9c5d6;
}

.choice-detail {
  padding: 22px;
  margin-top: 20px;
  background: #202938;
  border-radius: 6px;
  scroll-margin-top: 20px;
}

.choice-detail ul,
.result-section ul {
  padding-left: 22px;
  line-height: 1.8;
}

.decide-button {
  width: 100%;
  padding: 14px 20px;
  margin-top: 18px;
  font: inherit;
  font-weight: 700;
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
  border: 0;
  border-radius: 5px;
}

.growth-point {
  padding: 14px;
  margin-top: 20px;
  background: #354052;
  border-radius: 5px;
}

.result-label {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 700;
  color: #aebbd0;
}

.result-dialogue-list {
  display: grid;
  gap: 10px;
}

.result-dialogue-item {
  padding: 14px 16px;
  background: #202938;
  border: 1px solid #47546a;
  border-radius: 5px;
}

.result-dialogue-narration {
  background: #354052;
}

.result-speaker {
  margin: 0 0 7px;
  font-size: 12px;
  font-weight: 700;
  color: #aebbd0;
}

.result-dialogue-item .result-text {
  margin: 0;
}

.result-dialogue-narration .result-speaker {
  color: #96a4b8;
}

.dialogue-scene-fade {
  animation: scene-fade 400ms ease;
}

.character-placeholder small {
  display: block;
  margin-top: 10px;
  font-size: 12px;
  font-weight: 400;
}

@keyframes scene-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@media (max-width: 760px) {
  .choice-grid {
    grid-template-columns: 1fr;
  }

  .choice-card {
    min-height: auto;
  }
}
</style>