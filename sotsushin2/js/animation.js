/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  animation（全ページ共通）


   ※ ヘッダー・フッターが入ってから動かすので、include.js から読み込む
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  var fadeItems = document.querySelectorAll('.fade');  // 写真を下からふわっと出す ← .fade が付いているもの
  var revealCandidates = Array.prototype.slice.call(document.querySelectorAll('.sec .inner > *, .sec .inner ul > li, .sec .inner ol > li, .cta .inner > *, .article_body > *, .footer > *'));  // スクロールでふわっと出す候補 ← セクションの中身・リストの1つずつ・記事の本文のかたまり・フッターの中身
  var sections = document.querySelectorAll('.sec');  // 見えたら背景の飾り文字を動かす ← セクション

  var hasFade = fadeItems.length > 0;  // .fade があるページか

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */



  var revealSkip = 'script, .fade, .steps_item, .cal_week li, .cal_legend li, .pagetop';

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */



  function setupFade() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-show');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -15% 0px' });

    fadeItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  function getRevealTargets() {
    var candidates = revealCandidates.filter(function (el) {
      return !el.matches(revealSkip) && !el.querySelector('.fade');
    });

    // 中にさらに動かす要素があるものは、外側は動かさない（二重に動かないように）
    return candidates.filter(function (el) {
      return !candidates.some(function (other) {
        return other !== el && el.contains(other);
      });
    });
  }

  // スクロールで現れるアニメーション
  function setupReveal() {
    var observer = new IntersectionObserver(function (entries) {
      var count = 0;  // 今回いっしょに見えたものの数

      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        // 同時に見えたものは、少しずつ時間差をつける（0.12秒ずつ。6つ目からは同じ遅れ）
        var el = entry.target;
        el.style.transitionDelay = Math.min(count, 5) * 0.12 + 's';
        el.classList.add('is-show');
        count++;
        observer.unobserve(el);

        // 動き終わったら時間差を消す（残すと、ボタンのホバーなど他の動きまで遅れてしまう）
        setTimeout(function () {
          el.style.transitionDelay = '';
        }, 2000);
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    // JS で reveal を付けてからかくす（JS が動かないときに、中身が見えないままにならないように）
    getRevealTargets().forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // セクションが見えたら、背景の飾り文字を動かす
  function setupSectionDeco() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-show');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -20% 0px' });

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行 */
  if (hasFade) setupFade();
  setupReveal();
  setupSectionDeco();
})();
