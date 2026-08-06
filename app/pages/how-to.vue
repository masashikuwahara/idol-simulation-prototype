<script setup lang="ts">
useHead({
  title:
    '遊び方｜FOUR / ONE｜育成シミュレーションゲーム',
  meta: [
    {
      name: 'description',
      content:
        '育成シミュレーションゲーム「FOUR / ONE」の基本的な遊び方、パラメータ、セーブについて説明します。',
    },
  ],
})
</script>

<template>
  <main class="how-to-screen">
    <div class="how-to-container">
      <header class="page-header">
        <div>
          <p class="prototype-label">
            PROTOTYPE GUIDE
          </p>

          <h1>遊び方</h1>

          <p class="page-lead">
            4人の成長を見守りながら、
            育成方針や行動を選択していきます。
          </p>
        </div>

        <NuxtLink
          to="/"
          class="header-back-link"
        >
          タイトルへ戻る
        </NuxtLink>
      </header>

      <section class="guide-section purpose-section">
        <p class="section-number">
          01
        </p>

        <div class="section-content">
          <h2>ゲームの目的</h2>

          <p>
            あなたは、1年間限定で結成された
            新人アイドル4人組の担当マネージャーです。
          </p>

          <p>
            育成方針や練習内容、
            メンバーへの対応を選びながら、
            4人の成長と正式デビューを目指します。
          </p>
        </div>
      </section>

      <section class="guide-section">
        <p class="section-number">
          02
        </p>

        <div class="section-content">
          <h2>基本的な進め方</h2>

          <ol class="flow-list">
            <li>
              <span class="flow-number">1</span>

              <div>
                <h3>会話を読み進める</h3>

                <p>
                  4人との会話や、
                  プロジェクトの物語を読み進めます。
                </p>
              </div>
            </li>

            <li>
              <span class="flow-number">2</span>

              <div>
                <h3>育成方針や練習内容を選ぶ</h3>

                <p>
                  どの能力を優先して伸ばすかを
                  選択します。
                </p>
              </div>
            </li>

            <li>
              <span class="flow-number">3</span>

              <div>
                <h3>個別イベントで対応を選ぶ</h3>

                <p>
                  メンバーの悩みや行動に対して、
                  担当マネージャーとして対応します。
                </p>
              </div>
            </li>

            <li>
              <span class="flow-number">4</span>

              <div>
                <h3>月末発表で結果を確認する</h3>

                <p>
                  育成結果やメンバーの状態をもとに、
                  その月の評価が決まります。
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section class="guide-section">
        <p class="section-number">
          03
        </p>

        <div class="section-content">
          <h2>メンバーのパラメータ</h2>

          <div class="parameter-grid">
            <article class="parameter-card">
              <h3>パフォーマンス</h3>

              <p>
                歌やダンスを含む、
                ステージ上での能力です。
              </p>
            </article>

            <article class="parameter-card">
              <h3>トーク</h3>

              <p>
                会話やファン対応などに
                関わる能力です。
              </p>
            </article>

            <article class="parameter-card">
              <h3>表現力</h3>

              <p>
                歌やステージで、
                感情を伝える能力です。
              </p>
            </article>

            <article class="parameter-card">
              <h3>メンタル</h3>

              <p>
                仕事や練習へ安定して
                取り組むための力です。
              </p>
            </article>

            <article class="parameter-card warning-card">
              <h3>疲労</h3>

              <p>
                高くなるほど、
                活動結果へ悪影響が出ます。
              </p>
            </article>

            <article class="parameter-card">
              <h3>信頼</h3>

              <p>
                担当マネージャーに対する
                信頼度です。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="guide-section">
        <p class="section-number">
          04
        </p>

        <div class="section-content">
          <h2>ユニットのパラメータ</h2>

          <div class="unit-parameter-grid">
            <article>
              <h3>人気</h3>

              <p>
                ファンや周囲からの
                注目度を表します。
              </p>
            </article>

            <article>
              <h3>結束</h3>

              <p>
                4人がユニットとして
                まとまっている度合いです。
              </p>
            </article>

            <article>
              <h3>事務所評価</h3>

              <p>
                事務所からプロジェクトへ
                寄せられている評価です。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="guide-section choice-section">
        <p class="section-number">
          05
        </p>

        <div class="section-content">
          <h2>選択肢について</h2>

          <div class="important-message">
            <p>
              すべての選択肢に、
              常に一つだけの正解があるわけではありません。
            </p>
          </div>

          <p>
            能力を伸ばす代わりに疲労が増える、
            メンバーを守る代わりに事務所評価が下がるなど、
            選択によって異なる結果が発生します。
          </p>

          <p>
            何を優先するかを考えながら、
            担当マネージャーとして選択してください。
          </p>
        </div>
      </section>

      <section class="guide-section">
        <p class="section-number">
          06
        </p>

        <div class="section-content">
          <h2>セーブについて</h2>

          <p>
            ゲームの進行状況は自動的に保存されます。
          </p>

          <p>
            タイトル画面の「つづきから」を選ぶと、
            保存された場面から再開できます。
          </p>

          <p>
            最初からやり直す場合は、
            タイトル画面でセーブデータを削除してください。
          </p>
        </div>
      </section>

      <section class="prototype-notice">
        <p class="notice-label">
          PROTOTYPE VERSION
        </p>

        <h2>評価・検証版について</h2>

        <p>
          このバージョンでは、ゲーム全体のうち
          4月の活動を試験的にプレイできます。
        </p>

        <p>
          今後の正式開発では、
          内容やデザインが変更される場合があります。
        </p>
      </section>

      <div class="page-actions">
        <NuxtLink
          to="/"
          class="back-button"
        >
          タイトルへ戻る
        </NuxtLink>
      </div>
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

.how-to-screen {
  min-height: 100vh;
  min-height: 100dvh;
  padding: 48px 20px 72px;
  font-family:
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    sans-serif;
  color: #e8edf5;
  background:
    radial-gradient(
      circle at top,
      #354052 0%,
      #202938 42%,
      #111722 100%
    );
}

.how-to-container {
  width: min(100%, 980px);
  margin: 0 auto;
}

.page-header {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  justify-content: space-between;
  padding-bottom: 32px;
  margin-bottom: 28px;
  border-bottom:
    1px solid
    rgba(220, 229, 242, 0.2);
}

.prototype-label {
  display: inline-block;
  padding: 5px 10px;
  margin: 0 0 14px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #202938;
  background: #dfbd78;
  border-radius: 3px;
}

h1 {
  margin: 0;
  font-size: clamp(34px, 6vw, 54px);
  line-height: 1.2;
}

.page-lead {
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.9;
  color: #b9c5d6;
}

.header-back-link {
  flex-shrink: 0;
  padding: 10px 16px;
  font-size: 13px;
  color: #e8edf5;
  text-decoration: none;
  border: 1px solid #68758a;
  border-radius: 5px;
}

.header-back-link:hover {
  background: #354052;
}

.guide-section {
  display: grid;
  grid-template-columns: 70px 1fr;
  overflow: hidden;
  margin-top: 20px;
  background:
    rgba(43, 54, 72, 0.94);
  border: 1px solid #47546a;
  border-radius: 8px;
}

.section-number {
  display: grid;
  min-height: 100%;
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #202938;
  background: #dce5f2;
  place-items: center;
}

.section-content {
  padding: 28px 30px 32px;
}

.section-content h2 {
  margin: 0 0 18px;
  font-size: 23px;
}

.section-content > p {
  margin: 0;
  line-height: 1.95;
  color: #cbd5e1;
}

.section-content > p + p {
  margin-top: 12px;
}

.flow-list {
  display: grid;
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.flow-list li {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: 16px;
  background: #354052;
  border-radius: 6px;
}

.flow-number {
  display: grid;
  flex: 0 0 36px;
  height: 36px;
  font-weight: 700;
  color: #202938;
  background: #dfbd78;
  border-radius: 50%;
  place-items: center;
}

.flow-list h3 {
  margin: 0 0 6px;
  font-size: 16px;
}

.flow-list p {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: #b9c5d6;
}

.parameter-grid {
  display: grid;
  grid-template-columns:
    repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.parameter-card,
.unit-parameter-grid article {
  padding: 18px;
  background: #354052;
  border:
    1px solid
    rgba(220, 229, 242, 0.12);
  border-radius: 6px;
}

.parameter-card h3,
.unit-parameter-grid h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.parameter-card p,
.unit-parameter-grid p {
  margin: 0;
  font-size: 13px;
  line-height: 1.8;
  color: #b9c5d6;
}

.warning-card {
  border-color:
    rgba(223, 189, 120, 0.5);
}

.unit-parameter-grid {
  display: grid;
  grid-template-columns:
    repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.important-message {
  padding: 16px 18px;
  margin-bottom: 18px;
  background:
    rgba(223, 189, 120, 0.12);
  border-left: 4px solid #dfbd78;
  border-radius: 4px;
}

.important-message p {
  margin: 0;
  font-weight: 700;
  line-height: 1.8;
  color: #f1dfb8;
}

.prototype-notice {
  padding: 30px;
  margin-top: 28px;
  text-align: center;
  background:
    linear-gradient(
      135deg,
      rgba(72, 84, 103, 0.95),
      rgba(32, 41, 56, 0.95)
    );
  border: 1px solid #68758a;
  border-radius: 8px;
}

.notice-label {
  margin: 0 0 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #dfbd78;
}

.prototype-notice h2 {
  margin: 0 0 14px;
  font-size: 22px;
}

.prototype-notice p {
  margin: 0;
  line-height: 1.9;
  color: #cbd5e1;
}

.prototype-notice p + p {
  margin-top: 8px;
}

.page-actions {
  margin-top: 32px;
  text-align: center;
}

.back-button {
  display: inline-block;
  min-width: 240px;
  padding: 14px 24px;
  font-weight: 700;
  color: #202938;
  text-decoration: none;
  background:
    linear-gradient(
      135deg,
      #f0d79f,
      #d6aa55
    );
  border:
    1px solid
    rgba(255, 243, 208, 0.9);
  border-radius: 6px;
}

.back-button:hover {
  background:
    linear-gradient(
      135deg,
      #f9e8bf,
      #e0b760
    );
}

.header-back-link:focus-visible,
.back-button:focus-visible {
  outline:
    3px solid
    rgba(255, 224, 158, 0.95);
  outline-offset: 3px;
}

@media (max-width: 720px) {
  .how-to-screen {
    padding:
      28px 14px 48px;
  }

  .page-header {
    display: block;
  }

  .header-back-link {
    display: inline-block;
    margin-top: 20px;
  }

  .guide-section {
    grid-template-columns: 1fr;
  }

  .section-number {
    display: block;
    min-height: auto;
    padding: 9px 16px;
  }

  .section-content {
    padding: 22px 20px 26px;
  }

  .parameter-grid,
  .unit-parameter-grid {
    grid-template-columns: 1fr;
  }

  .back-button {
    width: 100%;
    min-width: 0;
  }
}
</style>