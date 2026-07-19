<script setup lang="ts">
import { trainingActions } from '~/data/actions'
import { firstPolicies } from '~/data/policies'
import { d01Choices } from '~/data/scenarios/d01'

const gameStore = useGameStore()

const selectedPolicy = computed(() => {
  return firstPolicies.find(
    policy =>
      policy.id
      === gameStore.selectedFirstPolicyId,
  ) ?? null
})

const completedTraining = computed(() => {
  return trainingActions.find(
    action =>
      action.id
      === gameStore.lastTrainingAction?.actionId,
  ) ?? null
})

const selectedD01Choice = computed(() => {
  return d01Choices.find(
    choice =>
      choice.id
      === gameStore.selectedD01ChoiceId,
  ) ?? null
})

const replayApril = async () => {
  gameStore.startNewGame()

  await navigateTo('/game')
}

useHead({
  title:
    '4月結果｜育成シミュレーションゲーム',
})
</script>

<template>
  <main class="result-screen">
    <section
      v-if="gameStore.monthlyEvaluationResult"
      class="result-container"
    >
      <header class="result-header">
        <p>PROTOTYPE・APRIL RESULT</p>

        <h1>4月の活動結果</h1>

        <div class="grade">
          {{ gameStore.monthlyEvaluationResult.grade }}
        </div>

        <strong>
          評価スコア
          {{ gameStore.monthlyEvaluationResult.score }}
        </strong>
      </header>

      <section class="story-summary">
        <h2>
          {{ gameStore.monthlyEvaluationResult.title }}
        </h2>

        <p>
          {{ gameStore.monthlyEvaluationResult.summary }}
        </p>
      </section>

      <section class="choice-summary">
        <h2>今回の選択</h2>

        <dl>
          <div>
            <dt>最初の育成方針</dt>
            <dd>
              {{
                selectedPolicy?.name
                ?? '未選択'
              }}
            </dd>
          </div>

          <div>
            <dt>育成行動</dt>
            <dd>
              {{
                completedTraining?.name
                ?? '未実行'
              }}

              <span
                v-if="
                  gameStore.lastTrainingAction
                    ?.targetMemberId
                "
              >
                ／メンバー{{
                  gameStore.lastTrainingAction
                    .targetMemberId
                }}
              </span>
            </dd>
          </div>

          <div>
            <dt>Dへの対応</dt>
            <dd>
              {{
                selectedD01Choice?.label
                ?? '未選択'
              }}
            </dd>
          </div>
        </dl>
      </section>

      <section class="unit-summary">
        <h2>ユニット状況</h2>

        <div>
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
            <dd>
              {{ gameStore.unit.officeEvaluation }}
            </dd>
          </dl>

          <dl>
            <dt>D成長ポイント</dt>
            <dd>{{ gameStore.growthPoints.D }}</dd>
          </dl>
        </div>
      </section>

      <section class="prototype-message">
        <h2>4月プロトタイプ完了</h2>

        <p>
          会話、方針選択、育成行動、個別イベント、
          月末評価までの一連の流れが完了しました。
        </p>

        <p>
          別の選択をすると、パラメータや月末評価が
          変化する可能性があります。
        </p>
      </section>

      <div class="result-actions">
        <button
          type="button"
          class="replay-button"
          @click="replayApril"
        >
          別の選択で4月を再プレイ
        </button>

        <NuxtLink
          to="/"
          class="title-link"
        >
          タイトルへ戻る
        </NuxtLink>
      </div>
    </section>

    <section
      v-else
      class="empty-result"
    >
      <h1>結果データがありません</h1>

      <p>
        タイトル画面からゲームを開始してください。
      </p>

      <NuxtLink to="/">
        タイトルへ戻る
      </NuxtLink>
    </section>
  </main>
</template>

<style scoped>
:global(body) {
  margin: 0;
}

.result-screen {
  min-height: 100vh;
  padding: 40px 20px 70px;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  color: #e8edf5;
  background: #202938;
}

.result-container,
.empty-result {
  width: min(100%, 900px);
  margin: 0 auto;
}

.result-header {
  padding: 42px;
  text-align: center;
  background:
    linear-gradient(
      145deg,
      #465466,
      #2b3648
    );
  border: 1px solid #526076;
  border-radius: 10px;
}

.result-header > p {
  margin: 0 0 10px;
  font-size: 12px;
  letter-spacing: 0.16em;
  color: #cbd5e1;
}

.result-header h1 {
  margin: 0;
  font-size: clamp(30px, 6vw, 48px);
}

.grade {
  margin: 24px 0 10px;
  font-size: 110px;
  font-weight: 700;
  line-height: 1;
}

.result-header > strong {
  color: #cbd5e1;
}

.story-summary,
.choice-summary,
.unit-summary,
.prototype-message {
  padding: 28px;
  margin-top: 20px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.story-summary h2,
.choice-summary h2,
.unit-summary h2,
.prototype-message h2 {
  margin: 0 0 16px;
}

.story-summary p,
.prototype-message p {
  line-height: 1.9;
  color: #cbd5e1;
}

.choice-summary dl {
  margin: 0;
}

.choice-summary dl > div {
  padding: 15px 0;
  border-bottom: 1px solid #47546a;
}

.choice-summary dl > div:last-child {
  border-bottom: 0;
}

.choice-summary dt {
  margin-bottom: 7px;
  font-size: 13px;
  color: #aebbd0;
}

.choice-summary dd {
  margin: 0;
  font-weight: 700;
}

.unit-summary > div {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.unit-summary dl {
  padding: 16px;
  margin: 0;
  text-align: center;
  background: #354052;
  border-radius: 5px;
}

.unit-summary dt {
  margin-bottom: 8px;
  font-size: 12px;
  color: #aebbd0;
}

.unit-summary dd {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
}

.result-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 24px;
}

.replay-button,
.title-link {
  display: block;
  padding: 15px 20px;
  font: inherit;
  font-weight: 700;
  text-align: center;
  border-radius: 5px;
}

.replay-button {
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
  border: 0;
}

.title-link {
  color: #e8edf5;
  text-decoration: none;
  background: #354052;
  border: 1px solid #526076;
}

.empty-result {
  padding: 40px;
  text-align: center;
  background: #2b3648;
  border-radius: 8px;
}

.empty-result a {
  color: #ffffff;
}

@media (max-width: 700px) {
  .unit-summary > div {
    grid-template-columns: repeat(2, 1fr);
  }

  .result-actions {
    grid-template-columns: 1fr;
  }
}
</style>