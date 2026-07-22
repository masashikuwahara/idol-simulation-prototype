<script setup lang="ts">
import {
  backgroundAssets,
  gameAssetConfig,
} from '~/data/assetManifest'

import type {
  BackgroundId,
} from '~~/types/presentation'

const props = defineProps<{
  background: BackgroundId | null
}>()

const loadFailed = ref(false)

const asset = computed(() => {
  if (!props.background) {
    return null
  }

  return backgroundAssets[props.background]
})

watch(
  () => props.background,
  () => {
    loadFailed.value = false
  },
)

const imageAvailable = computed(() => {
  return Boolean(
    gameAssetConfig.backgroundsEnabled
    && asset.value
    && !loadFailed.value,
  )
})

const backgroundStyle = computed(() => {
  return {
    objectPosition: asset.value?.focalPoint ?? '50% 50%',
  }
})
</script>

<template>
  <div class="scene-background">
    <Transition
      name="background-fade"
      mode="out-in"
    >
      <img
        v-if="imageAvailable && asset"
        :key="background"
        :src="asset.src"
        :alt="asset.fallbackLabel"
        :style="backgroundStyle"
        class="scene-background__image"
        draggable="false"
        @error="loadFailed = true"
      >

      <div
        v-else
        :key="`fallback-${background ?? 'none'}`"
        class="scene-background__fallback"
      >
        <span class="scene-background__label">
          {{ asset?.fallbackLabel ?? '背景未指定' }}
        </span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.scene-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #252833;
}

.scene-background__image,
.scene-background__fallback {
  position: absolute;
  width: 100%;
  height: 100%;
}

.scene-background__image {
  object-fit: cover;
  user-select: none;
}

.scene-background__fallback {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 24px;
  background:
    linear-gradient(
      145deg,
      rgba(59, 65, 82, 0.95),
      rgba(30, 34, 46, 0.98)
    );
}

.scene-background__fallback::before {
  position: absolute;
  inset: 12%;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  content: '';
}

.scene-background__label {
  position: relative;
  z-index: 2;
  padding: 8px 14px;
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.78);
  background: rgba(0, 0, 0, 0.28);
  font-size: 12px;
  letter-spacing: 0.08em;
}

.background-fade-enter-active,
.background-fade-leave-active {
  transition: opacity 500ms ease;
}

.background-fade-enter-from,
.background-fade-leave-to {
  opacity: 0;
}
</style>