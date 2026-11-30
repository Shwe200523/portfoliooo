/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  メール送信（予約・お問い合わせ）
   確認画面の「予約を確定する」「送信する」を押したときに、
   入力内容を Google Apps Script へ送る。
   Apps Script 側で、
     ・受け取り用の学校のメール（2505047@i-seifu.jp）へ、入力内容のメール
     ・送信した人へ、「内容を確認しました」の自動返信メール
   の2通を送る。

   ※ 確認画面の </body> の直前で読み込む（ページの要素を使うため）
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  /* 1. HTMLとのつながり */
  var sendBtns = document.querySelectorAll('#reserveConfirm, #contactSend');  // 送信するボタン ← 予約を確定する / 送信する
  var confirmRows = document.querySelectorAll('.confirm_row');               // 確認画面の表の1行ずつ ← dt：項目名、dd：内容（中身は script.js が入れる）
  if (!sendBtns.length) return;  // 送信するボタンがないページでは何もしない

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 2. データ入力 */

  // Apps Script を「ウェブアプリ」として公開したときの URL（https://script.google.com/macros/s/…/exec）
  var MAIL_URL = 'https://script.google.com/macros/s/AKfycbw5RX7sBXB0_1uPCXxN-v9TzITvFZAM9Fh3k91igQxKTW5cAhr9_Z7fk21eaMW7RNHMDQ/exec';

  // ボタンの id ごとに、送る内容の種類と sessionStorage の名前をまとめておく
  //   type    : reservation（予約）／ contact（お問い合わせ）
  //   storage : 入力内容を保存している sessionStorage の名前
  var forms = {
    reserveConfirm: { type: 'reservation', storage: 'melReserve' },
    contactSend: { type: 'contact', storage: 'melContact' }
  };

  // 送信できなかったときに出す文
  var errorText = '送信できませんでした。時間をおいてもう一度お試しいただくか、melcoffee.r@gmail.com までご連絡ください。';

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 3. コード（関数） */

  // 二重送信を防ぐための目印
  var isSending = false;

  // 確認画面の表（dt：項目名、dd：内容）を、[['項目名', '内容'], ...] の形にする
  // ※ dd の中身は script.js が入れているので、ここではそれを読むだけ
  function getRows() {
    var rows = [];

    confirmRows.forEach(function (row) {
      var label = row.querySelector('dt');
      var value = row.querySelector('dd');
      if (label && value) rows.push([label.textContent.trim(), value.textContent.trim()]);
    });

    return rows;
  }

  // ボタンの下にエラーの文を出す（もう出ているときは文だけ入れ替える）
  function showError(btn, text) {
    var error = document.querySelector('.mail_error');

    if (!error) {
      error = document.createElement('p');
      error.className = 'mail_error';
      error.setAttribute('role', 'alert');
      btn.parentNode.insertAdjacentElement('afterend', error);
    }

    error.textContent = text;
  }

  // 送信に失敗したときに、script.js が保存した「送信済み」の目印を元に戻す
  // （戻さないと、入力画面に戻ったときに内容が消えてしまう）
  function resetSaved(setting) {
    var saved = JSON.parse(sessionStorage.getItem(setting.storage) || '{}');

    if (setting.type === 'reservation') delete saved.number;
    if (setting.type === 'contact') delete saved.sent;

    sessionStorage.setItem(setting.storage, JSON.stringify(saved));
  }

  // 送る内容を作る
  function makeData(setting) {
    var saved = JSON.parse(sessionStorage.getItem(setting.storage) || '{}');

    return {
      type: setting.type,          // reservation（予約）／ contact（お問い合わせ）
      name: saved.name || '',      // 自動返信メールの宛名
      email: saved.email || '',    // 自動返信メールの宛先
      number: saved.number || '',  // 予約番号（予約のときだけ）
      rows: getRows()              // 確認画面の表の内容
    };
  }

  // ボタンを「送信中」の見た目にする（true）／元に戻す（false）
  function setSending(btn, sending, label) {
    isSending = sending;

    if (sending) {
      btn.classList.add('is-sending');
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = '送信中…';
    } else {
      btn.classList.remove('is-sending');
      btn.removeAttribute('aria-disabled');
      btn.innerHTML = label;
    }
  }

  // Apps Script へ送って、送れたら完了画面へ。失敗したらボタンを戻してエラーを出す
  // Content-Type を text/plain にすると、Apps Script へそのまま送れる
  // （application/json にすると、ブラウザの事前確認で止められてしまう）
  function send(btn, setting) {
    var label = btn.innerHTML;
    var data = makeData(setting);

    // 送信中はボタンを押せなくして、文字を変える
    setSending(btn, true);

    fetch(MAIL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (result) {
        if (!result.ok) throw new Error(result.error || 'send failed');

        // 送信できたら完了画面へ
        location.href = btn.getAttribute('href');
      })
      .catch(function (err) {
        console.error('mail.js：送信できませんでした', err);

        resetSaved(setting);
        setSending(btn, false, label);
        showError(btn, errorText);
      });
  }

  // ボタンが押されたとき
  function onClick(e) {
    var btn = e.target.closest('#reserveConfirm, #contactSend');
    if (!btn) return;

    // 完了画面へのページ移動を止めて、送信が終わってから移動する
    e.preventDefault();
    if (isSending) return;

    send(btn, forms[btn.id]);
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行 */

  // ボタンのクリックは document で受け取る
  // ※ ボタン自体に付いている script.js の処理（予約番号をつける・送信済みにする）が先に動くので、
  //   ここでは保存された後の内容を読める
  document.addEventListener('click', onClick);
})();
