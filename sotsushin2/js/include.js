/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  ヘッダー・フッター（全ページ共通）
   header.html と footer.html を読み込んで、
   各ページの <div class="js-header"></div> / <div class="js-footer"></div> に入れる。
   メニューやリンクを変えるときは header.html / footer.html だけ直せばOK

   ※ fetch を使うため、Live Server などのサーバーで開くこと
     （HTMLファイルを直接開くとブラウザの制限で読み込めない）
   ※ 画像より先に読み込みを始めたいので、<head> の中で読み込む
   ※ メニューの動きはヘッダーが入ってから付けるので、script.js と animation.js はここで読み込む
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  /* 1. HTMLとのつながり
     ※ このファイルは <head> で読み込むので、この時点ではまだ目印の div がない。
       ここでは目印の名前だけ決めておいて、要素はページを読み終えてから（put の中で）探す */
  var headerPlace = '.js-header';  // ヘッダーを入れる目印 ← header.html
  var footerPlace = '.js-footer';  // フッターを入れる目印 ← footer.html

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 2. データ入力
       headerFile / footerFile : 読み込む部品のファイル
       scripts                 : 部品が入った後に読み込む JS（上から順に動く） */
  var headerFile = './header.html';
  var footerFile = './footer.html';
  var scripts = ['./js/script.js', './js/animation.js'];

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 3. コード（関数） */

  // url のファイルを取りにいって、中身の HTML を文字で受け取る
  function get(url) {
    return fetch(url).then(function (res) {
      return res.text();
    });
  }

  // 目印の要素を、受け取った HTML とまるごと入れ替える（目印の div は残らない）
  function put(selector, html) {
    var place = document.querySelector(selector);
    if (place) place.outerHTML = html;
  }

  // script.js → animation.js の順に読み込む
  // （async = false にすると、後から足した script でも、足した順に動く）
  function loadScript() {
    scripts.forEach(function (src) {
      var script = document.createElement('script');
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
    });
  }

  // ヘッダー・フッターを取りにいく
  // ※ 失敗したときのエラーは insertParts でまとめて出すので、ここでは「処理していないエラー」の警告だけ止めておく
  function startLoading() {
    var loading = Promise.all([get(headerFile), get(footerFile)]);
    loading.catch(function () {});
    return loading;
  }

  // 受け取った HTML を目印の場所に入れて、そのあと script.js などを読み込む
  // 読み込めなかったときも、ページのほかの動きは使えるように script.js などは読み込む
  function insertParts(loading) {
    loading
      .then(function (html) {
        put(headerPlace, html[0]);
        put(footerPlace, html[1]);
      })
      .catch(function () {
        console.error('ヘッダー・フッターを読み込めませんでした。Live Server などのサーバーで開いてください。');
      })
      .then(loadScript);
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行 */

  // ページを読み始めた時点で取りにいき、ページの HTML を読み終えたら入れる
  var loading = startLoading();
  document.addEventListener('DOMContentLoaded', function () {
    insertParts(loading);
  });
})();
