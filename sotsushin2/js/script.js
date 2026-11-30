

(function () {
  'use strict';

  /* 1. HTMLとのつながり */

  // スマホのメニュー（右上のボタンで開け閉めする）
  var menuBtn = document.querySelector('.menu');               // 開け閉めするボタン
  var menuPanel = document.querySelector('.menu__panel');      // メニューの中身
  var menuOverlay = document.querySelector('.menu__overlay');  // メニューの外の暗い部分

  // PC のメニュー（ナビの「メニュー」ボタンで、全画面のメニューを開く）
  var pcToggle = document.querySelector('.nav__toggle');                        // 「メニュー」ボタン
  var pcMenu = document.querySelector('.pcmenu');                               // 全画面のメニュー
  var pcClose = pcMenu ? pcMenu.querySelector('.pcmenu__close') : null;         // 「閉じる」ボタン

  // ヘッダー（一番上の大きな写真 .hero を通り過ぎたら is-scrolled を付ける）
  var header = document.querySelector('.header');  // ヘッダー
  var hero = document.querySelector('.hero');      // 一番上の大きな写真

  // プライバシーポリシー（privacy.html）の目次
  var policyLinks = document.querySelectorAll('.policy_index_link');  // 目次のリンク ← 今読んでいる見出しに is-current

  // 予約ページ（reservation.html）
  var calDays = document.getElementById('calDays');                // カレンダーの日付を並べる場所
  var calMonth = document.getElementById('calMonth');              // 「2026年 10月」 ← 今出している月
  var calPrev = document.getElementById('calPrev');                // 前の月へ
  var calNext = document.getElementById('calNext');                // 次の月へ
  var reserveSummary = document.getElementById('reserveSummary');  // 「10月3日（金）13:00〜　2名」 ← 選んだ日時・人数
  var reserveCourse = document.getElementById('reserveCourse');    // 「〇〇（お一人様 ¥〇〇）」 ← 選んだコース
  var reserveNext = document.getElementById('reserveNext');        // お客様情報の画面へ進むボタン

  // フリガナの欄（予約・お問い合わせ）
  var kanaInputs = document.querySelectorAll('input[name="kana"]');  // フリガナの入力欄 ← カタカナに直す

  // 予約のお客様情報（reservation_info.html）
  var guestForm = document.getElementById('guestForm');  // お客様情報のフォーム

  // 予約の確認画面・完了画面
  var reserveTargets = document.querySelectorAll('[data-reserve]');               // data-reserve="〇〇" の場所 ← 保存した予約の内容
  var reserveNameEl = document.querySelector('[data-reserve="name"]');            // お名前を出す場所（確認画面・完了画面）
  var reserveNumberEl = document.querySelector('[data-reserve="number"]');        // 予約番号を出す場所（完了画面）
  var reserveConfirmBtn = document.getElementById('reserveConfirm');              // 「予約を確定する」ボタン

  // お問い合わせ
  var contactForm = document.getElementById('contactForm');           // 入力画面のフォーム（contact.html）
  var contactTargets = document.querySelectorAll('[data-contact]');   // data-contact="〇〇" の場所 ← 保存したお問い合わせの内容
  var contactDoneEl = document.querySelector('.done');                // 完了画面の目印
  var contactSendBtn = document.getElementById('contactSend');        // 確認画面の「送信する」ボタン

  // news / column / beans の一覧
  var pagerList = document.querySelector('[data-pager]');      // 記事の一覧 ← data-pager="8" で 1ページの数
  var pagerNav = document.querySelector('.pager');             // ページ番号を作る場所
  var catTabs = document.querySelectorAll('input[name="cat"]');  // カテゴリのタブ（ラジオボタン）

  // トップに戻るボタン
  var pagetopBtn = document.querySelector('.pagetop');  // 少しスクロールしたら出す

  // 使う要素があるかどうか（ないページでは、その動きを付けない）
  var hasMenu = !!(menuBtn && menuPanel && menuOverlay);
  var hasPcMenu = !!(pcToggle && pcMenu);
  var hasHeader = !!(header && hero);
  var hasPolicy = policyLinks.length > 0;
  var hasCalendar = !!(calDays && calMonth && calPrev && calNext && reserveSummary && reserveCourse && reserveNext);
  var hasKana = kanaInputs.length > 0;
  var hasGuestForm = !!guestForm;
  var hasReserveView = reserveTargets.length > 0;
  var hasReserveConfirm = !!reserveConfirmBtn;
  var hasContactForm = !!contactForm;
  var hasContactView = contactTargets.length > 0;
  var hasContactSend = !!contactSendBtn;
  var hasPager = !!(pagerList && pagerNav);
  var hasPagetop = !!pagetopBtn;

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 2. データ入力
       week          : 曜日の表示（日曜から順に）
       closedDays    : 定休日の曜日（0：日曜 〜 6：土曜。1 = 月曜、4 = 木曜）
       guestFields   : 予約のお客様情報で保存する入力欄の name
       contactFields : お問い合わせで保存する入力欄の name */
  var week = ['日', '月', '火', '水', '木', '金', '土'];
  var closedDays = [1, 4];
  var guestFields = ['name', 'kana', 'email', 'tel', 'allergy', 'request'];
  var contactFields = ['name', 'kana', 'email', 'tel', 'company', 'message'];

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 3. コード（関数） */

  /* --- スマホのメニュー --- */

  // メニューを開く（true）／閉じる（false）
  // ※ html に is-menuOpen を付けて、開いているあいだは後ろの画面がスクロールしないようにする
  function setMenuState(isOpen) {
    menuBtn.classList.toggle('is-open', isOpen);
    menuPanel.classList.toggle('is-open', isOpen);
    menuOverlay.classList.toggle('is-open', isOpen);
    document.documentElement.classList.toggle('is-menuOpen', isOpen);
  }

  // スマホのメニューの開け閉めを付ける
  function setupMenu() {
    // ボタンを押すたびに、開く・閉じるを切り替える
    menuBtn.addEventListener('click', function () {
      setMenuState(!menuBtn.classList.contains('is-open'));
    });

    // メニューの外（暗い部分）を押したら閉じる
    menuOverlay.addEventListener('click', function () {
      setMenuState(false);
    });

    // メニューの中のリンクを押したら閉じる（同じページ内のリンクのときに、開いたままにならないように）
    menuPanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    // Esc キーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenuState(false);
    });

    // 画面の幅が 768px をまたいで変わったら閉じる（スマホ ⇔ PC の切り替えで開いたまま残らないように）
    window.matchMedia('(max-width: 768px)').addEventListener('change', function () {
      setMenuState(false);
    });
  }

  /* --- PC のメニュー --- */

  // メニューを開く（true）／閉じる（false）
  // キーボードで操作する人のために、開いたら「閉じる」ボタン、閉じたら「メニュー」ボタンへフォーカスを移す
  function setPcMenuState(isOpen) {
    pcMenu.classList.toggle('is-open', isOpen);
    pcToggle.setAttribute('aria-expanded', isOpen);
    document.documentElement.classList.toggle('is-menuOpen', isOpen);
    (isOpen ? pcClose : pcToggle).focus();
  }

  // 開いているときだけ閉じる（閉じているときにフォーカスが勝手に動かないように）
  function closePcMenu() {
    if (pcMenu.classList.contains('is-open')) setPcMenuState(false);
  }

  // PC のメニューの開け閉めを付ける
  function setupPcMenu() {
    pcToggle.addEventListener('click', function () {
      setPcMenuState(true);
    });

    pcClose.addEventListener('click', closePcMenu);

    // メニューの中のリンクを押したら閉じる
    pcMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closePcMenu);
    });

    // Esc キーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePcMenu();
    });

    // スマホの幅に変わったら閉じる
    window.matchMedia('(max-width: 768px)').addEventListener('change', closePcMenu);
  }

  /* --- ヘッダー --- */

  // 写真の下の端から 60px 手前まで来たら、ヘッダーの見た目を切り替える
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > hero.offsetHeight - 60);
  }

  // スクロールするたびに切り替える
  function setupHeader() {
    // passive: true … スクロールを止めない処理だとブラウザに伝えて、動きを軽くする
    window.addEventListener('scroll', updateHeader, { passive: true });

    // 途中の位置で開いたとき（再読み込みなど）のために、最初に一回動かしておく
    updateHeader();
  }

  /* --- プライバシーポリシーの目次 --- */

  // 今読んでいる見出しのリンクに is-current を付ける
  // 見出しが画面の上から 30%〜40% のあたりに来たら「今読んでいるところ」とする
  function setupPolicyIndex() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        policyLinks.forEach(function (link) {
          link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    // 目次のリンク先（href="#〇〇"）の見出しを見張る
    policyLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) observer.observe(target);
    });
  }

  /* --- 予約ページ（コース・日付・人数・時間を選んで、お客様情報の画面へ進む）---
     選んだ内容は sessionStorage の melReserve に保存して、次のページへ持っていく */

  var today;         // 今日の 0時0分（時間で比べないように）
  var calStart;      // カレンダーで出せる最初の月（今月）
  var calEnd;        // カレンダーで出せる最後の月（再来月）
  var reserveSaved;  // 保存している予約の内容
  var selectedDate;  // 選んだ日（まだ選んでいないときは null）
  var viewMonth;     // 今カレンダーに出している月

  // 今日の日付と、前に選んだ内容を読み込む
  function loadReserveChoice() {
    var now = new Date();
    today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    calStart = new Date(today.getFullYear(), today.getMonth(), 1);
    calEnd = new Date(today.getFullYear(), today.getMonth() + 2, 1);
    reserveSaved = JSON.parse(sessionStorage.getItem('melReserve') || '{}');

    // 予約完了後に戻ってきたときは、前回の内容を消す
    if (reserveSaved.number) {
      reserveSaved = {};
      sessionStorage.removeItem('melReserve');
    }

    // 前に選んだ内容を戻す（お客様情報の画面から「変更する」で戻ったとき）
    selectedDate = reserveSaved.date ? new Date(reserveSaved.date[0], reserveSaved.date[1], reserveSaved.date[2]) : null;
    if (selectedDate && selectedDate < today) selectedDate = null;  // もう過ぎた日は選び直してもらう

    // 今カレンダーに出している月（選んだ日があればその月、なければ今月）
    viewMonth = selectedDate ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1) : new Date(calStart);

    // コース・人数・時間のラジオボタンも、前に選んだものにチェックを戻す
    ['course', 'people', 'time'].forEach(function (name) {
      var input = document.querySelector('input[name="' + name + '"][value="' + reserveSaved[name] + '"]');
      if (input) input.checked = true;
    });
  }

  // カレンダーを作り直す（月を切り替えたとき・日を選んだときに呼ぶ）
  function renderCalendar() {
    var y = viewMonth.getFullYear();
    var m = viewMonth.getMonth();
    var first = new Date(y, m, 1).getDay();      // 1日の曜日
    var last = new Date(y, m + 1, 0).getDate();  // 月の最後の日（次の月の 0日 = 今月の最終日）

    calMonth.textContent = y + '年 ' + (m + 1) + '月';

    // 今月より前・再来月より後へは進めないようにする
    calPrev.disabled = viewMonth.getTime() <= calStart.getTime();
    calNext.disabled = viewMonth.getTime() >= calEnd.getTime();
    calDays.innerHTML = '';

    // 1日の曜日まで、空のマスを並べる
    for (var i = 0; i < first; i++) {
      calDays.appendChild(document.createElement('span'));
    }

    // 日付のボタンを並べる（過ぎた日・定休日は押せなくする）
    for (var d = 1; d <= last; d++) {
      var date = new Date(y, m, d);
      var day = document.createElement('button');
      day.type = 'button';
      day.className = 'cal_day';
      day.textContent = d;
      day.disabled = date < today || closedDays.indexOf(date.getDay()) !== -1;
      day.classList.toggle('is-selected', !!selectedDate && date.getTime() === selectedDate.getTime());
      calDays.appendChild(day);
    }
  }

  // 下の「選んだ内容」の文と、次へ進むボタンを更新する
  function updateReserveSummary() {
    var course = document.querySelector('input[name="course"]:checked');
    var time = document.querySelector('input[name="time"]:checked');
    var people = document.querySelector('input[name="people"]:checked');
    var isReady = course && selectedDate && time && people;  // 全部選んだら true

    // 例：10月3日（金）13:00〜　2名
    if (isReady) {
      reserveSummary.textContent = (selectedDate.getMonth() + 1) + '月' + selectedDate.getDate() + '日（' + week[selectedDate.getDay()] + '）' + time.value + '〜　' + people.value + '名';
    } else {
      reserveSummary.textContent = 'コース・日付・人数・時間を選択してください';
    }

    // 選んだコースと料金（お一人様）を、日時の下に出す
    reserveCourse.textContent = (course ? course.value + '（お一人様 ¥' + course.dataset.price + '）' : 'コース未選択') + ' ／ MEL COFFEE（四ツ橋）';

    // 全部選ぶまでは、次へ進むボタンを薄くしておく
    reserveNext.classList.toggle('is-disabled', !isReady);
    reserveNext.setAttribute('aria-disabled', !isReady);
  }

  // 日付を押したとき（日付のボタンは作り直すので、外側の #calDays でまとめて受け取る）
  function onDayClick(e) {
    var day = e.target.closest('.cal_day');
    if (!day || day.disabled) return;
    selectedDate = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), Number(day.textContent));
    renderCalendar();
    updateReserveSummary();
  }

  // 選んだ内容を保存して、お客様情報の画面へ
  function saveReserveChoice(e) {
    var course = document.querySelector('input[name="course"]:checked');
    var time = document.querySelector('input[name="time"]:checked');
    var people = document.querySelector('input[name="people"]:checked');

    // まだ選んでいないものがあるときは、ページを移らない
    if (!course || !selectedDate || !time || !people) {
      e.preventDefault();
      return;
    }

    reserveSaved.course = course.value;
    reserveSaved.price = course.dataset.price;
    reserveSaved.date = [selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()];  // [年, 月（0〜11）, 日]
    reserveSaved.time = time.value;
    reserveSaved.people = people.value;
    sessionStorage.setItem('melReserve', JSON.stringify(reserveSaved));
  }

  // 予約ページの動きを付けて、カレンダーと下の文を出す
  function setupCalendar() {
    loadReserveChoice();

    calDays.addEventListener('click', onDayClick);

    // 前の月へ
    calPrev.addEventListener('click', function () {
      viewMonth.setMonth(viewMonth.getMonth() - 1);
      renderCalendar();
    });

    // 次の月へ
    calNext.addEventListener('click', function () {
      viewMonth.setMonth(viewMonth.getMonth() + 1);
      renderCalendar();
    });

    // コース・時間・人数を選び直したら、下の文を更新する
    document.querySelectorAll('input[name="course"], input[name="time"], input[name="people"]').forEach(function (input) {
      input.addEventListener('change', updateReserveSummary);
    });

    reserveNext.addEventListener('click', saveReserveChoice);

    // 開いたときに、カレンダーと下の文を出しておく
    renderCalendar();
    updateReserveSummary();
  }

  /* --- フリガナの欄（カタカナだけにする）---
     ※ カタカナ以外が入っていると送信できないのは、HTML の pattern で決めている */

  // ひらがな・半角カタカナを、全角カタカナに直す
  function toKatakana(text) {
    return text.normalize('NFKC').replace(/[ぁ-ゖ]/g, function (s) {
      return String.fromCharCode(s.charCodeAt(0) + 0x60);
    });
  }

  // フリガナの入力欄1つに、カタカナに直す動きを付ける
  function setupKana(input) {
    var isComposing = false;

    // 直す必要があるときだけ書き換える（毎回書き換えると、カーソルが最後に飛んでしまう）
    function fix() {
      var text = toKatakana(input.value);
      if (text !== input.value) input.value = text;
    }

    // 日本語入力の変換中は直さない（変換が終わってから直す）
    input.addEventListener('compositionstart', function () {
      isComposing = true;
    });

    input.addEventListener('compositionend', function () {
      isComposing = false;
      fix();
    });

    // 入力するたびに直す。前に出したエラーの文も消しておく（消さないと、直しても送信できない）
    input.addEventListener('input', function () {
      if (!isComposing) fix();
      input.setCustomValidity('');
    });

    // カタカナ以外が入っているときに出す文
    input.addEventListener('invalid', function () {
      if (input.validity.patternMismatch) input.setCustomValidity('カタカナで入力してください（例：ヤマダ タロウ）');
    });
  }

  /* --- フォームの共通 --- */

  // 前に入力した内容を、フォームの欄に戻す（確認画面から「修正する」で戻ったとき）
  function restoreFields(form, fields, saved) {
    fields.forEach(function (key) {
      if (saved[key]) form.elements[key].value = saved[key];
    });
  }

  // フォームの欄の内容を、saved に入れる（前後の空白は消して保存）
  function readFields(form, fields, saved) {
    fields.forEach(function (key) {
      saved[key] = form.elements[key].value.trim();
    });
  }

  /* --- 予約のお客様情報（reservation_info.html）---
     入力した内容を、予約ページで選んだ内容と同じ melReserve に足して保存する */

  function setupGuestForm() {
    var saved = JSON.parse(sessionStorage.getItem('melReserve') || '{}');

    restoreFields(guestForm, guestFields, saved);

    // 送信ボタンを押したら、サーバーへは送らずに保存だけして、確認画面（form の action）へ移る
    // ※ 入力していない欄などのチェックは HTML の required などでしているので、ここに来るのは問題がないときだけ
    guestForm.addEventListener('submit', function (e) {
      e.preventDefault();

      readFields(guestForm, guestFields, saved);
      sessionStorage.setItem('melReserve', JSON.stringify(saved));

      location.href = guestForm.getAttribute('action');
    });
  }

  /* --- 予約の確認画面・完了画面 --- */

  // 必要な内容がまだ入っていないときに、戻すページを返す（戻さなくてよいときは ''）
  function getReserveBackPage(saved) {
    // 日付・コースを選んでいない → 予約ページへ
    if (!saved.date || !saved.course) return './reservation.html';

    // お名前を入れる場所があるのに、お客様情報を入力していない → お客様情報の画面へ
    if (reserveNameEl && !saved.name) return './reservation_info.html';

    // 予約番号を出す場所（完了画面）があるのに、まだ確定していない → 確認画面へ
    if (reserveNumberEl && !saved.number) return './reservation_confirm.html';

    return '';
  }

  // data-reserve の名前ごとに、出す文を作る
  function makeReserveValues(saved) {
    var date = new Date(saved.date[0], saved.date[1], saved.date[2]);

    return {
      datetime: date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日（' + week[date.getDay()] + '）' + saved.time + '〜',
      course: saved.course + '（お一人様 ¥' + saved.price + '・税込）',
      people: saved.people + '名',
      name: saved.name + '（' + saved.kana + '）',
      email: saved.email,
      tel: saved.tel,
      allergy: saved.allergy || 'なし',
      request: saved.request || 'なし',
      number: saved.number
    };
  }

  // data-reserve="〇〇" の付いた場所に、保存した予約の内容を入れる
  function showReserve() {
    var saved = JSON.parse(sessionStorage.getItem('melReserve') || '{}');
    var back = getReserveBackPage(saved);

    // ※ replace を使うと、ブラウザの「戻る」でこのページに戻ってこない
    if (back) {
      location.replace(back);
      return;
    }

    var values = makeReserveValues(saved);

    // 例：<dd data-reserve="people"></dd> → 「2名」
    reserveTargets.forEach(function (target) {
      target.textContent = values[target.dataset.reserve];
    });
  }

  // 予約番号を作る（例：MEL-20261003-0427）
  // MEL-予約日（年・月・日を2桁ずつ）-ランダムな4桁の数字
  // ※ ('0' + 数字).slice(-2) で、「3」を「03」のように2桁にそろえている
  function makeReserveNumber(d) {
    return 'MEL-' + d[0] + ('0' + (d[1] + 1)).slice(-2) + ('0' + d[2]).slice(-2) + '-' + ('000' + Math.floor(Math.random() * 10000)).slice(-4);
  }

  // 「予約を確定する」を押したら、予約番号をつけて保存する
  // ※ メールを送る処理は mail.js
  function setupReserveConfirm() {
    reserveConfirmBtn.addEventListener('click', function () {
      var saved = JSON.parse(sessionStorage.getItem('melReserve') || '{}');
      saved.number = makeReserveNumber(saved.date);
      sessionStorage.setItem('melReserve', JSON.stringify(saved));
    });
  }

  /* --- お問い合わせの入力画面（contact.html）---
     入力した内容は sessionStorage の melContact に保存して、確認画面へ持っていく */

  function setupContactForm() {
    var saved = JSON.parse(sessionStorage.getItem('melContact') || '{}');

    // 送信後に戻ってきたときは、前回の内容を消す
    if (saved.sent) {
      saved = {};
      sessionStorage.removeItem('melContact');
    }

    restoreFields(contactForm, contactFields, saved);

    // お問い合わせの種別（ラジオボタン）も、前に選んだものにチェックを戻す
    var kind = contactForm.querySelector('input[name="kind"][value="' + saved.kind + '"]');
    if (kind) kind.checked = true;

    // 採用ページの「BECOME A CREW」（contact.html?kind=Recruit）から来たときは、種別を「採用」にしておく
    var kindParam = new URLSearchParams(location.search).get('kind');
    var kindFromUrl = kindParam && document.getElementById('kind' + kindParam);
    if (kindFromUrl) kindFromUrl.checked = true;

    // 送信ボタンを押したら、サーバーへは送らずに保存だけして、確認画面（form の action）へ移る
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      saved.kind = contactForm.elements.kind.value;
      readFields(contactForm, contactFields, saved);
      sessionStorage.setItem('melContact', JSON.stringify(saved));

      location.href = contactForm.getAttribute('action');
    });
  }

  /* --- お問い合わせの確認画面・完了画面 --- */

  // data-contact="〇〇" の付いた場所に、保存した内容を入れる
  function showContact() {
    var saved = JSON.parse(sessionStorage.getItem('melContact') || '{}');

    // 入力がまだのときは入力ページへ、送信前に完了ページを開いたときは確認ページへ戻す
    if (!saved.name) {
      location.replace('./contact.html');
      return;
    }

    if (contactDoneEl && !saved.sent) {
      location.replace('./contact_confirm.html');
      return;
    }

    // 入力しなかった欄（会社名など）は「—」と出す
    contactTargets.forEach(function (target) {
      target.textContent = saved[target.dataset.contact] || '—';
    });
  }

  // 「送信する」を押したら「送信済み」の目印を付ける（完了画面を開いてよいか・入力画面で内容を消すかの判断に使う）
  // ※ メールを送る処理は mail.js
  function setupContactSend() {
    contactSendBtn.addEventListener('click', function () {
      var saved = JSON.parse(sessionStorage.getItem('melContact') || '{}');
      saved.sent = true;
      sessionStorage.setItem('melContact', JSON.stringify(saved));
    });
  }

  /* --- news / column / beans の一覧（カテゴリの絞り込みと、ページ番号での切り替え）--- */

  var perPage;      // 1ページに出す数（data-pager="8" など）
  var pagerItems;   // 一覧の記事を全部
  var pagerOthers;  // 一覧の外にある記事（column の PICK UP）。絞り込みだけする
  var currentCat;   // 今のカテゴリ（'all' はすべて）
  var currentPage;  // 今のページ番号

  // 一覧の記事を集めて、URL の ?cat=event&page=2 から、前に見ていた状態を戻す
  function loadPagerState() {
    perPage = Number(pagerList.dataset.pager);
    pagerItems = Array.prototype.slice.call(pagerList.children);
    pagerOthers = Array.prototype.filter.call(document.querySelectorAll('[data-cat]'), function (el) {
      return !pagerList.contains(el);
    });

    var params = new URLSearchParams(location.search);
    currentCat = params.get('cat') || 'all';
    currentPage = Number(params.get('page')) || 1;
    var tab = document.getElementById('cat-' + currentCat);

    // URL のカテゴリに合うタブがなければ、「すべて」にする
    if (tab) {
      tab.checked = true;
    } else {
      currentCat = 'all';
    }
  }

  // 今選んでいるカテゴリの記事なら true
  function matchCat(el) {
    return currentCat === 'all' || el.dataset.cat === currentCat;
  }

  // ページを切り替えるボタンを作る（押したら target のページへ）
  function makePagerButton(className, label, target) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pager_btn ' + className;
    btn.setAttribute('aria-label', label);

    btn.addEventListener('click', function () {
      currentPage = target;
      renderPager(true);
    });

    return btn;
  }

  // ページ番号を作り直す（1ページしかないときは、ページ番号を出さない）
  function renderPagerNumbers(total) {
    pagerNav.innerHTML = '';
    if (total <= 1) return;

    // 最初のページでなければ「前へ」
    if (currentPage > 1) pagerNav.appendChild(makePagerButton('pager_prev', '前のページ', currentPage - 1));

    // ページ番号は、ある数の分だけ並べる
    for (var num = 1; num <= total; num++) {
      var el;

      // 今のページはボタンにせず、ただの数字にする
      if (num === currentPage) {
        el = document.createElement('span');
        el.className = 'pager_btn is-current';
        el.setAttribute('aria-current', 'page');
        el.textContent = num;
      } else {
        el = makePagerButton('', num + 'ページ目', num);
        el.textContent = num;
      }

      pagerNav.appendChild(el);
    }

    // 最後のページでなければ「次へ」
    if (currentPage < total) pagerNav.appendChild(makePagerButton('pager_next', '次のページ', currentPage + 1));
  }

  // 今の状態を URL に残す（記事から「戻る」で戻ったとき、同じページを開くため）
  // ※ 「すべて」と1ページ目は書かない。replaceState はページを読み直さずに URL だけ書き換える
  function savePagerUrl() {
    var query = [];
    if (currentCat !== 'all') query.push('cat=' + currentCat);
    if (currentPage > 1) query.push('page=' + currentPage);
    history.replaceState(null, '', location.pathname + (query.length ? '?' + query.join('&') : ''));
  }

  // 一覧とページ番号を出し直す（scroll が true のときは、一覧の頭までスクロールする）
  function renderPager(scroll) {
    var shown = pagerItems.filter(matchCat);                      // 今のカテゴリの記事
    var total = Math.max(1, Math.ceil(shown.length / perPage));  // 全部で何ページか（記事が0件でも1ページ）
    currentPage = Math.min(Math.max(currentPage, 1), total);     // ありえないページ番号（0 や 99 など）は、1〜最後のページにおさめる

    // いったん全部かくして、今のページの分だけ出す
    pagerItems.forEach(function (el) {
      el.style.display = 'none';
    });

    shown.slice((currentPage - 1) * perPage, currentPage * perPage).forEach(function (el) {
      el.style.display = '';
    });

    // 一覧の外の記事は、カテゴリが合うものだけ出す
    pagerOthers.forEach(function (el) {
      el.style.display = matchCat(el) ? '' : 'none';
    });

    renderPagerNumbers(total);
    savePagerUrl();

    // ページを切り替えたら、一覧の頭まで戻る
    // （- 160 は、一覧の頭がヘッダーに隠れないようにするための余白）
    // ※ ゆっくり動かすのは CSS（common.css の scroll-behavior: smooth）
    if (scroll) {
      window.scrollTo(0, pagerList.getBoundingClientRect().top + window.scrollY - 160);
    }
  }

  // 一覧の動きを付けて、最初の一覧を出す
  function setupPager() {
    loadPagerState();

    // タブを切り替えたら、そのカテゴリの1ページ目を出す（id="cat-event" → 'event'）
    catTabs.forEach(function (input) {
      input.addEventListener('change', function () {
        currentCat = input.id.replace('cat-', '');
        currentPage = 1;
        renderPager(false);
      });
    });

    // 開いたときは、スクロールせずに出す
    renderPager(false);
  }

  /* --- トップに戻るボタン（少しスクロールしたら出して、押したらページの一番上へ戻る）--- */

  // 400px より下までスクロールしたら出す
  function togglePagetop() {
    pagetopBtn.classList.toggle('is-visible', window.scrollY > 400);
  }

  // ページの一番上へ戻る
  // ※ ゆっくり動かすのは CSS（common.css の scroll-behavior: smooth）。
  //   動きを減らす設定にしている人には、animation.css でなめらかなスクロールを止めている
  function scrollToTop() {
    window.scrollTo(0, 0);
  }

  function setupPagetop() {
    window.addEventListener('scroll', togglePagetop, { passive: true });
    togglePagetop();  // 途中の位置で開いたときのために、最初に一回動かしておく

    pagetopBtn.addEventListener('click', scrollToTop);
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行（上から順に動く） */
  if (hasMenu) setupMenu();
  if (hasPcMenu) setupPcMenu();
  if (hasHeader) setupHeader();
  if (hasPolicy) setupPolicyIndex();
  if (hasCalendar) setupCalendar();
  if (hasKana) kanaInputs.forEach(setupKana);
  if (hasGuestForm) setupGuestForm();
  if (hasReserveView) showReserve();
  if (hasReserveConfirm) setupReserveConfirm();
  if (hasContactForm) setupContactForm();
  if (hasContactView) showContact();
  if (hasContactSend) setupContactSend();
  if (hasPager) setupPager();
  if (hasPagetop) setupPagetop();
})();
