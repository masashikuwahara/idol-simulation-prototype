<script setup lang="ts">
const gameStore = useGameStore()

const {
  hasSaveData,
  savedAtLabel,
  loadGame,
  removeSave,
  refreshSaveStatus,
} = useGameSave()

const {
  isMuted,
  unlockAudio,
  playBgm,
  stopBgm,
  playSfx,
  toggleMuted,
} = useGameAudio()

const isNavigating = ref(false)

const wait = (milliseconds: number) => {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })
}

/**
 * ブラウザの音声再生制限を解除し、
 * タイトルBGMの再生を試みます。
 */
const activateTitleAudio = () => {
  unlockAudio()
  playBgm('bgm_title')
}

/**
 * ボタン選択音
 */
const playSelectSound = (
  enabled = true,
) => {
  if (
    !enabled
    || isNavigating.value
    || isMuted.value
  ) {
    return
  }

  playSfx('se_ui_select')
}

/**
 * ボタン決定音
 */
const playDecisionSound = async () => {
  activateTitleAudio()
  playSfx('se_ui_decide')

  // 決定音の冒頭が聞こえる程度だけ待ってから遷移します。
  await wait(120)
}

const startNewGame = async () => {
  if (isNavigating.value) {
    return
  }

  isNavigating.value = true

  try {
    await playDecisionSound()

    gameStore.startNewGame()
    stopBgm()

    await navigateTo('/game')
  }
  finally {
    isNavigating.value = false
  }
}

const continueGame = async () => {
  if (
    !hasSaveData.value
    || isNavigating.value
  ) {
    return
  }

  isNavigating.value = true

  try {
    await playDecisionSound()

    const loaded = loadGame()

    if (!loaded) {
      return
    }

    stopBgm()

    if (
      gameStore.flags.monthlyResultConfirmed
      && gameStore.flags.monthEndEpilogueCompleted
      && gameStore.monthlyEvaluationResult
    ) {
      await navigateTo('/result')

      return
    }

    await navigateTo('/game')
  }
  finally {
    isNavigating.value = false
  }
}

const deleteSaveData = () => {
  if (isNavigating.value) {
    return
  }

  activateTitleAudio()

  const confirmed = window.confirm(
    'セーブデータを削除しますか？',
  )

  if (!confirmed) {
    return
  }

  playSfx('se_ui_decide')

  removeSave()
  gameStore.resetGame()
  refreshSaveStatus()
}

/**
 * 音量ボタン
 *
 * 現段階では音量スライダーではなく、
 * 音あり／ミュートの切り替えです。
 */
const toggleAudio = () => {
  unlockAudio()

  if (isMuted.value) {
    toggleMuted()
    playBgm('bgm_title')
    playSfx('se_ui_decide')

    return
  }

  playSfx('se_ui_decide')
  toggleMuted()
}

onMounted(() => {
  refreshSaveStatus()

  // すでにユーザー操作で音声が解除されている場合は再生されます。
  // 初回アクセスで制限された場合は、最初の操作時に再試行します。
  playBgm('bgm_title')
})

useHead({
  title: 'FOUR / ONE｜育成シミュレーションゲーム',
  meta: [
    {
      name: 'description',
      content:
        '一年間限定の新人4人組アイドルを育成するシミュレーションゲームのプロトタイプ版です。',
    },
  ],
  link: [
    {
      rel: 'preload',
      as: 'image',
      href:
        '/game/images/title/title_kv_desktop_v01.webp',
      media:
        '(min-width: 821px), (orientation: landscape)',
    },
    {
      rel: 'preload',
      as: 'image',
      href:
        '/game/images/title/title_kv_mobile_v01.webp',
      media:
        '(max-width: 820px) and (orientation: portrait)',
    },
  ],
})
</script>

<template>
  <div class="title-screen-shell">
    <main
      class="title-screen"
      @pointerdown.once="activateTitleAudio"
      @keydown.once="activateTitleAudio"
    >
      <picture class="title-visual">
        <source
          media="
            (max-width: 820px)
            and (orientation: portrait)
          "
          srcset="
            /game/images/title/title_kv_mobile_v01.webp
          "
        >

        <img
          src="
            /game/images/title/title_kv_desktop_v01.webp
          "
          alt="レッスン室に並ぶ4人の新人アイドル"
          width="1920"
          height="1080"
          fetchpriority="high"
        >
      </picture>

      <div
        class="title-overlay"
        aria-hidden="true"
      />

      <button
        type="button"
        class="audio-button"
        :class="{
          'audio-button-muted': isMuted,
        }"
        :aria-label="
          isMuted
            ? '音をオンにする'
            : '音をミュートする'
        "
        :aria-pressed="isMuted"
        :title="
          isMuted
            ? '音をオンにする'
            : '音をミュートする'
        "
        @mouseenter="playSelectSound()"
        @focus="playSelectSound()"
        @click="toggleAudio"
      >
        <!-- 音あり -->
        <svg
          v-if="!isMuted"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="
              M4 9v6h4l5 4V5L8 9H4Zm12.5
              3a4.5 4.5 0 0 0-2.25-3.9v7.8A4.5
              4.5 0 0 0 16.5 12Zm-2.25-8.65v2.1
              A7.5 7.5 0 0 1 18 12a7.5 7.5 0
              0 1-3.75 6.55v2.1A9.5 9.5 0 0 0
              20 12a9.5 9.5 0 0 0-5.75-8.65Z
            "
          />
        </svg>

        <!-- ミュート -->
        <svg
          v-else
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="
              M4 9v6h4l5 4V5L8 9H4Zm11.3
              1.3L17 12l-1.7 1.7 1.4 1.4
              1.7-1.7 1.7 1.7 1.4-1.4L19.8
              12l1.7-1.7-1.4-1.4-1.7
              1.7-1.7-1.7-1.4 1.4Z
            "
          />
        </svg>
      </button>

      <section class="title-content">
        <div class="title-heading">
          <p class="prototype-label">
            PROTOTYPE
          </p>

          <h1 class="game-title">
            FOUR <span>/</span> ONE
          </h1>

          <p class="catch-copy">
            一年後、この四人は何を選ぶ。
          </p>

          <p class="game-subtitle">
            1年間限定ユニット育成プロジェクト
          </p>
        </div>

        <div class="menu-area">
          <div class="menu">
            <button
              type="button"
              class="
                menu-button
                menu-button-primary
              "
              :disabled="isNavigating"
              @mouseenter="playSelectSound()"
              @focus="playSelectSound()"
              @click="startNewGame"
            >
              はじめから
            </button>

            <button
              type="button"
              class="menu-button"
              :class="{
                'menu-button-secondary':
                  hasSaveData,
                'menu-button-disabled':
                  !hasSaveData,
              }"
              :disabled="
                !hasSaveData
                || isNavigating
              "
              @mouseenter="
                playSelectSound(hasSaveData)
              "
              @focus="
                playSelectSound(hasSaveData)
              "
              @click="continueGame"
            >
              つづきから
            </button>
          </div>

          <div
            class="save-area"
            aria-live="polite"
          >
            <p
              v-if="
                hasSaveData
                && savedAtLabel
              "
              class="save-information"
            >
              最終セーブ：{{ savedAtLabel }}
            </p>

            <p
              v-else
              class="
                save-information
                save-information-empty
              "
            >
              セーブデータはありません
            </p>

            <button
              v-if="hasSaveData"
              type="button"
              class="delete-save-button"
              :disabled="isNavigating"
              @mouseenter="playSelectSound()"
              @focus="playSelectSound()"
              @click="deleteSaveData"
            >
              セーブデータを削除
            </button>
          </div>
          <div class="guide-link-area">
            <NuxtLink
              to="/how-to"
              class="how-to-link"
              @mouseenter="playSelectSound()"
              @focus="playSelectSound()"
            >
              遊び方
            </NuxtLink>
          </div>
        </div>
      </section>

      <footer class="title-footer">
        <p>
          Prototype v0.1
        </p>

        <p>
          Developed by HINABASEPLUS
        </p>
      </footer>
    </main>
  </div>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(html) {
  min-height: 100%;
  background: #080b12;
}

:global(body) {
  min-width: 320px;
  min-height: 100%;
  margin: 0;
  overflow-x: hidden;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  color: #ffffff;
  background: #080b12;
}

:global(button) {
  font-family: inherit;
}

.title-screen-shell {
  display: grid;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: auto;
  background:
    radial-gradient(
      circle at center,
      #20293a 0%,
      #080b12 72%
    );
  place-items: center;
}

.title-screen {
  position: relative;
  isolation: isolate;
  width: min(
    100vw,
    calc(100dvh * 1.7777778),
    1440px
  );
  max-width: 1440px;
  max-height: 810px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #d8c6b1;
  box-shadow:
    0 28px 80px
    rgba(0, 0, 0, 0.48);
}

.title-visual {
  position: absolute;
  z-index: -3;
  inset: 0;
}

.title-visual img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.title-overlay {
  position: absolute;
  z-index: -2;
  pointer-events: none;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(7, 12, 22, 0.91) 0%,
      rgba(7, 12, 22, 0.79) 27%,
      rgba(7, 12, 22, 0.44) 48%,
      rgba(7, 12, 22, 0.08) 70%,
      rgba(7, 12, 22, 0.03) 100%
    ),
    linear-gradient(
      0deg,
      rgba(7, 12, 22, 0.34) 0%,
      transparent 35%
    );
}

.title-content {
  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: min(47%, 620px);
  padding:
    clamp(38px, 5vw, 74px);
  padding-bottom:
    clamp(78px, 8vw, 110px);
  inset: 0 auto 0 0;
}

.title-heading {
  text-shadow:
    0 3px 18px
    rgba(0, 0, 0, 0.54);
}

.prototype-label {
  display: inline-flex;
  align-items: center;
  min-height: 27px;
  padding: 5px 11px;
  margin: 0 0 16px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: rgba(255, 255, 255, 0.9);
  background:
    rgba(255, 255, 255, 0.12);
  border:
    1px solid
    rgba(255, 255, 255, 0.32);
  border-radius: 3px;
  backdrop-filter: blur(8px);
}

.game-title {
  margin: 0;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    sans-serif;
  font-size:
    clamp(42px, 5vw, 76px);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: 0.075em;
  white-space: nowrap;
}

.game-title span {
  font-weight: 300;
  color: #dfbd78;
}

.catch-copy {
  margin: 20px 0 0;
  font-size:
    clamp(16px, 1.7vw, 23px);
  font-weight: 600;
  line-height: 1.7;
  letter-spacing: 0.1em;
}

.game-subtitle {
  margin: 8px 0 0;
  font-size:
    clamp(11px, 1vw, 14px);
  line-height: 1.7;
  letter-spacing: 0.14em;
  color:
    rgba(255, 255, 255, 0.72);
}

.menu-area {
  width: min(100%, 350px);
  margin-top:
    clamp(28px, 3.7vw, 48px);
}

.menu {
  display: grid;
  gap: 12px;
}

.menu-button {
  display: block;
  width: 100%;
  min-height: 54px;
  padding: 13px 24px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
  border-radius: 7px;
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.menu-button-primary {
  color: #1b1d21;
  background:
    linear-gradient(
      135deg,
      #f0d79f,
      #d6aa55
    );
  border:
    1px solid
    rgba(255, 243, 208, 0.9);
  box-shadow:
    0 10px 28px
    rgba(183, 131, 40, 0.3);
}

.menu-button-secondary {
  color: #ffffff;
  background:
    rgba(18, 26, 42, 0.67);
  border:
    1px solid
    rgba(255, 255, 255, 0.52);
  backdrop-filter: blur(8px);
}

.menu-button-disabled {
  color:
    rgba(255, 255, 255, 0.42);
  cursor: not-allowed;
  background:
    rgba(28, 35, 48, 0.54);
  border:
    1px solid
    rgba(255, 255, 255, 0.18);
}

.menu-button:disabled {
  cursor: not-allowed;
}

.save-area {
  min-height: 52px;
  margin-top: 14px;
  text-align: center;
}

.save-information {
  margin: 0;
  font-size: 11px;
  line-height: 1.7;
  letter-spacing: 0.05em;
  color:
    rgba(255, 255, 255, 0.7);
}

.save-information-empty {
  color:
    rgba(255, 255, 255, 0.45);
}

.delete-save-button {
  padding: 5px 8px;
  margin-top: 4px;
  font-size: 11px;
  line-height: 1.5;
  color:
    rgba(255, 255, 255, 0.62);
  cursor: pointer;
  background: transparent;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition:
    color 160ms ease;
}

.delete-save-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.audio-button {
  position: absolute;
  z-index: 5;
  top:
    max(
      24px,
      env(safe-area-inset-top)
    );
  right:
    max(
      26px,
      env(safe-area-inset-right)
    );
  display: grid;
  width: 46px;
  height: 46px;
  padding: 11px;
  color: #ffffff;
  cursor: pointer;
  background:
    rgba(10, 16, 27, 0.56);
  border:
    1px solid
    rgba(255, 255, 255, 0.42);
  border-radius: 50%;
  box-shadow:
    0 8px 24px
    rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  place-items: center;
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease,
    transform 160ms ease;
}

.audio-button svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.audio-button-muted {
  color:
    rgba(255, 255, 255, 0.63);
  background:
    rgba(10, 16, 27, 0.72);
}

.title-footer {
  position: absolute;
  z-index: 3;
  right:
    max(
      26px,
      env(safe-area-inset-right)
    );
  bottom:
    max(
      18px,
      env(safe-area-inset-bottom)
    );
  left:
    max(
      26px,
      env(safe-area-inset-left)
    );
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.title-footer p {
  margin: 0;
  font-size: 10px;
  line-height: 1.5;
  letter-spacing: 0.07em;
  color:
    rgba(255, 255, 255, 0.54);
  text-shadow:
    0 2px 8px
    rgba(0, 0, 0, 0.55);
}

.menu-button:focus-visible,
.delete-save-button:focus-visible,
.audio-button:focus-visible {
  outline:
    3px solid
    rgba(255, 224, 158, 0.95);
  outline-offset: 3px;
}

.guide-link-area {
  margin-top: 4px;
  text-align: center;
}

.how-to-link {
  display: inline-block;
  padding: 6px 10px;
  font-size: 12px;
  color:
    rgba(255, 255, 255, 0.76);
  text-decoration: underline;
  text-underline-offset: 4px;
  transition:
    color 160ms ease;
}

.how-to-link:hover {
  color: #ffffff;
}

.how-to-link:focus-visible {
  outline:
    3px solid
    rgba(255, 224, 158, 0.95);
  outline-offset: 3px;
}

@media (hover: hover) {
  .menu-button-primary:hover:not(
    :disabled
  ) {
    background:
      linear-gradient(
        135deg,
        #f9e8bf,
        #e0b760
      );
    box-shadow:
      0 14px 34px
      rgba(183, 131, 40, 0.4);
    transform: translateY(-2px);
  }

  .menu-button-secondary:hover:not(
    :disabled
  ) {
    background:
      rgba(255, 255, 255, 0.18);
    border-color:
      rgba(255, 255, 255, 0.82);
    box-shadow:
      0 12px 28px
      rgba(0, 0, 0, 0.18);
    transform: translateY(-2px);
  }

  .delete-save-button:hover:not(
    :disabled
  ) {
    color: #ffd2d2;
  }

  .audio-button:hover {
    color: #f1d18e;
    background:
      rgba(10, 16, 27, 0.78);
    border-color:
      rgba(241, 209, 142, 0.85);
    transform: translateY(-1px);
  }
}

/*
 * モバイル縦向き
 */
@media (
  max-width: 820px
) and (
  orientation: portrait
) {
  .title-screen-shell {
    display: block;
  }

  .title-screen {
    width: 100%;
    max-width: none;
    height: max(100dvh, 680px);
    max-height: none;
    aspect-ratio: auto;
    box-shadow: none;
  }

  .title-visual img {
    object-position: center top;
  }

  .title-overlay {
    background:
      linear-gradient(
        180deg,
        rgba(7, 12, 22, 0.04) 0%,
        rgba(7, 12, 22, 0.05) 34%,
        rgba(7, 12, 22, 0.4) 49%,
        rgba(7, 12, 22, 0.84) 65%,
        rgba(7, 12, 22, 0.96) 100%
      );
  }

  .title-content {
    top: auto;
    right: 0;
    bottom:
      calc(
        48px
        + env(safe-area-inset-bottom)
      );
    left: 0;
    justify-content: flex-end;
    width: 100%;
    padding:
      0
      max(
        20px,
        env(safe-area-inset-left)
      );
    text-align: center;
  }

  .prototype-label {
    min-height: 23px;
    padding: 4px 9px;
    margin-bottom: 10px;
    font-size: 9px;
  }

  .game-title {
    font-size:
      clamp(35px, 10vw, 47px);
    line-height: 1.08;
    letter-spacing: 0.055em;
  }

  .catch-copy {
    margin-top: 11px;
    font-size:
      clamp(14px, 4vw, 17px);
    line-height: 1.55;
    letter-spacing: 0.08em;
  }

  .game-subtitle {
    margin-top: 4px;
    font-size: 10px;
    letter-spacing: 0.09em;
  }

  .menu-area {
    width: min(100%, 360px);
    margin:
      19px auto 0;
  }

  .menu {
    gap: 10px;
  }

  .menu-button {
    min-height: 52px;
    padding: 12px 20px;
    font-size: 14px;
  }

  .save-area {
    min-height: 46px;
    margin-top: 10px;
  }

  .save-information,
  .delete-save-button {
    font-size: 10px;
  }

  .audio-button {
    top:
      max(
        16px,
        env(safe-area-inset-top)
      );
    right:
      max(
        16px,
        env(safe-area-inset-right)
      );
    width: 43px;
    height: 43px;
    padding: 10px;
  }

  .title-footer {
    right:
      max(
        16px,
        env(safe-area-inset-right)
      );
    bottom:
      max(
        10px,
        env(safe-area-inset-bottom)
      );
    left:
      max(
        16px,
        env(safe-area-inset-left)
      );
  }

  .title-footer p {
    font-size: 8px;
  }
}

/*
 * 高さの低い横画面
 */
@media (
  min-width: 821px
) and (
  max-height: 720px
) {
  .title-content {
    padding-top: 28px;
    padding-bottom: 66px;
  }

  .prototype-label {
    margin-bottom: 10px;
  }

  .catch-copy {
    margin-top: 12px;
  }

  .menu-area {
    margin-top: 24px;
  }

  .menu-button {
    min-height: 48px;
    padding: 10px 22px;
  }
}

@media (
  prefers-reduced-motion: reduce
) {
  .menu-button,
  .audio-button,
  .delete-save-button {
    transition: none;
  }
}
</style>