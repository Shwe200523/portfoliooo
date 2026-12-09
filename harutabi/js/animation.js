(function () {
  'use strict';

  var fadeEls = document.querySelectorAll('.fade'); // ふわっと出す要素 ← 見えたら is_show を付ける
  if (fadeEls.length === 0) return;
  /* ーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーー */

  // 画面に入った要素に is_show を付けて、もう見張らないようにする（1回だけ動かす）
  function showEl(entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is_show');
        observer.unobserve(entry.target);
      }
    });
  }

  // .fade の要素が画面に入るかどうかを見張りはじめる
  function watchEls() {
    var observer = new IntersectionObserver(showEl, { threshold: 0.2 });
    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  }
  /* ーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーー */

  watchEls();
  /* ーーーーーーーーーーーーーーーーーーーー
                    実行 done
     ーーーーーーーーーーーーーーーーーーーー */
})();
