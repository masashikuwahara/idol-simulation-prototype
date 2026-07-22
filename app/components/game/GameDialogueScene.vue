<script setup lang="ts">
import GameSceneBackground from '~/components/game/SceneBackground.vue'
import GameCharacterLayer from '~/components/game/CharacterLayer.vue'
import type {
  BackgroundId,
  ExpressionId,
  PresentableLine,
  SceneCharacter,
  SceneTransition,
  SceneUiMode,
  SceneEffect,
} from '~~/types/presentation'

const props = defineProps<{
  line: PresentableLine | null
  lineKey: string | number
}>()

const currentBackground = ref<BackgroundId | null>(null)

const currentCharacters = ref<SceneCharacter[]>([])

const currentTransition = ref<SceneTransition>('none')

const currentUiMode = ref<SceneUiMode>('dialogue')

const currentEffect = ref<SceneEffect>('none')

const transitionToken = ref(0)

const {
  applySceneAudio,
} = useGameAudio()

const defaultAllCharacters = (
  expression: ExpressionId,
): SceneCharacter[] => {
  return [
    {
      id: 'A',
      position: 'far-left',
      expression,
    },
    {
      id: 'B',
      position: 'left',
      expression,
    },
    {
      id: 'C',
      position: 'right',
      expression,
    },
    {
      id: 'D',
      position: 'far-right',
      expression,
    },
  ]
}

const applyLegacyCharacter = (
  line: PresentableLine,
): SceneCharacter[] => {
  const legacyCharacter = line.character
  const expression = line.expression ?? 'normal'

  if (!legacyCharacter) {
    return currentCharacters.value
  }

  if (legacyCharacter === 'NONE') {
    return []
  }

  /**
   * マネージャーと講師は画面外。
   * 現在表示中のメンバーを維持する。
   */
  if (
    legacyCharacter === 'MANAGER'
    || legacyCharacter === 'INSTRUCTOR'
  ) {
    return currentCharacters.value
  }

  if (legacyCharacter === 'ALL') {
    if (currentCharacters.value.length > 0) {
      return currentCharacters.value.map(character => ({
        ...character,
        expression,
      }))
    }

    return defaultAllCharacters(expression)
  }

  const memberIds = ['A', 'B', 'C', 'D'] as const

  if (memberIds.includes(legacyCharacter)) {
    const memberExists = currentCharacters.value.some(
      character => character.id === legacyCharacter,
    )

    if (!memberExists) {
      return [
        {
          id: legacyCharacter,
          position: 'center',
          expression,
        },
      ]
    }

    return currentCharacters.value.map(character => {
      if (character.id !== legacyCharacter) {
        return character
      }

      return {
        ...character,
        expression,
      }
    })
  }

  return currentCharacters.value
}

const applyLinePresentation = (
  line: PresentableLine | null,
): void => {
  if (!line) {
    return
  }

  if (line.background !== undefined) {
    currentBackground.value = line.background
  }

  if (line.characters !== undefined) {
    currentCharacters.value = line.characters.map(
      character => ({
        ...character,
      }),
    )
  }
  else {
    currentCharacters.value = applyLegacyCharacter(line)
  }

  currentTransition.value = line.transition ?? 'none'
  currentUiMode.value = line.uiMode ?? 'dialogue'
  currentEffect.value = line.effect ?? 'none'

  transitionToken.value += 1

  void applySceneAudio(line)
}

watch(
  () => props.lineKey,
  () => {
    applyLinePresentation(props.line)
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <section
    class="game-dialogue-scene"
    :class="[
      `game-dialogue-scene--${currentUiMode}`,
      `game-dialogue-scene--effect-${currentEffect}`,
    ]"
  >
    <div class="game-dialogue-scene__visual">
      <GameSceneBackground
        :background="currentBackground"
      />

      <div
        v-if="currentEffect === 'dim-background'"
        class="game-dialogue-scene__dim"
      />

      <GameCharacterLayer
        :characters="currentCharacters"
        :speaker="line?.speaker ?? ''"
        :ui-mode="currentUiMode"
      />

      <div
        v-if="currentTransition === 'fade-black'"
        :key="transitionToken"
        class="game-dialogue-scene__blackout"
      />
    </div>

    <div class="game-dialogue-scene__dialogue">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.game-dialogue-scene {
  position: relative;
  width: min(100%, 1440px);
  aspect-ratio: 16 / 9;
  margin-inline: auto;
  overflow: hidden;
  border-radius: 18px;
  background: #171923;
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.26);
}

.game-dialogue-scene__visual {
  position: absolute;
  z-index: 1;
  inset: 0;
  overflow: hidden;
}

.game-dialogue-scene__dialogue {
  position: absolute;
  z-index: 30;
  right: 3.75%;
  bottom: 3.3%;
  left: 3.75%;
}

.game-dialogue-scene__dim {
  position: absolute;
  z-index: 5;
  inset: 0;
  background: rgba(9, 11, 18, 0.28);
  pointer-events: none;
}

.game-dialogue-scene__blackout {
  position: absolute;
  z-index: 50;
  inset: 0;
  background: #050507;
  pointer-events: none;
  animation:
    scene-blackout
    850ms
    ease
    both;
}

.game-dialogue-scene--effect-small-zoom
.game-dialogue-scene__visual {
  animation:
    scene-small-zoom
    2.4s
    ease-out
    both;
}

.game-dialogue-scene--effect-chapter-card
.game-dialogue-scene__visual {
  filter: brightness(0.45);
}

@keyframes scene-blackout {
  0% {
    opacity: 0;
  }

  42% {
    opacity: 1;
  }

  58% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

@keyframes scene-small-zoom {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(1.025);
  }
}

@media (max-width: 767px) {
  .game-dialogue-scene {
    width: 100%;
    aspect-ratio: auto;
    overflow: visible;
    border-radius: 14px;
    background: transparent;
    box-shadow: none;
  }

  .game-dialogue-scene__visual {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: 14px 14px 0 0;
  }

  .game-dialogue-scene__dialogue {
    position: relative;
    right: auto;
    bottom: auto;
    left: auto;
    z-index: 30;
  }
}
</style>