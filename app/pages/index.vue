<script setup lang="ts">
const gameStore = useGameStore()

const {
  hasSaveData,
  savedAtLabel,
  loadGame,
  removeSave,
  refreshSaveStatus,
} = useGameSave()

const startNewGame = async () => {
  gameStore.startNewGame()

  await navigateTo('/game')
}

const continueGame = async () => {
  const loaded = loadGame()

  if (!loaded) {
    return
  }

  if (
    gameStore.flags.monthlyResultConfirmed
    && gameStore.monthlyEvaluationResult
  ) {
    await navigateTo('/result')

    return
  }

  await navigateTo('/game')
}

const deleteSaveData = () => {
  const confirmed = window.confirm(
    'セーブデータを削除しますか？',
  )

  if (!confirmed) {
    return
  }

  removeSave()
  gameStore.resetGame()
  refreshSaveStatus()
}

useHead({
  title: '育成シミュレーションゲーム｜プロトタイプ',
  meta: [
    {
      name: 'description',
      content:
        '新人4人組アイドルを育成するシミュレーションゲームのプロトタイプ版です。',
    },
  ],
})
</script>

<template>
  <main class="title-screen">
    <section class="title-panel">
      <p class="prototype-label">
        PROTOTYPE
      </p>

      <h1 class="game-title">
        育成シミュレーションゲーム
      </h1>

      <p class="game-subtitle">
        1年間限定ユニット育成プロジェクト
      </p>

      <div class="menu">
        <button
          type="button"
          class="menu-button menu-button-primary"
          @click="startNewGame"
        >
          はじめから
        </button>

        <button
          type="button"
          class="menu-button"
          :class="{
            'menu-button-secondary': hasSaveData,
            'menu-button-disabled': !hasSaveData,
          }"
          :disabled="!hasSaveData"
          @click="continueGame"
        >
          つづきから
        </button>
      </div>

      <p
        v-if="hasSaveData && savedAtLabel"
        class="save-information"
      >
        最終セーブ：{{ savedAtLabel }}
      </p>

      <button
        v-if="hasSaveData"
        type="button"
        class="delete-save-button"
        @click="deleteSaveData"
      >
        セーブデータを削除
      </button>

      <p class="version">
        Prototype v0.1
      </p>
    </section>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  color: #273142;
  background: #eef2f7;
}

.title-screen {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 24px;
  background:
    linear-gradient(
      135deg,
      rgba(224, 231, 255, 0.95),
      rgba(255, 241, 242, 0.95)
    );
}

.title-panel {
  width: min(100%, 680px);
  padding: 64px 40px 40px;
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 16px;
  box-shadow: 0 24px 60px rgba(51, 65, 85, 0.14);
}

.prototype-label {
  display: inline-block;
  margin: 0 0 20px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #64748b;
  background: #f1f5f9;
  border-radius: 4px;
}

.game-title {
  margin: 0;
  font-size: clamp(30px, 6vw, 52px);
  line-height: 1.3;
  letter-spacing: 0.04em;
}

.game-subtitle {
  margin: 18px 0 40px;
  font-size: 16px;
  color: #64748b;
}

.menu {
  display: grid;
  gap: 14px;
  width: min(100%, 340px);
  margin: 0 auto;
}

.menu-button {
  display: block;
  width: 100%;
  padding: 15px 24px;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  border: 0;
  border-radius: 6px;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background-color 160ms ease;
}

.menu-button-primary {
  color: #ffffff;
  background: #465c84;
  box-shadow: 0 8px 20px rgba(70, 92, 132, 0.22);
}

.menu-button-primary:hover {
  background: #35496d;
  box-shadow: 0 12px 24px rgba(70, 92, 132, 0.3);
  transform: translateY(-2px);
}

.menu-button-disabled {
  color: #94a3b8;
  cursor: not-allowed;
  background: #e2e8f0;
}

.version {
  margin: 36px 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.menu-button {
  display: block;
  width: 100%;
  padding: 15px 24px;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  border: 0;
  border-radius: 6px;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background-color 160ms ease;
}

.menu-button-primary {
  color: #ffffff;
  cursor: pointer;
  background: #465c84;
  box-shadow:
    0 8px 20px rgba(70, 92, 132, 0.22);
}

.menu-button-primary:hover {
  background: #35496d;
  box-shadow:
    0 12px 24px rgba(70, 92, 132, 0.3);
  transform: translateY(-2px);
}

.menu-button-secondary {
  color: #273142;
  cursor: pointer;
  background: #dce5f2;
  border: 1px solid #b8c4d4;
}

.menu-button-secondary:hover {
  background: #ffffff;
  box-shadow:
    0 8px 20px rgba(70, 92, 132, 0.15);
  transform: translateY(-2px);
}

.menu-button-disabled {
  color: #94a3b8;
  cursor: not-allowed;
  background: #e2e8f0;
}

.save-information {
  margin: 22px 0 0;
  font-size: 12px;
  color: #64748b;
}

.delete-save-button {
  padding: 7px 10px;
  margin-top: 12px;
  font: inherit;
  font-size: 12px;
  color: #64748b;
  cursor: pointer;
  background: transparent;
  border: 0;
  text-decoration: underline;
}

.delete-save-button:hover {
  color: #b91c1c;
}
</style>