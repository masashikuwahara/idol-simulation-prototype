<script setup lang="ts">
import { gameSettings } from '~/data/gameSettings'
import { firstPolicies } from '~/data/policies'

import type {
  FirstPolicyId,
} from '~/types/policy'

const gameStore = useGameStore()

const selectedPolicyId = ref<FirstPolicyId | null>(
  null,
)

const selectedPolicy = computed(() => {
  return firstPolicies.find(
    policy => policy.id === selectedPolicyId.value,
  ) ?? null
})

const decidePolicy = () => {
  if (!selectedPolicyId.value) {
    return
  }

  gameStore.executeFirstPolicy(
    selectedPolicyId.value,
  )
}

const policyDetailRef = ref<HTMLElement | null>(null)

watch(selectedPolicyId, async (policyId) => {
  if (!policyId || !import.meta.client) {
    return
  }

  await nextTick()

  const isMobile = window.matchMedia(
    '(max-width: 760px)',
  ).matches

  if (!isMobile) {
    return
  }

  policyDetailRef.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
})
</script>

<template>
  <section class="policy-panel">
    <header class="policy-header">
      <p class="section-label">
        最初の選択
      </p>

      <h2>4人をどのように育てますか？</h2>

      <p>
        企画責任者から、最初の育成方針を示すよう求められました。
      </p>
    </header>

    <div class="policy-grid">
      <button
        v-for="policy in firstPolicies"
        :key="policy.id"
        type="button"
        class="policy-card"
        :class="{
          'policy-card-selected':
            selectedPolicyId === policy.id,
        }"
        @click="selectedPolicyId = policy.id"
      >
        <strong>{{ policy.name }}</strong>

        <span>
          {{ policy.description }}
        </span>
      </button>
    </div>

    <section
      v-if="selectedPolicy"
      ref="policyDetailRef"
      class="policy-detail"
    >
      <p class="manager-label">
        担当マネージャー
      </p>

      <p class="manager-message">
        「{{ selectedPolicy.managerMessage }}」
      </p>

      <template v-if="gameSettings.showDebugEffects">
        <h3>予想される変化</h3>

        <ul>
          <li
            v-for="effect in selectedPolicy.effectLabels"
            :key="effect"
          >
            {{ effect }}
          </li>
        </ul>
      </template>

      <button
        type="button"
        class="decide-button"
        @click="decidePolicy"
      >
        この方針に決定する
      </button>
    </section>
  </section>
</template>

<style scoped>
.policy-panel {
  padding: 28px;
  background: #2b3648;
  border: 1px solid #47546a;
  border-radius: 8px;
}

.policy-header {
  margin-bottom: 24px;
}

.section-label {
  margin: 0 0 7px;
  font-size: 13px;
  font-weight: 700;
  color: #aebbd0;
}

.policy-header h2 {
  margin: 0 0 12px;
  font-size: 25px;
}

.policy-header > p:last-child {
  margin: 0;
  color: #c2ccda;
  line-height: 1.8;
}

.policy-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.policy-card {
  min-height: 180px;
  padding: 20px;
  font: inherit;
  color: #e8edf5;
  text-align: left;
  cursor: pointer;
  background: #354052;
  border: 1px solid #526076;
  border-radius: 6px;
  transition:
    transform 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.policy-card:hover {
  border-color: #aebbd0;
  transform: translateY(-2px);
}

.policy-card-selected {
  border-color: #ffffff;
  box-shadow:
    0 0 0 2px rgba(220, 229, 242, 0.18);
}

.policy-card strong,
.policy-card span {
  display: block;
}

.policy-card strong {
  margin-bottom: 12px;
  font-size: 16px;
  line-height: 1.6;
}

.policy-card span {
  font-size: 13px;
  line-height: 1.8;
  color: #b9c5d6;
}

.policy-detail {
  padding: 22px;
  margin-top: 22px;
  background: #202938;
  border: 1px solid #526076;
  border-radius: 6px;
  scroll-margin-top: 20px;
}

.manager-label {
  display: inline-block;
  padding: 6px 11px;
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 700;
  color: #202938;
  background: #dce5f2;
  border-radius: 4px;
}

.manager-message {
  margin: 0 0 22px;
  font-size: 17px;
  line-height: 1.9;
}

.policy-detail h3 {
  margin: 0 0 12px;
  font-size: 16px;
}

.policy-detail ul {
  padding-left: 22px;
  color: #dce5f2;
}

.policy-detail li + li {
  margin-top: 7px;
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

.decide-button:hover {
  background: #ffffff;
}

@media (max-width: 760px) {
  .policy-grid {
    grid-template-columns: 1fr;
  }

  .policy-card {
    min-height: auto;
  }
}
</style>