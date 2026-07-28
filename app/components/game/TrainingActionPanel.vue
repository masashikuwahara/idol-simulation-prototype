<script setup lang="ts">
import { gameSettings } from '~/data/gameSettings'
import { trainingActions } from '~/data/actions'

import type {
  MemberId,
  TrainingActionId,
} from '~/types/game'

const gameStore = useGameStore()

const memberOrder: MemberId[] = [
  'A',
  'B',
  'C',
  'D',
]

const selectedActionId = ref<TrainingActionId | null>(null)
const selectedMemberId = ref<MemberId | null>(null)

const selectedAction = computed(() => {
  return trainingActions.find(
    action => action.id === selectedActionId.value,
  ) ?? null
})

const completedAction = computed(() => {
  if (!gameStore.lastTrainingAction) {
    return null
  }

  return trainingActions.find(
    action =>
      action.id === gameStore.lastTrainingAction?.actionId,
  ) ?? null
})

const canExecute = computed(() => {
  if (
    !selectedAction.value
    || gameStore.flags.trainingCompleted
  ) {
    return false
  }

  if (selectedAction.value.targetType === 'all') {
    return true
  }

  return selectedMemberId.value !== null
})

const selectionPanelRef =
  ref<HTMLElement | null>(null)

watch(selectedActionId, async (actionId) => {
  selectedMemberId.value = null

  if (!actionId || !import.meta.client) {
    return
  }

  await nextTick()

  const isMobile = window.matchMedia(
    '(max-width: 800px)',
  ).matches

  if (!isMobile) {
    return
  }

  selectionPanelRef.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
})

const executeTraining = () => {
  if (!selectedAction.value || !canExecute.value) {
    return
  }

  gameStore.executeTrainingAction(
    selectedAction.value.id,
    selectedMemberId.value,
  )
}

const resetTrainingTest = () => {
  gameStore.resetGame()
  selectedActionId.value = null
  selectedMemberId.value = null
}

const continueToD01 = () => {
  gameStore.confirmTrainingResult()
}

const { playSfx } = useGameAudio()

const selectAction = (
  actionId: TrainingActionId,
): void => {
  selectedActionId.value = actionId
  playSfx('se_ui_select')
}

const selectMember = (
  memberId: MemberId,
): void => {
  selectedMemberId.value = memberId
  playSfx('se_ui_select')
}
</script>

<template>
  <section class="training-panel">
    <header class="section-header">
      <div>
        <p class="section-label">
          4月・育成行動
        </p>

        <h2>今月の育成方針を選択</h2>
      </div>

      <p class="remaining-count">
        実行可能回数：
        {{ gameStore.flags.trainingCompleted ? 0 : 1 }}回
      </p>
    </header>

    <template v-if="!gameStore.flags.trainingCompleted">
      <div class="action-grid">
        <button
          v-for="action in trainingActions"
          :key="action.id"
          type="button"
          class="action-card"
          :class="{
            'action-card-selected':
              selectedActionId === action.id,
          }"
          @click="selectAction(action.id)"
        >
          <strong>{{ action.name }}</strong>

          <span>{{ action.description }}</span>
        </button>
      </div>

      <section
        v-if="selectedAction"
        ref="selectionPanelRef"
        class="selection-panel"
      >
        <h3>{{ selectedAction.name }}</h3>

        <p>{{ selectedAction.description }}</p>

        <ul
          v-if="gameSettings.showDebugEffects"
          class="effect-list debug-effect-list"
        >
          <li
            v-for="effect in selectedAction.effectLabels"
            :key="effect"
          >
            {{ effect }}
          </li>
        </ul>

        <div
          v-if="selectedAction.targetType === 'member'"
          class="target-section"
        >
          <h4>対象メンバーを選択</h4>

          <div class="target-grid">
            <button
              v-for="memberId in memberOrder"
              :key="memberId"
              type="button"
              class="target-button"
              :class="{
                'target-button-selected':
                  selectedMemberId === memberId,
              }"
              @click="selectMember(memberId)"
            >
              <strong>メンバー{{ memberId }}</strong>

              <span>
                {{ gameStore.members[memberId].role }}
              </span>
            </button>
          </div>
        </div>

        <p
          v-else
          class="all-member-notice"
        >
          この行動は4人全員が対象です。
        </p>

        <button
          type="button"
          class="execute-button"
          :disabled="!canExecute"
          @click="executeTraining"
        >
          この育成行動を実行する
        </button>
      </section>
    </template>

    <section
      v-else-if="completedAction"
      class="result-panel"
    >
      <p class="result-label">
        育成行動完了
      </p>

      <h3>{{ completedAction.name }}</h3>

      <p
        v-if="gameStore.lastTrainingAction?.targetMemberId"
        class="result-target"
      >
        対象：
        メンバー{{
          gameStore.lastTrainingAction.targetMemberId
        }}
      </p>

      <p
        v-else
        class="result-target"
      >
        対象：4人全員
      </p>

      <ul class="effect-list">
        <li
          v-for="effect in completedAction.effectLabels"
          :key="effect"
        >
          {{ effect }}
        </li>
      </ul>

      <p class="result-message">
        育成結果がメンバーとユニットの数値へ反映されました。
      </p>

      <div class="result-actions">
        <button
          type="button"
          class="continue-button"
          @click="continueToD01"
        >
          個別イベントへ進む
        </button>

        <button
          type="button"
          class="reset-button"
          @click="resetTrainingTest"
        >
          初期状態に戻して再テスト
        </button>
      </div>
    </section>
  </section>
</template>

<style scoped>
.training-panel {
  padding: 24px;
  margin-bottom: 28px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.section-header {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 22px;
}

.section-label {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: 700;
  color: #aebbd0;
}

.section-header h2 {
  margin: 0;
}

.remaining-count {
  flex-shrink: 0;
  margin: 0;
  padding: 8px 12px;
  font-size: 13px;
  color: #dce5f2;
  background: #354052;
  border-radius: 4px;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.action-card {
  min-height: 128px;
  padding: 18px;
  font: inherit;
  color: #e8edf5;
  text-align: left;
  cursor: pointer;
  background: #354052;
  border: 1px solid #526076;
  border-radius: 6px;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease,
    transform 150ms ease;
}

.action-card:hover {
  border-color: #aebbd0;
  transform: translateY(-2px);
}

.action-card-selected {
  border-color: #dce5f2;
  box-shadow: 0 0 0 2px rgba(220, 229, 242, 0.18);
}

.action-card strong,
.action-card span {
  display: block;
}

.action-card strong {
  margin-bottom: 9px;
  font-size: 15px;
}

.action-card span {
  font-size: 13px;
  line-height: 1.7;
  color: #b9c5d6;
}

.selection-panel,
.result-panel {
  padding: 22px;
  margin-top: 20px;
  background: #202938;
  border: 1px solid #526076;
  border-radius: 6px;
  scroll-margin-top: 20px;
}

.selection-panel h3,
.result-panel h3 {
  margin: 0 0 8px;
  font-size: 20px;
}

.selection-panel > p {
  color: #c2ccda;
}

.effect-list {
  padding-left: 22px;
  margin: 18px 0;
  color: #dce5f2;
}

.effect-list li + li {
  margin-top: 7px;
}

.target-section {
  padding-top: 18px;
  margin-top: 20px;
  border-top: 1px solid #47546a;
}

.target-section h4 {
  margin: 0 0 12px;
}

.target-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.target-button {
  padding: 14px 10px;
  font: inherit;
  color: #e8edf5;
  cursor: pointer;
  background: #354052;
  border: 1px solid #526076;
  border-radius: 5px;
}

.target-button strong,
.target-button span {
  display: block;
}

.target-button span {
  margin-top: 5px;
  font-size: 11px;
  line-height: 1.5;
  color: #aebbd0;
}

.target-button-selected {
  color: #202938;
  background: #dce5f2;
  border-color: #ffffff;
}

.target-button-selected span {
  color: #526076;
}

.all-member-notice {
  padding: 12px;
  margin-top: 18px;
  color: #dce5f2;
  background: #354052;
  border-radius: 4px;
}

.execute-button {
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
}

.execute-button:disabled {
  color: #8290a5;
  cursor: not-allowed;
  background: #47546a;
}

.result-label {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #aebbd0;
}

.result-target {
  color: #c2ccda;
}

.result-message {
  padding: 12px;
  color: #e8edf5;
  background: #354052;
  border-radius: 4px;
}

.result-actions {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}

.continue-button,
.reset-button {
  width: 100%;
  padding: 14px 20px;
  margin: 0;
  font: inherit;
  font-weight: 700;
  border: 0;
  border-radius: 5px;
}

.continue-button {
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
}

.continue-button:hover {
  background: #ffffff;
}

@media (max-width: 800px) {
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .target-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .section-header {
    display: block;
  }

  .remaining-count {
    display: inline-block;
    margin-top: 12px;
  }

  .action-grid,
  .target-grid {
    grid-template-columns: 1fr;
  }
}
</style>