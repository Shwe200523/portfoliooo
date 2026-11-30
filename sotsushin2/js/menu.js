/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  menu（トップページ）
   下の menuData から、店舗ごとのタブとメニューを作って #menu に入れる。
   豆や価格を入れ替えるときは、menuData だけ直せばOK
   「日本語 / English」のボタンで、ことばを切りかえられる
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  /* 1. HTMLとのつながり */
  var subEl = document.getElementById('menuSub');        // 小見出し ← texts の sub
  var langBtns = document.querySelectorAll('.shopmenu_lang_btn');  // 日本語 / English のボタン ← data-lang（ja / en）
  var tabBox = document.getElementById('menuTabs');      // タブのボタンを入れる場所 ← name
  var panelBox = document.getElementById('menuPanels');  // メニューの中身を入れる場所 ← groups・link
  var shopLinks = document.querySelectorAll('[data-shop]');  // 店舗カードの「メニューを見る →」 ← id（data-shop と同じ文字）

  if (!tabBox || !panelBox) return;

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 2. データ入力
       ※ 〇〇Ja（ja）は日本語のとき、〇〇En（en）は English のときに出る。なければ ''
       ※ 価格はすべて税込

       id     : 店舗の名前（英数字）。店舗カードの data-shop と同じにする
       name   : タブに出す店舗名（日本語・English どちらも同じ）
       groups : メニューのまとまり（上から順に出る）
         ja / en         : まとまりの見出し（例：フィルターコーヒー / Filter）
         infoJa / infoEn : 見出しの下に小さく出す説明（例：ホット／アイス / HOT / ICED）
         textJa / textEn : 見出しの下に出す説明文
         tiers : 価格帯ごとのまとまり
           price             : 価格帯の見出しに出す価格（例：¥900〜）。なければ ''
           labelJa / labelEn : 価格帯の見出しに出す言葉（例：デイリー / Daily）
           items : メニュー1つずつ
             ja / en         : メニュー名
             descJa / descEn : 精製・味などの説明（小さく出る）
             price   : 価格（右に出る）。なければ ''。2行にしたいときは \n で区切る
             priceJa : 日本語のときだけ価格の書き方を変えたいときに書く（例：1箱）。なければ書かない
       link   : メニューの下に出すリンク（ja / en / href）。なければ書かない */
  var menuData = [
    {
      id: 'roasters',
      name: 'Mel Coffee Roasters',
      groups: [
        {
          ja: 'エスプレッソ',
          en: 'Espresso Base',
          infoJa: 'ホット／アイス（エクストラショット +¥250）',
          infoEn: 'HOT / ICED (Extra Shot +¥250)',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'カフェラテ（エスプレッソブレンド・中煎り）', en: 'Cafe Latte – Espresso Blend (Medium)', descJa: '', descEn: '', price: '¥900' },
                { ja: 'カフェラテ（ゲイシャ エスプレッソブレンド・浅煎り）', en: 'Cafe Latte – Geisha Espresso Blend (Light)', descJa: '', descEn: '', price: '¥1,600' },
                { ja: 'カフェラテ（ゲイシャ シングルオリジン・浅煎り）', en: 'Cafe Latte – Geisha Single Origin (Light)', descJa: '', descEn: '', price: '¥2,100' }
              ]
            }
          ]
        },
        {
          ja: 'フィルターコーヒー',
          en: 'Filter',
          infoJa: 'ホット／アイス',
          infoEn: 'HOT / ICED',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '¥900〜',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'ケニア ギティトゥ AA', en: 'Kenya GITITU AA', descJa: 'ウォッシュト｜甘み、レモン、オレンジ、プラム', descEn: 'Washed – Sweet, Lemon, Orange, Plum', price: '' },
                { ja: 'エチオピア アシャレウ・ギルマ', en: 'Ethiopia Aschalew Girma', descJa: 'ウォッシュト｜ジャスミン、ベルガモット、シトラス、アプリコット', descEn: 'Washed – Jasmine, Bergamot, Citrus, Apricot', price: '' },
                { ja: 'コロンビア アソカムクス（中深煎り）', en: 'Colombia ASOCAMCS (Medium Dark)', descJa: 'ウォッシュト｜ナッツ、紅茶、ほのかなチョコレート', descEn: 'Washed – Nuts, Black tea, Hints of chocolate', price: '' }
              ]
            },
            {
              price: '¥1,600〜',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'コロンビア アレクサンダー・エルナンデス ゲイシャ', en: 'Colombia Alexander Hernandez Geisha', descJa: 'ウォッシュト｜ジャスミン、オレンジ、マスカット、ハチミツ', descEn: 'Washed – Jasmine, Orange, Muscat, Honey', price: '' },
                { ja: 'コスタリカ アグリビッド マイクロミル', en: 'Costa Rica Agrivid Micro Mill', descJa: 'ハニー｜甘いレモン、オレンジ、シトラス', descEn: 'Honey – Sweet lemon, Orange, Citrus', price: '' }
              ]
            },
            {
              price: '¥2,500〜',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'エクアドル フィンカ・ラ・マルケサ シドラ', en: 'Ecuador Finca La Marquesa Sidra', descJa: 'アナエロビック ウォッシュト（モスト・乳酸発酵）｜マンゴー、レモングラス、ヨーグルト', descEn: 'Anaerobic Washed with Mosto & Lactic – Mango, Lemongrass, Yogurt', price: '' },
                { ja: 'パナマ カリテア ゲイシャ', en: 'Panama Kalithea Geisha', descJa: 'ナチュラル｜アプリコット、レモンティー、ジャスミン', descEn: 'Natural – Apricot, Lemon tea, Jasmine', price: '' }
              ]
            }
          ]
        },
        {
          ja: 'コンペティションロット',
          en: 'Competition Lot',
          infoJa: '',
          infoEn: '',
          textJa: 'コーヒーの品評会に出品され、非常に厳しい基準をクリアして評価された、世界基準で美味しい最高品質のコーヒーです。',
          textEn: 'Award-winning lots from coffee competitions, judged under strict standards — top-quality coffee recognized worldwide.',
          tiers: [
            {
              price: '¥3,500〜',
              labelJa: 'トップロット 1（ホット／アイス）',
              labelEn: 'TOP LOT 1 (HOT / ICED)',
              items: [
                { ja: 'パナマ ラ・エスメラルダ プライベートコレクション ゲイシャ', en: 'Panama La Esmeralda Private Collection Geisha', descJa: 'ナチュラル｜ジャスミン、フローラル、チェリー、オレンジ', descEn: 'Natural – Jasmine, Floral, Cherry, Orange', price: '' }
              ]
            },
            {
              price: '¥4,000〜',
              labelJa: 'トップロット 2（ホット／アイス）',
              labelEn: 'TOP LOT 2 (HOT / ICED)',
              items: [
                { ja: 'パナマ アブ GW-2660 ゲイシャ', en: 'Panama ABU GW-2660 Geisha', descJa: 'ウォッシュト｜白ぶどう、オレンジ、キャンディ', descEn: 'Washed – White grape, Orange, Candy', price: '' },
                { ja: 'パナマ アウロマール ゲイシャ', en: 'Panama Auromar Geisha', descJa: 'ウォッシュト｜ジャスミン、ネクタリン、グレープフルーツ', descEn: 'Washed – Jasmine, Nectarine, Grapefruit', price: '' },
                { ja: 'パナマ ドン・ベンジー ロット2 ゲイシャ', en: 'Panama Don Benjie Lot2 Geisha', descJa: 'CMナチュラル｜ジャスミン、ブルーベリー、カシス', descEn: 'CM Natural – Jasmine, Blueberry, Black currant', price: '' },
                { ja: 'パナマ ドン・ベンジー ロット12 ゲイシャ', en: 'Panama Don Benjie Lot12 Geisha', descJa: 'CMナチュラル｜ジャスミン、ブルーベリー、カシス', descEn: 'CM Natural – Jasmine, Blueberry, Black currant', price: '' },
                { ja: 'パナマ フィンカ・デボラ ニルヴァーナ ゲイシャ', en: 'Panama Finca Deborah Nirvana Geisha', descJa: 'アナエロビック ナチュラル｜レッドチェリー、ぶどう、まろやかなチョコレート', descEn: 'Anaerobic Natural – Red cherry, Grape, Mild chocolate', price: '' }
              ]
            },
            {
              price: '¥15,000〜',
              labelJa: 'トップロット 3（ホット）',
              labelEn: 'TOP LOT 3 (HOT)',
              items: [
                { ja: 'パナマ トトゥマス ミルキーウェイ ゲイシャ', en: 'Panama Totumas Milky Way Geisha', descJa: 'ウォッシュト（長時間発酵）｜ジャスミン、オレンジブロッサム、グレープフルーツ', descEn: 'Washed Extended Fermentation – Jasmine, Orange blossom, Grapefruit', price: '' },
                { ja: 'パナマ ヌグオ NF ロット514 ゲイシャ', en: 'Panama Nuguo NF Lot514 Geisha', descJa: 'ナチュラル｜パッションフルーツ、レモングラス、グレープキャンディ', descEn: 'Natural – Passion fruit, Lemongrass, Grape candy', price: '' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'osaka',
      name: 'Mel Coffee Roasters Osaka',
      groups: [
        {
          ja: 'カフェラテ',
          en: 'Cafe Latte',
          infoJa: 'ホット／アイス（エクストラショット ¥250）',
          infoEn: 'Hot / Iced (Extra Shot ¥250)',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'カフェラテ（エスプレッソブレンド・中煎り）', en: 'Cafe Latte – Espresso Blend (Medium)', descJa: 'ミルキーな味わい｜ナッツ、キャラメル、チョコレート', descEn: 'Milky taste – Nuts, Caramel, Chocolate', price: '¥900' },
                { ja: 'カフェラテ（ゲイシャブレンド・浅煎り）', en: 'Cafe Latte – Geisha Blend (Light)', descJa: 'ミルキーな味わい｜ジャスミン、トロピカルフルーツ、ミルクチョコレート', descEn: 'Milky taste – Jasmine, Tropical fruit, Milk chocolate', price: '¥1,600' }
              ]
            }
          ]
        },
        {
          ja: 'ドリップコーヒー',
          en: 'Drip Coffee',
          infoJa: 'ホット／アイス',
          infoEn: 'Hot / Iced',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '¥900',
              labelJa: 'デイリー',
              labelEn: 'Daily',
              items: [
                { ja: 'ケニア キアマバラ AA', en: 'Kenya KIAMABARA AA', descJa: 'ウォッシュト｜レモン、オレンジ、プラム、カシス', descEn: 'Washed – Lemon, Orange, Plum, Cassis', price: '' },
                { ja: 'エチオピア ウォルカ', en: 'Ethiopia Worka', descJa: 'ナチュラル｜オレンジ、チェリー、ラズベリー', descEn: 'Natural – Orange, Cherry, Raspberry', price: '' }
              ]
            },
            {
              price: '¥1,600',
              labelJa: 'デイリー',
              labelEn: 'Daily',
              items: [
                { ja: 'コロンビア マヌエル・アグデロ ゲイシャ', en: 'Colombia Manuel Agudelo Geisha', descJa: 'ウォッシュト｜オレンジ、シトラスジュース、フローラル', descEn: 'Washed – Orange, Citrus juice, Floral', price: '' },
                { ja: 'コロンビア ラ・パルセリータ ゲイシャ', en: 'Colombia La Parcelita Geisha', descJa: 'ウォッシュト｜シトラス、アプリコット、ブラウンシュガー', descEn: 'Washed – Citrus, Apricot, Brown sugar', price: '' }
              ]
            },
            {
              price: '¥2,500',
              labelJa: 'ハンドドリップ または サイフォン',
              labelEn: 'Hand Drip or Siphon',
              items: [
                { ja: 'パナマ アルティエリ カツアイ ロット ROLA', en: 'Panama Altieri Catuai Lot ROLA', descJa: 'ナチュラル（ドライファーメンテーション）｜ジャスミン、ラズベリー、キャンディ、ハチミツ', descEn: 'Natural (Dry Fermentation) – Jasmine, Raspberry, Candy, Honey', price: '' },
                { ja: 'パナマ ハートマン レッドブルボン ロット14', en: 'Panama Hartmann Red Bourbon Lot14', descJa: 'ナチュラル｜チェリー、レモンティー、ハチミツ', descEn: 'Natural – Cherry, Lemon tea, Honey', price: '' }
              ]
            },
            {
              price: '¥4,000',
              labelJa: 'コンペティション',
              labelEn: 'Competition',
              items: [
                { ja: 'エクアドル フィンカ・ソレダッド シドラ', en: 'Ecuador Finca Soledad Sidra', descJa: 'ウェーブ ナチュラル｜ベルガモット、黄桃、プラム', descEn: 'Wave Natural – Bergamot, Yellow peach, Plum', price: '' },
                { ja: 'パナマ アウロマール ゲイシャ', en: 'Panama Auromar Geisha', descJa: 'ナチュラル｜ジャスミン、マスカット、ブルーベリー', descEn: 'Natural – Jasmine, Muscat, Blueberry', price: '' }
              ]
            },
            {
              price: '¥15,000',
              labelJa: 'トップロット・ホットのみ',
              labelEn: 'Top Lot・Hot only',
              items: [
                { ja: 'パナマ ヌグオ NF ロット514 ゲイシャ', en: 'Panama Nuguo NF Lot514 Geisha', descJa: 'ナチュラル｜パッションフルーツ、レモングラス、グレープキャンディ', descEn: 'Natural – Passion fruit, Lemongrass, Grape candy', price: '' }
              ]
            }
          ]
        },
        {
          ja: 'ペストリー',
          en: 'Pastry',
          infoJa: '',
          infoEn: '',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'チョコチップクッキー', en: 'Chocolate Chip Cookie', descJa: 'ポニーポニーハングリー', descEn: 'PONY PONY HUNGRY', price: '¥480' },
                { ja: 'アーモンドクッキー', en: 'Almond Cookie', descJa: 'ポニーポニーハングリー', descEn: 'PONY PONY HUNGRY', price: '¥480' },
                { ja: 'チーズケーキ', en: 'Cheese Cake', descJa: 'パティスリー・アクイユ', descEn: 'pâtisserie accueil', price: '¥670' },
                { ja: 'チョコスフレ', en: 'Chocolate Soufflé', descJa: 'パティスリー・アクイユ', descEn: 'pâtisserie accueil', price: '¥670' }
              ]
            }
          ]
        },
        {
          ja: 'ソフトドリンク',
          en: 'Soft Drink',
          infoJa: '',
          infoEn: '',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: '水', en: 'Water', descJa: '', descEn: '', price: '¥200' },
                { ja: 'りんごジュース', en: 'Apple Juice', descJa: '', descEn: '', price: '¥250' }
              ]
            }
          ]
        },
        {
          ja: 'コーヒー豆',
          en: 'Coffee Beans',
          infoJa: '',
          infoEn: '',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: 'シングルオリジン（浅煎り）',
              labelEn: 'Single Origin (Light)',
              items: [
                { ja: 'ケニア キアマバラ AA', en: 'Kenya KIAMABARA AA', descJa: '', descEn: '', price: '¥2,750 / 200g' },
                { ja: 'エチオピア ウォルカ', en: 'Ethiopia Worka', descJa: '', descEn: '', price: '¥2,950 / 200g' },
                { ja: 'コロンビア マヌエル・アグデロ ゲイシャ', en: 'Colombia Manuel Agudelo Geisha', descJa: '', descEn: '', price: '¥2,600 / 100g\n¥4,350 / 200g' },
                { ja: 'グアテマラ エル・ミラドール ゲイシャ', en: 'Guatemala El Mirador Geisha', descJa: 'ナチュラル｜ピーチ、クランベリー、ベルガモット', descEn: 'Natural – Peach, Cranberry, Bergamot', price: '¥2,850 / 100g' },
                { ja: 'パナマ アルティエリ カツアイ ロット ROLA', en: 'Panama Altieri Catuai Lot ROLA', descJa: '', descEn: '', price: '¥4,300 / 100g' },
                { ja: 'パナマ ハートマン レッドブルボン ロット14', en: 'Panama Hartmann Red Bourbon Lot14', descJa: '', descEn: '', price: '¥5,150 / 100g' },
                { ja: 'エクアドル フィンカ・ソレダッド シドラ', en: 'Ecuador Finca Soledad Sidra', descJa: '', descEn: '', price: '¥12,250 / 100g' },
                { ja: 'パナマ アウロマール ゲイシャ', en: 'Panama Auromar Geisha', descJa: '', descEn: '', price: '¥12,800 / 200g' },
                { ja: 'パナマ ドス・ヘフェス ゲイシャ', en: 'Panama Dos Jefes Geisha', descJa: 'ナチュラル｜ジャスミン、グレープフルーツ、ブルーベリー', descEn: 'Natural – Jasmine, Grapefruit, Blueberry', price: '¥11,000 / 100g' },
                { ja: 'パナマ ヌグオ NF ロット514 ゲイシャ', en: 'Panama Nuguo NF Lot514 Geisha', descJa: '', descEn: '', price: '¥43,000 / 50g' }
              ]
            },
            {
              price: '',
              labelJa: 'ブレンド',
              labelEn: 'Blend',
              items: [
                { ja: 'アサイリブレンド（浅煎り）', en: 'ASAIRI Blend (Light)', descJa: 'チェリー、オレンジ、フローラル', descEn: 'Cherry, Orange, Floral', price: '¥1,780 / 200g' },
                { ja: 'エスプレッソブレンド（中煎り）', en: 'Espresso Blend (Medium)', descJa: 'ナッツ、ミルクチョコレート、ほのかなシトラス', descEn: 'Nuts, Milk chocolate, Trace of citrus', price: '¥1,780 / 200g' },
                { ja: 'キセツブレンド（中深煎り）', en: 'KISETSU Blend (Medium Dark)', descJa: 'ミックスナッツ、ダークチョコレート、キャラメル', descEn: 'Mix nuts, Dark chocolate, Caramel', price: '¥1,780 / 200g' }
              ]
            },
            {
              price: '',
              labelJa: 'ギフト',
              labelEn: 'Gift',
              items: [
                { ja: 'ドリップパック（バラエティ）', en: 'Drip Pack – Variety', descJa: '', descEn: '', price: '¥1,950 / 1box', priceJa: '¥1,950 / 1箱' },
                { ja: 'カフェラテベース', en: 'Cafe Latte Base', descJa: '', descEn: '', price: '¥1,900 / 1bottle', priceJa: '¥1,900 / 1本' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'melcoffee',
      name: 'MEL COFFEE',
      groups: [
        {
          ja: 'コーヒーおまかせ',
          en: 'COFFEE OMAKASE',
          infoJa: '完全予約制',
          infoEn: 'Reservation only',
          textJa: '',
          textEn: '',
          tiers: [
            {
              price: '',
              labelJa: '',
              labelEn: '',
              items: [
                { ja: 'テイスティング エクスペリエンス', en: 'Tasting Experience', descJa: '', descEn: '', price: '¥7,500' },
                { ja: 'サンカ・ディスカバリー', en: 'Sanka・Discovery', descJa: '', descEn: '', price: '¥11,000' },
                { ja: 'サンカ・イマージョン エクスペリエンス', en: 'Sanka・Immersion Experience', descJa: '', descEn: '', price: '¥15,000' },
                { ja: 'サンカ・トップロット セレクション', en: 'Sanka・Top Lot Selection', descJa: '', descEn: '', price: '¥50,000' }
              ]
            }
          ]
        }
      ],
      link: { ja: 'コースを見る', en: 'View courses', href: './omakase.html' }
    }
  ];

  // 小見出し
  var texts = {
    ja: {
      sub: '店舗ごとのメニュー（税込）'
    },
    en: {
      sub: 'Menu by shop (tax included)'
    }
  };

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 3. コード（関数） */

  var lang = 'ja';  // 今のことば（ja = 日本語 / en = English）

  // タグを1つ作る（class と 文字 はなくてもよい）
  function make(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  // 今のことばに合わせて、〇〇Ja か 〇〇En を返す（例：pick(group, 'info')）
  function pick(obj, key) {
    return lang === 'ja' ? obj[key + 'Ja'] : obj[key + 'En'];
  }

  // メニュー1行（左：メニュー名と説明／右：価格）
  function createRow(item) {
    var row = make('div', 'shopmenu_row');
    var name = make('dt', 'shopmenu_name', item[lang]);
    var price = make('dd', 'shopmenu_price', lang === 'ja' && item.priceJa ? item.priceJa : item.price);
    var desc = pick(item, 'desc');

    if (desc) name.appendChild(make('span', 'shopmenu_desc', desc));

    row.appendChild(name);
    row.appendChild(price);
    return row;
  }

  // 価格帯ひとつ分（見出し ＋ メニューの行）
  function createTier(tier) {
    var box = make('div', 'shopmenu_tier');
    var list = make('dl', 'shopmenu_list');
    var label = pick(tier, 'label');

    // 価格か言葉があるときだけ、価格帯の見出しを出す
    if (tier.price || label) {
      var head = make('h4', 'shopmenu_tier_head');
      if (tier.price) head.appendChild(make('span', 'shopmenu_tier_price', tier.price));
      if (label) head.appendChild(make('span', 'shopmenu_tier_label', label));
      box.appendChild(head);
    }

    tier.items.forEach(function (item) {
      list.appendChild(createRow(item));
    });
    box.appendChild(list);
    return box;
  }

  // メニューのまとまりひとつ分（例：フィルターコーヒー）
  // 見出しを押すと、開いたり閉じたりできる（details / summary）
  function createGroup(group, isOpen) {
    var box = make('details', 'shopmenu_group');
    var head = make('summary', 'shopmenu_group_head');
    var info = pick(group, 'info');
    var text = pick(group, 'text');

    box.open = isOpen;
    head.appendChild(make('h3', 'shopmenu_group_ttl', group[lang]));
    if (info) head.appendChild(make('span', 'shopmenu_group_info', info));
    box.appendChild(head);

    if (text) box.appendChild(make('p', 'shopmenu_group_text', text));

    group.tiers.forEach(function (tier) {
      box.appendChild(createTier(tier));
    });
    return box;
  }

  // タブのボタンを1つ作る（最初の店舗だけ選ばれた状態にする）
  function createTab(shop, isFirst) {
    var tab = make('button', 'shopmenu_tab', shop.name);
    tab.type = 'button';
    tab.id = 'menu-tab-' + shop.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'menu-panel-' + shop.id);
    tab.setAttribute('aria-selected', isFirst ? 'true' : 'false');
    tab.tabIndex = isFirst ? 0 : -1;
    return tab;
  }

  // 店舗1つ分のメニューの中身を作る（開いている店舗以外はかくしておく）
  // PC ではまとまりをすべて開き、スマホでは最初のまとまりだけ開く（ページが長くなりすぎないように）
  function createPanel(shop, isOpen) {
    var isSp = window.matchMedia('(max-width: 768px)').matches;
    var panel = make('div', 'shopmenu_panel');
    var groupBox = make('div', 'shopmenu_groups');

    panel.id = 'menu-panel-' + shop.id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'menu-tab-' + shop.id);
    panel.tabIndex = 0;
    panel.hidden = !isOpen;

    shop.groups.forEach(function (group, i) {
      groupBox.appendChild(createGroup(group, !isSp || i === 0));
    });
    panel.appendChild(groupBox);

    if (shop.link) {
      var link = make('a', 'shopmenu_link', shop.link[lang] + ' →');
      link.href = shop.link.href;
      panel.appendChild(link);
    }

    return panel;
  }

  // タブをすべて作って入れる
  function renderTabs() {
    menuData.forEach(function (shop, i) {
      tabBox.appendChild(createTab(shop, i === 0));
    });
  }

  // メニューの中身を、今のことばで作り直す（openId の店舗を開いておく）
  function renderPanels(openId) {
    panelBox.textContent = '';
    menuData.forEach(function (shop) {
      panelBox.appendChild(createPanel(shop, shop.id === openId));
    });
  }

  // id の店舗のタブを開く（ほかのタブは閉じる）
  function openTab(id) {
    menuData.forEach(function (shop) {
      var tab = document.getElementById('menu-tab-' + shop.id);
      var panel = document.getElementById('menu-panel-' + shop.id);
      var isOpen = shop.id === id;

      tab.setAttribute('aria-selected', isOpen ? 'true' : 'false');
      tab.tabIndex = isOpen ? 0 : -1;
      panel.hidden = !isOpen;
    });
  }

  // 今選ばれているタブが、何番目か
  function getOpenIndex() {
    var index = 0;
    menuData.forEach(function (shop, i) {
      var tab = document.getElementById('menu-tab-' + shop.id);
      if (tab.getAttribute('aria-selected') === 'true') index = i;
    });
    return index;
  }

  // ことばを切りかえる（ボタンの見た目・小見出し・メニューの中身）
  function setLang(newLang) {
    lang = newLang;

    langBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (subEl) subEl.textContent = texts[lang].sub;

    // English のときは、文字を少し小さくする（CSS の .is-en）
    panelBox.lang = lang;
    panelBox.classList.toggle('is-en', lang === 'en');

    renderPanels(menuData[getOpenIndex()].id);
  }

  // タブをクリックしたら、その店舗を開く
  function onTabClick(e) {
    var tab = e.target.closest('.shopmenu_tab');
    if (!tab) return;
    openTab(tab.id.replace('menu-tab-', ''));
  }

  // キーボードの ← → で となりのタブ、Home / End で最初・最後のタブに移る
  function onTabKey(e) {
    var last = menuData.length - 1;
    var index = getOpenIndex();

    if (e.key === 'ArrowRight') index = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft') index = index === 0 ? last : index - 1;
    else if (e.key === 'Home') index = 0;
    else if (e.key === 'End') index = last;
    else return;

    e.preventDefault();
    openTab(menuData[index].id);
    document.getElementById('menu-tab-' + menuData[index].id).focus();
  }

  // 「日本語 / English」のボタンを押したら、ことばを切りかえる
  function setupLangBtns() {
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
  }

  // 店舗カードの「メニューを見る →」を押したら、その店舗のタブを開く
  // （#menu へのスクロールは、リンクのふつうの動きにまかせる）
  function setupShopLinks() {
    shopLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        openTab(link.getAttribute('data-shop'));
      });
    });
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行 */
  renderTabs();
  setLang('ja');
  tabBox.addEventListener('click', onTabClick);
  tabBox.addEventListener('keydown', onTabKey);
  setupLangBtns();
  setupShopLinks();
})();
