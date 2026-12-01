// 国井精一 リンクハブ
// - 実績の数字を、欄が画面に入ったときに一度だけ 0 から数え上げる
// - ヘッダーが見えなくなったら「ページの先頭へ」ボタン(サッカーボール)を出す
//
// JS が動かなくても、数字は HTML に書いた最終の値のまま、先頭へのリンクはフッターに表示される。
// 文字の書き換えは textContent だけを使う(innerHTML などは使わない)。
'use strict';

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canObserve = 'IntersectionObserver' in window;

  // JS が動いているときだけ当てる CSS の目印(.js .to-top など)
  document.documentElement.classList.add('js');

  // ===== 実績の数字の数え上げ =====
  const COUNT_DURATION = 1800; // 数え上げにかける時間(ミリ秒)
  const COUNT_DELAY = 200;     // 欄が画面に入ってから動き出すまで(ミリ秒)

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3); // 最後にゆっくり止まる

  function countUp(el) {
    const target = parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target) || target <= 0) {
      el.textContent = el.dataset.count || '';
      return;
    }

    let start = null;
    const step = (now) => {
      if (start === null) {
        start = now;
      }
      const progress = Math.min((now - start) / COUNT_DURATION, 1);
      el.textContent = String(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  function initCountUp() {
    const stats = document.querySelector('.stats');
    const numbers = document.querySelectorAll('.stat-number[data-count]');
    if (reduceMotion || !canObserve || !stats || numbers.length === 0) {
      return; // HTML に書いた最終の値をそのまま見せる
    }

    // 最終の値を見せてから 0 に戻すと数字が飛んで見えるので、最初から 0 にしておく
    numbers.forEach((el) => {
      el.textContent = '0';
    });

    // 印刷するときは、数え上げの途中でも最終の値にする
    const showFinal = () => {
      numbers.forEach((el) => {
        el.textContent = el.dataset.count;
      });
    };
    window.addEventListener('beforeprint', showFinal);

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) {
        return;
      }
      observer.disconnect(); // 一度だけ
      window.setTimeout(() => numbers.forEach(countUp), COUNT_DELAY);
    }, {
      rootMargin: '0px 0px -20% 0px', // 画面の下 2 割に入っただけでは動かさない
      threshold: 0.1                  // 欄が少しでも見えたら動く(画面が低くても、文字が大きくても必ず動くように)
    });
    observer.observe(stats);
  }

  // ===== ページの先頭へ ボタン =====
  function initToTop() {
    const toTop = document.querySelector('.to-top');
    const hero = document.getElementById('top');
    if (!toTop || !hero) {
      return;
    }

    if (canObserve) {
      const observer = new IntersectionObserver((entries) => {
        toTop.classList.toggle('is-visible', !entries[0].isIntersecting);
      });
      observer.observe(hero);
    } else {
      toTop.classList.add('is-visible');
    }

    // 押したら、ページの先頭へなめらかに戻る(動きを減らす設定のときは一気に戻る)。
    // リンクの既定の動き(#top へ飛ぶ)は止めるので、URL に #top が付かない。
    toTop.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

      // キーボードや読み上げで使っている人のために、操作の位置もページの先頭に移す
      hero.setAttribute('tabindex', '-1');
      hero.focus({ preventScroll: true });

      if (!reduceMotion) {
        // ボールを一度だけ蹴り上げる
        toTop.classList.remove('is-kicked');
        void toTop.offsetWidth; // 続けて押したときもアニメーションを最初からやり直す
        toTop.classList.add('is-kicked');
      }
    });
    toTop.addEventListener('animationend', () => {
      toTop.classList.remove('is-kicked');
    });
  }

  initCountUp();
  initToTop();
})();
