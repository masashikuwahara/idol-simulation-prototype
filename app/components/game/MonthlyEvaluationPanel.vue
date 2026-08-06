<script setup lang="ts">
const gameStore = useGameStore()
const currentPerformanceLine = computed(() => {
  return gameStore.currentMonthlyPerformanceLine
})

const isLastPerformanceLine = computed(() => {
  return currentPerformanceLine.value?.nextId === null
})

const startEvaluation = () => {
  const started =
    gameStore.startMonthlyPerformance()

  if (!started) {
    return
  }

  playDecisionSound()
}

const advancePerformance = () => {
  const completed =
    gameStore.advanceMonthlyPerformance()

  if (!completed) {
    return
  }

  gameStore.runMonthlyEvaluation()

  const evaluated =
    gameStore.runMonthlyEvaluation()

  if (!evaluated) {
    console.error(
      '月末評価を実行できませんでした。',
      {
        monthEndIntroCompleted:
          gameStore.flags.monthEndIntroCompleted,

        monthlyPerformanceStarted:
          gameStore.flags.monthlyPerformanceStarted,

        monthlyPerformanceCompleted:
          gameStore.flags.monthlyPerformanceCompleted,

        monthlyEvaluationCompleted:
          gameStore.flags.monthlyEvaluationCompleted,
      },
    )
  }
}

const retryEvaluation = () => {
  gameStore.runMonthlyEvaluation()
}

const {
  playDecisionSound,
} = useGameUiSound()

const continueToEpilogue = () => {
  const confirmed =
    gameStore.confirmMonthlyResult()

  if (!confirmed) {
    return
  }

  playDecisionSound()
}

const selectTrainingAction = (
  actionId: TrainingActionId,
) => {
  if (
    selectedActionId.value === actionId
  ) {
    return
  }

  playSelectSound()
  selectedActionId.value = actionId
}

const executeTrainingAction = () => {
  if (!selectedActionId.value) {
    return
  }

  playDecisionSound()

  gameStore.executeTrainingAction(
    selectedActionId.value,
  )
}
</script>

<template>
  <section class="evaluation-panel">
    <header class="evaluation-header">
      <p>4月・月末イベント</p>

      <h2>初めての社内ミニ発表</h2>
    </header>

    <section
      v-if="
        !gameStore.flags.monthlyPerformanceStarted
      "
      class="evaluation-intro"
    >
      <div class="stage-placeholder">
        <span>OFFICE STAGE</span>
      </div>

      <div class="intro-content">
        <p>
          企画責任者と講師の前で、4人はこれまでの
          練習成果を披露します。
        </p>

        <p>
          現在の能力、メンタル、疲労、結束、
          事務所評価から発表結果が決まります。
        </p>

        <div class="current-summary">
          <dl>
            <dt>平均パフォーマンス</dt>
            <dd>
              {{ gameStore.averagePerformance }}
            </dd>
          </dl>

          <dl>
            <dt>平均疲労</dt>
            <dd>
              {{ gameStore.averageFatigue }}
            </dd>
          </dl>

          <dl>
            <dt>結束</dt>
            <dd>
              {{ gameStore.unit.bond }}
            </dd>
          </dl>

          <dl>
            <dt>事務所評価</dt>
            <dd>
              {{ gameStore.unit.officeEvaluation }}
            </dd>
          </dl>
        </div>

        <button
          type="button"
          class="primary-button"
          @click="startEvaluation"
        >
          ミニ発表を開始する
        </button>
      </div>
    </section>
    
    <!-- 2. ミニ発表会話 -->
    <GameDialogueScene
      v-else-if="
        gameStore.flags.monthlyPerformanceStarted
        && !gameStore.flags.monthlyPerformanceCompleted
        && currentPerformanceLine
      "
      :line="currentPerformanceLine"
      :line-key="
        `monthly-performance-${gameStore.monthlyPerformanceSceneId}`
      "
    >
      <div class="dialogue-box">
        <p class="speaker-name">
          {{ currentPerformanceLine.speaker }}
        </p>

        <p class="dialogue-text">
          {{ currentPerformanceLine.text }}
        </p>

        <button
          type="button"
          class="next-button"
          @click="advancePerformance"
        >
          {{
            isLastPerformanceLine
              ? '結果を確認する'
              : '次へ'
          }}
        </button>
      </div>
    </GameDialogueScene>

    <!-- 3. 評価結果 -->
    <section
      v-else-if="
        gameStore.flags.monthlyEvaluationCompleted
        && gameStore.monthlyEvaluationResult
      "
      class="evaluation-result"
    >
      <div class="grade-area">
        <p>MONTHLY EVALUATION</p>

        <strong>
          {{ gameStore.monthlyEvaluationResult.grade }}
        </strong>

        <span>
          SCORE
          {{ gameStore.monthlyEvaluationResult.score }}
        </span>
      </div>

      <div class="result-content">
        <h3>
          {{ gameStore.monthlyEvaluationResult.title }}
        </h3>

        <p class="result-summary">
          {{ gameStore.monthlyEvaluationResult.summary }}
        </p>

        <section
          v-if="
            gameStore.monthlyEvaluationResult
              .reasons?.length
          "
          class="reason-section"
        >
          <h4>今回の評価ポイント</h4>

          <ul>
            <li
              v-for="
                reason in
                gameStore.monthlyEvaluationResult.reasons
              "
              :key="reason"
            >
              {{ reason }}
            </li>
          </ul>
        </section>

        <section class="breakdown-section">
          <h4>評価内訳</h4>

          <div class="breakdown-grid">
            <dl>
              <dt>平均パフォーマンス</dt>
              <dd>
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.averagePerformance
                }}
              </dd>
            </dl>

            <dl>
              <dt>平均メンタル</dt>
              <dd>
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.averageMental
                }}
              </dd>
            </dl>

            <dl>
              <dt>平均疲労</dt>
              <dd>
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.averageFatigue
                }}
              </dd>
            </dl>

            <dl>
              <dt>疲労ペナルティ</dt>
              <dd>
                -
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.fatiguePenalty
                }}
              </dd>
            </dl>

            <dl>
              <dt>結束</dt>
              <dd>
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.bond
                }}
              </dd>
            </dl>

            <dl>
              <dt>事務所評価</dt>
              <dd>
                {{
                  gameStore.monthlyEvaluationResult
                    .breakdown.officeEvaluation
                }}
              </dd>
            </dl>
          </div>
        </section>

        <section class="effect-section">
          <h4>評価による変化</h4>

          <ul>
            <li>
              人気
              {{
                gameStore.monthlyEvaluationResult
                  .effects.popularity >= 0
                  ? '+'
                  : ''
              }}{{
                gameStore.monthlyEvaluationResult
                  .effects.popularity
              }}
            </li>

            <li>
              結束
              {{
                gameStore.monthlyEvaluationResult
                  .effects.bond >= 0
                  ? '+'
                  : ''
              }}{{
                gameStore.monthlyEvaluationResult
                  .effects.bond
              }}
            </li>

            <li>
              事務所評価
              {{
                gameStore.monthlyEvaluationResult
                  .effects.officeEvaluation >= 0
                  ? '+'
                  : ''
              }}{{
                gameStore.monthlyEvaluationResult
                  .effects.officeEvaluation
              }}
            </li>
          </ul>
        </section>

        <section class="updated-unit">
          <h4>現在のユニット状況</h4>

          <div>
            <span>
              人気
              <strong>
                {{ gameStore.unit.popularity }}
              </strong>
            </span>

            <span>
              結束
              <strong>
                {{ gameStore.unit.bond }}
              </strong>
            </span>

            <span>
              事務所評価
              <strong>
                {{ gameStore.unit.officeEvaluation }}
              </strong>
            </span>
          </div>
        </section>

        <button
          type="button"
          class="primary-button"
          @click="continueToEpilogue"
        >
          発表後へ進む
        </button>
      </div>
    </section>
    <!-- 4. 評価生成失敗時 -->
    <section
      v-else
      class="evaluation-fallback"
    >
      <p>
        評価結果を生成できませんでした。
      </p>

      <button
        type="button"
        class="primary-button"
        @click="retryEvaluation"
      >
        評価を再計算する
      </button>
    </section>
  </section>
</template>

<style scoped>
.evaluation-panel {
  overflow: hidden;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.evaluation-header {
  padding: 22px 28px;
  background: #202938;
  border-bottom: 1px solid #47546a;
}

.evaluation-header p {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: 700;
  color: #aebbd0;
}

.evaluation-header h2 {
  margin: 0;
  font-size: 27px;
}

.evaluation-intro {
  display: grid;
  grid-template-columns: minmax(260px, 0.9fr) 1.1fr;
  min-height: 480px;
}

.stage-placeholder {
  display: grid;
  place-items: center;
  min-height: 380px;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #cbd5e1;
  background:
    linear-gradient(
      180deg,
      rgba(30, 41, 59, 0.2),
      rgba(15, 23, 42, 0.9)
    ),
    #526076;
}

.intro-content,
.result-content {
  padding: 32px;
}

.intro-content > p {
  margin: 0 0 16px;
  line-height: 1.9;
  color: #cbd5e1;
}

.current-summary,
.breakdown-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 24px;
}

.current-summary dl,
.breakdown-grid dl {
  padding: 14px;
  margin: 0;
  background: #354052;
  border-radius: 5px;
}

.current-summary dt,
.breakdown-grid dt {
  margin-bottom: 7px;
  font-size: 12px;
  color: #aebbd0;
}

.current-summary dd,
.breakdown-grid dd {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}

.primary-button {
  width: 100%;
  padding: 14px 20px;
  margin-top: 26px;
  font: inherit;
  font-weight: 700;
  color: #202938;
  cursor: pointer;
  background: #dce5f2;
  border: 0;
  border-radius: 5px;
}

.primary-button:hover {
  background: #ffffff;
}

.evaluation-result {
  display: grid;
  grid-template-columns: 280px 1fr;
}

.grade-area {
  display: flex;
  min-height: 560px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      180deg,
      #465466,
      #202938
    );
}

.grade-area p {
  margin: 0 0 14px;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: #cbd5e1;
}

.grade-area strong {
  font-size: 128px;
  line-height: 1;
}

.grade-area span {
  margin-top: 16px;
  font-size: 14px;
  font-weight: 700;
  color: #cbd5e1;
}

.result-content h3 {
  margin: 0 0 14px;
  font-size: 25px;
}

.result-summary {
  margin: 0;
  line-height: 1.9;
  color: #cbd5e1;
}

.reason-section,
.breakdown-section,
.effect-section,
.updated-unit {
  padding-top: 22px;
  margin-top: 22px;
  border-top: 1px solid #47546a;
}

.reason-section h4,
.breakdown-section h4,
.effect-section h4,
.updated-unit h4 {
  margin: 0 0 14px;
}

.effect-section ul {
  padding-left: 22px;
  line-height: 1.9;
}

.updated-unit > div {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.updated-unit span {
  padding: 11px 14px;
  background: #354052;
  border-radius: 5px;
}

.updated-unit strong {
  margin-left: 8px;
}

.reason-section ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

.reason-section li {
  position: relative;
  padding: 12px 14px 12px 36px;
  line-height: 1.7;
  color: #dce5f2;
  background: #354052;
  border-radius: 5px;
}

.reason-section li::before {
  position: absolute;
  top: 12px;
  left: 14px;
  font-weight: 700;
  color: #aebbd0;
  content: '・';
}

.reason-section li + li {
  margin-top: 9px;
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

@media (max-width: 760px) {
  .evaluation-intro,
  .evaluation-result {
    grid-template-columns: 1fr;
  }

  .stage-placeholder {
    min-height: 240px;
  }

  .grade-area {
    min-height: 260px;
  }

  .grade-area strong {
    font-size: 92px;
  }
}

@media (max-width: 520px) {
  .current-summary,
  .breakdown-grid {
    grid-template-columns: 1fr;
  }
}
</style>