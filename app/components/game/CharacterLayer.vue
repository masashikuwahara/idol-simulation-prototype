<script setup lang="ts">
import {
  characterAccentColors,
  gameAssetConfig,
  getCharacterSpritePath,
} from '~/data/assetManifest'

import type {
  SceneCharacter,
  SceneCharacterId,
  SceneUiMode,
} from '~~/types/presentation'

const props = defineProps<{
  characters: SceneCharacter[]
  speaker: string
  uiMode: SceneUiMode
}>()

const failedSources = reactive(new Set<string>())

const activeSpeakerId = computed<SceneCharacterId | null>(() => {
  const validIds: SceneCharacterId[] = [
    'A',
    'B',
    'C',
    'D',
    'INSTRUCTOR',
  ]

  return validIds.includes(props.speaker as SceneCharacterId)
    ? props.speaker as SceneCharacterId
    : null
})

const characterCountClass = computed(() => {
  const count = Math.min(
    Math.max(props.characters.length, 1),
    4,
  )

  return `character-layer--${count}`
})

const spritePath = (
  character: SceneCharacter,
): string => {
  return getCharacterSpritePath(character)
}

const isSpriteAvailable = (
  character: SceneCharacter,
): boolean => {
  const path = spritePath(character)

  return gameAssetConfig.charactersEnabled
    && !failedSources.has(path)
}

const markLoadFailed = (
  character: SceneCharacter,
): void => {
  failedSources.add(spritePath(character))
}

const isSpeaker = (
  character: SceneCharacter,
): boolean => {
  return activeSpeakerId.value === character.id
}

const isDimmed = (
  character: SceneCharacter,
): boolean => {
  if (!activeSpeakerId.value) {
    return true
  }

  return activeSpeakerId.value !== character.id
}

const characterStyle = (
  character: SceneCharacter,
) => {
  const adjustment =
    characterImageAdjustments[character.id]

  const lineupOffsetY =
    props.characters.length === 4
    && character.id === 'A'
      ? '-1.2%'
      : adjustment.offsetY

  return {
    '--character-accent':
      characterAccentColors[character.id],
    '--character-image-scale':
      adjustment.scale,
    '--character-image-offset-x':
      adjustment.offsetX,
    '--character-image-offset-y':
      lineupOffsetY,
  }
}

const characterImageAdjustments: Record<
  SceneCharacterId,
  {
    scale: number
    offsetX: string
    offsetY: string
  }
> = {
  A: {
    scale: 1,
    offsetX: '0%',
    offsetY: '0%',
  },
  B: {
    scale: 1,
    offsetX: '0%',
    offsetY: '0%',
  },
  C: {
    scale: 1,
    offsetX: '0%',
    offsetY: '0%',
  },
  D: {
    scale: 0.93,
    offsetX: '0%',
    offsetY: '0%',
  },
  INSTRUCTOR: {
    scale: 1,
    offsetX: '0%',
    offsetY: '0%',
  },
}
</script>

<template>
  <TransitionGroup
    name="character"
    tag="div"
    class="character-layer"
    :class="characterCountClass"
  >
    <div
      v-for="character in characters"
      :key="character.id"
      class="character"
      :class="[
        `character--${character.position}`,
        {
          'character--speaker': isSpeaker(character),
          'character--dimmed': isDimmed(character),
        },
      ]"
      :style="characterStyle(character)"
    >
      <Transition
        name="expression"
        mode="out-in"
      >
        <img
          v-if="isSpriteAvailable(character)"
          :key="spritePath(character)"
          :src="spritePath(character)"
          :alt="`${character.id} ${character.expression}`"
          class="character__image"
          draggable="false"
          @error="markLoadFailed(character)"
        >

        <div
          v-else
          :key="`${character.id}-${character.expression}-fallback`"
          class="character__fallback"
        >
          <span class="character__letter">
            {{ character.id }}
          </span>

          <span class="character__expression">
            {{ character.expression }}
          </span>
        </div>
      </Transition>
    </div>
  </TransitionGroup>
</template>

<style scoped>
.character-layer {
  position: absolute;
  z-index: 10;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.character {
  position: absolute;
  bottom: -5%;
  left: 50%;
  z-index: 2;
  height: 90%;
  transform: translateX(-50%) scale(0.98);
  transform-origin: bottom center;
  transition:
    filter 200ms ease,
    opacity 200ms ease,
    transform 200ms ease;
}

.character-layer--1 .character {
  height: 96%;
}

.character-layer--2 .character {
  height: 90%;
}

.character-layer--3 .character {
  height: 82%;
}

.character-layer--4 .character {
  height: 82%;
}

.character--far-left {
  left: 17%;
}

.character--left {
  left: 37%;
}

.character--center {
  left: 50%;
}

.character--right {
  left: 63%;
}

.character--far-right {
  left: 83%;
}

.character--speaker {
  z-index: 5;
  filter:
    brightness(1)
    saturate(1);
  transform: translateX(-50%) scale(1);
}

.character--dimmed {
  z-index: 1;
  filter:
    brightness(0.78)
    saturate(0.82);
  transform: translateX(-50%) scale(0.97);
}

.character__image {
  display: block;
  width: auto;
  height: 100%;
  max-width: none;
  user-select: none;

  transform:
    translate(
      var(--character-image-offset-x, 0%),
      var(--character-image-offset-y, 0%)
    )
    scale(var(--character-image-scale, 1));

  transform-origin: bottom center;
}

.character__fallback {
  display: flex;
  width: clamp(100px, 13vw, 190px);
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border:
    2px solid
    color-mix(
      in srgb,
      var(--character-accent) 65%,
      white
    );
  border-radius: 48% 48% 22% 22%;
  color: #ffffff;
  background:
    linear-gradient(
      180deg,
      color-mix(
        in srgb,
        var(--character-accent) 82%,
        white
      ),
      color-mix(
        in srgb,
        var(--character-accent) 72%,
        black
      )
    );
  box-shadow:
    0 18px 50px rgba(0, 0, 0, 0.24);
}

.character__letter {
  font-size: clamp(42px, 6vw, 80px);
  font-weight: 700;
}

.character__expression {
  margin-top: 8px;
  font-size: clamp(11px, 1.3vw, 16px);
  letter-spacing: 0.08em;
}

.character-enter-active,
.character-leave-active {
  transition:
    opacity 300ms ease,
    transform 300ms ease;
}

.character-enter-from,
.character-leave-to {
  opacity: 0;
  transform:
    translateX(-50%)
    translateY(18px)
    scale(0.97);
}

.expression-enter-active,
.expression-leave-active {
  transition: opacity 150ms ease;
}

.expression-enter-from,
.expression-leave-to {
  opacity: 0;
}

@media (max-width: 767px) {
  .character {
    bottom: -2%;
  }

  .character-layer--1 .character {
    height: 96%;
  }

  .character-layer--2 .character {
    height: 90%;
  }

  .character-layer--3 .character {
    height: 76%;
  }

  .character-layer--4 .character {
    height: 68%;
  }

  .character--far-left {
    left: 20%;
  }

  .character--left {
    left: 40%;
  }

  .character--right {
    left: 60%;
  }

  .character--far-right {
    left: 80%;
  }

  .character__fallback {
    width: clamp(82px, 22vw, 150px);
  }
}
</style>