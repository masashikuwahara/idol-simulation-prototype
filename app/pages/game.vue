<script setup lang="ts">
import type { MemberId } from '~/types/game'

const gameStore = useGameStore()

const memberOrder: MemberId[] = [
  'A',
  'B',
  'C',
  'D',
]

useHead({
  title: 'ゲーム画面｜育成シミュレーションゲーム',
})
</script>

<template>
  <main class="game-screen">
    <div class="game-container">
      <header class="chapter-header">
        <div>
          <p class="chapter-label">
            第1章・{{ gameStore.currentMonthLabel }}
          </p>

          <h1>
            はじまりは、四人とも知らない場所
          </h1>
        </div>

        <NuxtLink
          to="/"
          class="back-link"
        >
          タイトルへ戻る
        </NuxtLink>
      </header>

      <GameDialogueBox
        v-if="!gameStore.flags.introCompleted"
      />

      <GameFirstPolicyPanel
        v-else-if="!gameStore.flags.firstPolicySelected"
      />

      <template
        v-else-if="!gameStore.flags.trainingResultConfirmed"
      >
        <section class="unit-panel">
          <h2>ユニット状況</h2>

          <div class="unit-stats">
            <dl>
              <dt>人気</dt>
              <dd>{{ gameStore.unit.popularity }}</dd>
            </dl>

            <dl>
              <dt>結束</dt>
              <dd>{{ gameStore.unit.bond }}</dd>
            </dl>

            <dl>
              <dt>事務所評価</dt>
              <dd>{{ gameStore.unit.officeEvaluation }}</dd>
            </dl>
          </div>
        </section>

        <section class="member-section">
          <h2>メンバー状況</h2>

          <div class="member-grid">
            <article
              v-for="memberId in memberOrder"
              :key="memberId"
              class="member-card"
            >
              <header class="member-header">
                <div class="member-symbol">
                  {{ memberId }}
                </div>

                <div>
                  <h3>
                    メンバー{{ gameStore.members[memberId].name }}
                  </h3>

                  <p>
                    {{ gameStore.members[memberId].role }}
                  </p>
                </div>
              </header>

              <dl class="parameter-list">
                <div>
                  <dt>パフォーマンス</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.performance }}
                  </dd>
                </div>

                <div>
                  <dt>トーク</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.talk }}
                  </dd>
                </div>

                <div>
                  <dt>表現力</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.expression }}
                  </dd>
                </div>

                <div>
                  <dt>メンタル</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.mental }}
                  </dd>
                </div>

                <div>
                  <dt>疲労</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.fatigue }}
                  </dd>
                </div>

                <div>
                  <dt>信頼</dt>
                  <dd>
                    {{ gameStore.members[memberId].stats.trust }}
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        <GameTrainingActionPanel />

        <section class="summary-panel">
          <h2>全体平均</h2>

          <div class="summary-stats">
            <p>
              平均パフォーマンス
              <strong>{{ gameStore.averagePerformance }}</strong>
            </p>

            <p>
              平均疲労
              <strong>{{ gameStore.averageFatigue }}</strong>
            </p>

            <p>
              平均信頼
              <strong>{{ gameStore.averageTrust }}</strong>
            </p>
          </div>
        </section>
      </template>

      <GameD01EventPanel
        v-else-if="
          !gameStore.flags.d01ResultConfirmed
        "
      />

      <GameMonthEndIntroPanel
        v-else-if="
          !gameStore.flags.monthEndIntroCompleted
        "
      />

      <GameMonthlyEvaluationPanel
        v-else-if="
          !gameStore.flags.monthlyResultConfirmed
        "
      />

      <GameMonthEndEpiloguePanel
        v-else-if="
          !gameStore.flags.monthEndEpilogueCompleted
        "
      />
    </div>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
}

.game-screen {
  min-height: 100vh;
  padding: 32px 20px 64px;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  color: #e8edf5;
  background: #202938;
}

.game-container {
  width: min(100%, 1100px);
  margin: 0 auto;
}

.chapter-header {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 32px;
}

.chapter-label {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  color: #aebbd0;
}

h1 {
  margin: 0;
  font-size: clamp(26px, 5vw, 42px);
}

h2 {
  margin: 0 0 20px;
  font-size: 20px;
}

.back-link {
  flex-shrink: 0;
  padding: 10px 16px;
  font-size: 14px;
  color: #e8edf5;
  text-decoration: none;
  border: 1px solid #68758a;
  border-radius: 5px;
}

.back-link:hover {
  background: #354052;
}

.unit-panel,
.summary-panel {
  padding: 24px;
  margin-bottom: 28px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.unit-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.unit-stats dl {
  padding: 16px;
  margin: 0;
  text-align: center;
  background: #354052;
  border-radius: 5px;
}

.unit-stats dt {
  margin-bottom: 8px;
  font-size: 13px;
  color: #aebbd0;
}

.unit-stats dd {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
}

.member-section {
  margin-bottom: 28px;
}

.member-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.member-card {
  padding: 22px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.member-header {
  display: flex;
  gap: 14px;
  align-items: center;
  padding-bottom: 18px;
  border-bottom: 1px solid #47546a;
}

.member-symbol {
  display: grid;
  flex: 0 0 48px;
  height: 48px;
  place-items: center;
  font-size: 20px;
  font-weight: 700;
  color: #202938;
  background: #dce5f2;
  border-radius: 50%;
}

.member-header h3 {
  margin: 0 0 4px;
}

.member-header p {
  margin: 0;
  font-size: 13px;
  color: #aebbd0;
}

.parameter-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px 20px;
  margin: 18px 0 0;
}

.parameter-list div {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.parameter-list dt {
  font-size: 13px;
  color: #c2ccda;
}

.parameter-list dd {
  margin: 0;
  font-weight: 700;
}

.summary-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.summary-stats p {
  margin: 0;
  padding: 12px 16px;
  color: #c2ccda;
  background: #354052;
  border-radius: 5px;
}

.summary-stats strong {
  margin-left: 10px;
  color: #ffffff;
}

.next-step-panel {
  padding: 32px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.next-step-panel h2 {
  margin-top: 0;
}

@media (max-width: 720px) {
  .chapter-header {
    display: block;
  }

  .back-link {
    display: inline-block;
    margin-top: 20px;
  }

  .unit-stats,
  .member-grid {
    grid-template-columns: 1fr;
  }

  .parameter-list {
    grid-template-columns: 1fr;
  }
}
</style>