/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  記事ページ（news）
   news_detail.html?id=scaj2026 のように開くと、
   下のデータから該当する記事を探して news_detail.html の中身を入れ替える
   ※ news_detail.html の一番下で読み込む
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  /* 1. HTMLとのつながり */
  var typeEl = document.getElementById('articleType');              // ページ上の「News」 ← data.name
  var crumbEl = document.getElementById('articleCrumb');            // パンくずの一覧へのリンク ← data.path / data.list
  var crumbTtlEl = document.getElementById('articleCrumbTtl');      // パンくずの記事名 ← title（改行なし）
  var dateEl = document.getElementById('articleDate');              // 日付 ← date
  var catEl = document.getElementById('articleCat');                // カテゴリ ← cat
  var titleEl = document.getElementById('articleTitle');            // タイトル ← title
  var imgEl = document.getElementById('articleImg');                // 画像・文字パネル ← img / visual
  var bodyEl = document.getElementById('articleBody');              // 本文 ← body
  var prevEl = document.getElementById('articlePrev');              // 前の記事（古い記事）へのリンク
  var nextEl = document.getElementById('articleNext');              // 次の記事（新しい記事）へのリンク
  var backEl = document.getElementById('articleBack');              // 一覧へ戻る ← data.list
  var relatedTtlEl = document.getElementById('relatedTtl');         // 関連記事の見出し ← data.related
  var relatedSubttlEl = document.getElementById('relatedSubttl');   // 関連記事の小見出し ← data.relatedJa
  var relatedListEl = document.getElementById('relatedList');       // 関連記事の一覧（3件）
  if (!bodyEl) return;  // 本文を入れる場所がないページでは何もしない

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    HTMLとのつながり done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /*
    2. データ入力
    name / path / list / detail / related / relatedJa … ページの見出し・パンくず・リンク先・関連記事の見出し
    items … 記事（上ほど新しい。前の記事・次の記事・関連記事もこの順番で決まる）

    記事の書き方
      id     : URL に使う名前（英数字とハイフン）
      date   : 日付
      cat    : カテゴリ（一覧ページのタブと同じ表記）
      title  : タイトル（\n で改行）
      img    : 画像のパス  ※画像がないときは visual を使う
      visual : 画像の代わりに出す文字パネル [['label' | 'ttl' | 'sub', '文字'], ...]
      lg     : visual の文字を大きくするとき true
      body   : 本文。上から順に並ぶ
        '文字列'                                  … 段落
        { type: 'box',  title: '', rows: [[項目, 内容], ...] } … 白い囲み
        { type: 'head', label: '', title: '', note: '' }      … 小見出し
        { type: 'spec', rows: [[項目, 内容], ...] }            … 線で区切った表
        { type: 'list', items: ['', ...] }                     … 番号付きリスト
        { type: 'link', text: '', href: '' }                   … リンク
    ※ 記事を足したら、一覧ページ（news.html）にも、同じ id へのリンクを書いたカードを足す
  */
  var data = {
    name: 'News',
    path: 'NEWS',
    list: './news.html',
    detail: './news_detail.html',
    related: 'Related News',
    relatedJa: '関連するニュース',
    items: [
      {
        id: 'line-coupon',
        date: '2026.10.10',
        cat: 'INFO',
        title: '【毎月抽選！】\nMonthly LINE友だちクーポン',
        img: './img/news-line-coupon.jpg',
        body: [
          'Mel Coffee Roasters Online Storeで使える特別なクーポンを、抽選で毎月3名様にプレゼント！公式LINEの友だち限定の企画です。',
          '毎月10日〜20日のあいだに、公式LINEへ「クーポン希望」とコメントを送っていただくだけで応募完了。まだ友だち登録がお済みでない方は、この機会にぜひご登録ください。',
          {
            type: 'box',
            title: 'Monthly LINE Coupon',
            rows: [
              ['対象', '公式LINEの友だち登録をしている方'],
              ['応募期間', '毎月10日〜20日'],
              ['応募方法', '公式LINEに「クーポン希望」とコメント'],
              ['当選', '毎月3名様（当選者様にのみご連絡します）'],
              ['有効期限', '当選月の翌月中']
            ]
          },
          'クーポンはお一人様1回限りご利用いただけます。器具・グッズ・セール品は対象外となり、対象外の商品にご利用いただいた場合はクーポンが自動的に取り消されますのでご注意ください。',
          { type: 'link', text: '公式LINEを友だち追加する', href: 'https://page.line.me/?accountId=dnj4858d' }
        ]
      },
      {
        id: 'scaj2026',
        date: '2026.10.4',
        cat: 'EVENT',
        title: '【SCAJ2026に参加します！】',
        visual: [['ttl', 'SCAJ'], ['label', '2026'], ['sub', 'SPECIALTY COFFEE EVENT']],
        lg: true,
        body: [
          'アジア最大級のスペシャルティコーヒーイベント「SCAJ2026」に、企業ブースのゲストとして参加します。',
          '当日は複数のブースでゲストバリスタとしてコーヒーをお淹れするほか、datum. coffeeのブースではMelのコーヒーもお楽しみいただけます。',
          {
            type: 'box',
            title: 'SCAJ2026',
            rows: [
              ['日時', '10月15日(木)'],
              ['会場', '東京ビッグサイト'],
              ['公式', 'scajconference.jp']
            ]
          },
          { type: 'head', label: 'Guest Barista', title: 'ゲストバリスタ出演スケジュール', note: '10月15日(木)' },
          {
            type: 'spec',
            rows: [
              ['10:30-11:15', 'R&D ESPRESSO LAB / Acaia（Booth 1710）'],
              ['11:50-12:50', 'Post Coffee（Booth 1404）'],
              ['16:00-16:50', 'LUCKY COFFEE MACHINE（Booth 2109 / 2111）'],
              ['10:00-17:00', 'datum. coffee（Booth 3109）']
            ]
          },
          '16日のJapan Cup Tasters Championship 2026、17日のJapan Brewers Cup 2026決勝にはMelのスタッフも出場します。会場にお越しの際は、ぜひ応援よろしくお願いいたします！'
        ]
      },
      {
        id: 'culture-snack',
        date: '2026.9.27',
        cat: 'EVENT',
        title: '【CULTURE SNACKに出店いたします！】',
        img: './img/news-culture-snack.jpg',
        body: [
          'グラングリーン大阪にて「CULTURE SNACK」というイベントに出店いたします。',
          'CULTURE SNACKは、梅田で働く人や訪れる人の「普段は見せない一面」が集まるマーケットイベント。2024年に品川でスタートし、今年はじめて大阪での開催となります。',
          'Mel Coffee Roasters Osakaからもほど近い会場で、普段とはひと味違うラインナップのお豆とドリンクをご用意してお待ちしております。',
          {
            type: 'box',
            title: 'CULTURE SNACK',
            rows: [
              ['日時', '10月2日(金) 16:00-21:00\n10月3日(土) 11:00-18:00'],
              ['場所', 'GRAND GREEN OSAKA 南館1F 屋外スペース']
            ]
          },
          '皆様のご来場、心よりお待ちしております！'
        ]
      },
      {
        id: 'coffee-day',
        date: '2026.9.19',
        cat: 'EVENT',
        title: '【International coffee day抽選イベント開催！】',
        img: './img/news-coffee-day.jpg',
        body: [
          '10月1日は「International coffee day」という国際的に定められたコーヒーの日。',
          '日本では1983年に全日本コーヒー協会がこの日を「コーヒーの日」と定め、2015年には国際コーヒー機関（ICO）も記念日に制定しました。Mel Coffee Roastersでもこの日をお祝いして、Online Storeでお買い物いただいた方を対象に抽選イベントを開催します！',
          {
            type: 'box',
            title: 'International coffee day 抽選イベント',
            rows: [
              ['対象期間', '9月24日(木)〜30日(水)'],
              ['対象', '期間中にOnline Storeでご購入の方'],
              ['抽選番号', '納品書右上のオーダー番号'],
              ['当選発表', '10月1日(木) 19:30〜 公式Instagramライブ']
            ]
          },
          { type: 'head', label: 'Prize', title: '賞品 全10名様', note: 'ギフトにもおすすめのアイテムをご用意しました' },
          {
            type: 'spec',
            rows: [
              ['SPECIAL BEANS', 'MASAが選ぶ特別なお豆（1名様）'],
              ['GX2 V2', 'SIPHON DRIPPER（1名様）'],
              ['HARIO V60', 'DRIPPER NEO 01（3名様）'],
              ['Mel Original', 'Mag / Tote Bag / Socks（各1名様）'],
              ['Sticker Sheet', 'Mel Original Sticker Sheet（2名様）']
            ]
          },
          '※当選商品の発送は国内のみとなります。定期便のご注文番号は対象外です。'
        ]
      },
      {
        id: 'nuguo',
        date: '2026.9.18',
        cat: 'NEW BEANS',
        title: '【あのNuguoからもう一種の特別なロットが入荷！】',
        img: './img/news-nuguo.jpg',
        body: [
          'Panama Nuguo Geisha Washed Lot 1084-N-WS。心地よく甘い、豊かなフローラルの余韻。',
          'Nuguo（ヌグオ）は、ガヤルド農園のオーナー、ホセ・マヌエル・ガヤルド氏が約15年前、「ヌグオ」と呼ばれる区画にゲイシャ品種を植えたことから始まったブランドです。標高1,850mを超える深い雨林の中で、独自の栽培・精製方法を探求し続けています。',
          '2021年の「ベスト・オブ・パナマ」ゲイシャ部門では94.75点を獲得し優勝。品質と価値を高めようと挑み続けるパナマの生産者の想いが詰まった一杯を、ぜひお楽しみください。',
          { type: 'head', label: 'New Beans', title: 'Panama Nuguo Geisha Washed', note: 'オレンジブロッサム、ユリ、レモングラス、ハチミツ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Cafe Gallardo'],
              ['Country', 'Panama'],
              ['Area', 'Renacimiento'],
              ['Process', 'Washed'],
              ['Variety', 'Geisha'],
              ['Altitude', '1,850m']
            ]
          },
          '数量限定のため、なくなり次第終了となります。'
        ]
      },
      {
        id: 'keirou',
        date: '2026.9.12',
        cat: 'ONLINE STORE',
        title: '「コーヒーと贈る、敬老の日」',
        visual: [['label', 'Online Store'], ['ttl', 'GIFT'], ['sub', 'RESPECT FOR THE AGED DAY']],
        lg: true,
        body: [
          '9月21日(月)は敬老の日。日頃の感謝の気持ちを、コーヒーと一緒に届けてみませんか。',
          'Online Store限定で、手軽に本格的な味わいを楽しめるドリップパックと、牛乳で割るだけのカフェラテベースを詰め合わせたギフトセットをご用意しました。直送も承っておりますので、離れて暮らすご家族への贈り物にもぴったりです。',
          {
            type: 'box',
            title: '敬老の日ギフト',
            rows: [
              ['販売期間', '9月12日(土)〜9月21日(月)'],
              ['直送', '対応（お届け先は1か所のみ）'],
              ['発送', 'ご注文後、順次発送']
            ]
          },
          { type: 'head', label: 'Gift Set', title: 'Drip Pack & Cafe Latte Base', note: 'コーヒーが苦手な方にも楽しんでいただけるセット' },
          {
            type: 'spec',
            rows: [
              ['Drip Pack', 'White Light Blend / Black Medium Dark Blend 各5袋入 ×2箱'],
              ['Latte Base', 'カフェラテベース 250ml ×3本'],
              ['1袋あたり', 'コーヒー粉 12g']
            ]
          },
          '※クーポンはご利用いただけません。お客様都合によるキャンセル・変更はお受けできませんので、あらかじめご了承ください。'
        ]
      },
      {
        id: 'los-naranjos',
        date: '2026.8.21',
        cat: 'NEW BEANS',
        title: '【新着】Los Naranjos農園から新しいお豆が届きました！',
        img: './img/news-los-naranjos.jpg',
        body: [
          'コロンビアのLos Naranjos（ロス・ナランホス）農園から、新しいお豆が届きました。',
          '農園の名前はスペイン語で「オレンジの木々」を意味します。その名の通り、柑橘を思わせる明るい酸と、ジューシーな甘さが印象的なロットです。',
          { type: 'head', label: 'New Beans', title: 'Colombia Los Naranjos', note: '柑橘のような明るさと、なめらかな甘さ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Los Naranjos'],
              ['Country', 'Colombia']
            ]
          },
          '店頭とOnline Storeにてお取り扱いしております。ぜひお試しください。'
        ]
      },
      {
        id: 'lamastus-mina',
        date: '2026.8.14',
        cat: 'NEW BEANS',
        title: 'BOP常連！「Lamastus農園」よりLot MINAのNatural Processがラインナップ！',
        visual: [['label', 'Best of Panama'], ['ttl', 'LAMASTUS'], ['sub', 'LOT MINA']],
        lg: true,
        body: [
          'Best of Panamaの常連として知られるLamastus農園。そのElida Estateから、Lot MINAのナチュラルプロセスがラインナップに加わりました。',
          'Elida Estateは標高の高い山あいにあり、夜はぐっと気温が下がる環境です。昼夜の寒暖差によってチェリーがゆっくりと熟し、甘さと複雑さを蓄えていきます。',
          { type: 'head', label: 'New Beans', title: 'Panama Lamastus Lot MINA', note: 'ナチュラルならではの、熟した果実の甘さ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Lamastus Family Estates（Elida Estate）'],
              ['Country', 'Panama'],
              ['Process', 'Natural']
            ]
          }
        ]
      },
      {
        id: 'altieri',
        date: '2026.8.7',
        cat: 'NEW BEANS',
        title: '今話題の「Altieri農園」から新しいお豆の登場です！',
        visual: [['label', 'New Beans'], ['ttl', 'ALTIERI'], ['sub', 'PANAMA']],
        lg: true,
        body: [
          'いま注目を集めているパナマのAltieri（アルティエリ）農園から、新しいお豆が入荷しました。',
          'このロットには「RFF5」と呼ばれる独自の発酵手法が使われています。発酵の工程を丁寧に管理することで、華やかな香りと、輪郭のはっきりとした甘さが引き出されています。',
          '入荷量が限られているため、気になる方はお早めにどうぞ。'
        ]
      },
      {
        id: 'kumamoto',
        date: '2026.8.6',
        cat: 'INFO',
        title: '令和8年熊本地震で被災された皆様に心よりお見舞い申し上げます。',
        visual: [['label', 'Support'], ['ttl', 'KUMAMOTO'], ['sub', 'DONATION']],
        lg: true,
        body: [
          'このたびの令和8年熊本地震により被災された皆様に、心よりお見舞い申し上げます。',
          'Mel Coffee Roastersでは、対象店舗でのコーヒーの売上の一部を、熊本県の義援金として寄付させていただきます。',
          '一日も早く、皆様が安心して過ごせる日々が戻りますよう、スタッフ一同お祈り申し上げます。'
        ]
      },
      {
        id: 'big-sale-3',
        date: '2026.8.4',
        cat: 'ONLINE STORE',
        title: '【Mel BIG SALEラストを飾る第3弾！】',
        visual: [['label', 'Online Store'], ['ttl', 'BIG SALE'], ['sub', 'VOL.3']],
        lg: true,
        body: [
          '一年に一度のMel BIG SALEも、いよいよ最後の第3弾です。',
          {
            type: 'box',
            title: 'BIG SALE 第3弾',
            rows: [
              ['開始', '8月5日(水) 12:00〜'],
              ['対象', '【SELECTED】カテゴリのお豆が20%OFF']
            ]
          },
          'Melが自信をもってセレクトしたお豆を、お得に試していただけるチャンスです。ぜひOnline Storeをのぞいてみてください。'
        ]
      },
      {
        id: 'jason-los-alpes',
        date: '2026.7.31',
        cat: 'NEW BEANS',
        title: 'Jason農園のLos Alpes区画よりNew Beansの登場です！',
        img: './img/news-jason-los-alpes.jpg',
        body: [
          'パナマのJason農園から、Los Alpes（ロス・アルペス）区画の新しいお豆が登場しました。',
          '以前ご紹介したHACSAは農園の麓側にある区画でしたが、Los Alpesはその名の通り、より山の上に位置する区画です。同じ農園でも、標高や環境の違いによって味わいがどう変わるのか。飲み比べてみるのもおすすめです。',
          { type: 'head', label: 'New Beans', title: 'Panama Jason Los Alpes', note: '高地ならではの、澄んだ酸と透明感' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Jason（Los Alpes）'],
              ['Country', 'Panama']
            ]
          }
        ]
      },
      {
        id: 'taiwan',
        date: '2026.7.25',
        cat: 'EVENT',
        title: '台湾でお会いしましょう！',
        visual: [['label', 'Event'], ['ttl', 'TAIPEI'], ['sub', 'SEE YOU IN TAIWAN']],
        lg: true,
        body: [
          '9月、台北で開催されるイベントに出展します！',
          '毎年夏に参加している「森之市」にも、今年も参加させていただきます。現地のお客様と再会できることを、スタッフ一同とても楽しみにしています。',
          '詳細は決まり次第、公式Instagramでお知らせいたします。'
        ]
      },
      {
        id: 'big-sale-2',
        date: '2026.7.24',
        cat: 'ONLINE STORE',
        title: '【BIG SALE第二弾、始まります！】',
        visual: [['label', 'Online Store'], ['ttl', 'BIG SALE'], ['sub', 'VOL.2']],
        lg: true,
        body: [
          'Mel BIG SALEの第二弾が始まります！',
          {
            type: 'box',
            title: 'BIG SALE 第二弾',
            rows: [
              ['開始', '7月25日(土) 12:00〜'],
              ['対象', '【TERROIR】カテゴリのお豆が20%OFF']
            ]
          },
          '産地や農園の個性がはっきりと感じられる【TERROIR】カテゴリ。この機会に、いろいろな産地を飲み比べてみてください。'
        ]
      },
      {
        id: 'twister-cup',
        date: '2026.7.20',
        cat: 'INFO',
        title: '“カッピングに史上最高の均一性を”',
        img: './img/news-twister-cup.jpg',
        body: [
          'コーヒーの品質や風味を評価する「カッピング」。Mel Coffee Roastersでは、スタッフ全員が毎日のカッピングで味覚と嗅覚を磨いています。',
          'カッピングで大切なのは、すべてのカップを同じ条件で比べること。今回ご紹介するTRITAN TWISTER CUPは、カップごとのばらつきを抑え、より正確な評価を可能にするカッピング用のカップです。',
          '生豆の買付から焙煎のチェックまで、一杯の品質を支えるカッピングの道具にも、私たちはこだわっています。'
        ]
      },
      {
        id: 'ochugen',
        date: '2026.7.18',
        cat: 'ONLINE STORE',
        title: '【Mel 夏のお中元】感謝の気持ちを込めて…',
        img: './img/news-ochugen.jpg',
        body: [
          '日頃お世話になっている方へ、感謝の気持ちをコーヒーに込めて。夏のコーヒーギフトをご用意しました。',
          'じっくりハンドドリップで楽しめるお豆から、お湯を注ぐだけのドリップパックまで。贈るお相手の淹れ方や過ごす時間に合わせて選べるラインナップです。',
          {
            type: 'box',
            title: 'Mel 夏のお中元',
            rows: [
              ['販売期間', '2026年7月11日(土)〜8月15日(土)'],
              ['販売', 'Online Store']
            ]
          }
        ]
      },
      {
        id: 'santamaria',
        date: '2026.7.17',
        cat: 'NEW BEANS',
        title: '【新しくお豆が入荷しました！】',
        img: './img/news-santamaria.jpg',
        body: [
          'パナマのSantamaria（サンタマリア）農園から、Geisha Naturalが入荷しました。',
          '2020年のBest of Panamaでも評価を受けた農園のお豆です。ナチュラルらしい熟した果実の甘さと、ゲイシャならではの華やかな香りをお楽しみください。',
          { type: 'head', label: 'New Beans', title: 'Panama Santamaria Geisha Natural', note: '華やかな香りと、熟した果実の甘さ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Santamaria'],
              ['Country', 'Panama'],
              ['Process', 'Natural'],
              ['Variety', 'Geisha']
            ]
          }
        ]
      },
      {
        id: 'big-sale-1',
        date: '2026.7.14',
        cat: 'ONLINE STORE',
        title: '【一年に一度のBIG SALE、明日から！】',
        visual: [['label', 'Online Store'], ['ttl', 'BIG SALE'], ['sub', 'VOL.1']],
        lg: true,
        body: [
          'お待たせしました。一年に一度のMel BIG SALEが、いよいよ明日からスタートします！',
          '今年は3つのカテゴリのお豆が、期間ごとに順番に割引となります。第一弾は、はじめての方にもおすすめの【FIRST CUP】カテゴリです。',
          {
            type: 'box',
            title: 'BIG SALE 第一弾',
            rows: [
              ['開始', '7月15日(水) 12:00〜'],
              ['対象', '【FIRST CUP】カテゴリのお豆が20%OFF']
            ]
          }
        ]
      },
      {
        id: 'time-experience',
        date: '2026.7.10',
        cat: 'INFO',
        title: '「コーヒーという時間の体験」',
        img: './img/news-time-experience.jpg',
        body: [
          'お店がオープンして、一年が経ちました。',
          '一杯のコーヒーを味わう時間は、ただ飲み物を飲む時間ではありません。香りに気づき、味わいの変化を感じ、誰かと言葉を交わす。そのひとときが、心を少しほどき、いつもと違う景色を見せてくれることがあります。',
          'これからも、そんな「時間の体験」をお届けできるお店でありたいと思っています。'
        ]
      },
      {
        id: 'monthly-reward',
        date: '2026.7.6',
        cat: 'ONLINE STORE',
        title: '毎月一回のご褒美に…',
        img: './img/news-monthly-reward.jpg',
        body: [
          '季節ごとにおすすめのお豆を、毎月ご自宅にお届けするコーヒー定期便。',
          'その時期にいちばんおいしいお豆を、Melのスタッフが選んでお届けします。自分ではなかなか選ばない産地や精製方法に出会えるのも、定期便ならではの楽しみです。',
          '毎月一回の、ちょっとしたご褒美に。Online Storeよりお申し込みいただけます。'
        ]
      },
      {
        id: 'lamastus-asd',
        date: '2026.7.3',
        cat: 'NEW BEANS',
        title: 'Lamastus Familyの代表的なプロセス「ASD」のお豆が登場！',
        visual: [['label', 'Process'], ['ttl', 'ASD'], ['sub', 'LAMASTUS FAMILY']],
        lg: true,
        body: [
          'パナマのLamastus Familyから、同農園を代表する精製方法「ASD」のお豆が登場しました。',
          'ASDは、収穫したチェリーを乾燥させながら、時間をかけて丁寧に仕上げていくLamastus Family独自のプロセスです。凝縮された甘さと、長く続く余韻が特徴です。',
          {
            type: 'spec',
            rows: [
              ['Farm', 'Lamastus Family Estates'],
              ['Country', 'Panama'],
              ['Process', 'ASD']
            ]
          }
        ]
      },
      {
        id: 'janson',
        date: '2026.6.26',
        cat: 'NEW BEANS',
        title: 'あの”Janson農園”のお豆が登場です！',
        img: './img/news-janson.jpg',
        body: [
          'パナマの名門、Janson（ジャンソン）農園のお豆が登場です！',
          'Janson農園ではさまざまな品種が栽培されていますが、なかでもゲイシャは、華やかな香りと透明感のある味わいで多くのファンに愛されています。',
          {
            type: 'spec',
            rows: [
              ['Farm', 'Janson'],
              ['Country', 'Panama'],
              ['Variety', 'Geisha']
            ]
          }
        ]
      },
      {
        id: 'pure-coffee',
        date: '2026.6.22',
        cat: 'INFO',
        title: 'PURE COFFEE',
        visual: [['label', 'Philosophy'], ['ttl', 'PURE'], ['ttl', 'COFFEE']],
        lg: true,
        body: [
          'そのコーヒーは、どこで、どのように作られたのか。',
          'Mel Coffee Roastersでは、産地や農園、栽培環境、品種、精製方法などがはっきりとわかるお豆だけを扱っています。作り手の顔が見えるコーヒーだからこそ、その味わいに込められた背景まで、きちんとお伝えしたいと考えています。',
          '私たちはそれを「PURE COFFEE」と呼んでいます。'
        ]
      },
      {
        id: 'talamanca',
        date: '2026.6.19',
        cat: 'NEW BEANS',
        title: 'Talamanca農園のお豆のご紹介',
        img: './img/news-talamanca.jpg',
        body: [
          'パナマのTalamanca（タラマンカ）農園から、ゲイシャのウォッシュドをご紹介します。',
          '花のような香りと、蜂蜜を思わせるやさしい甘さが特徴です。温度が下がるにつれて甘さが増していくので、ゆっくりと味わっていただくのがおすすめです。',
          { type: 'head', label: 'New Beans', title: 'Panama Talamanca Geisha Washed', note: 'フローラル、ハチミツ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Talamanca'],
              ['Country', 'Panama'],
              ['Process', 'Washed'],
              ['Variety', 'Geisha']
            ]
          }
        ]
      },
      {
        id: 'cold-brew-2026',
        date: '2026.6.15',
        cat: 'ONLINE STORE',
        title: 'お家で簡単！水出しコーヒーが今年も登場！',
        img: './img/news-cold-brew-2026.jpg',
        body: [
          'ご自宅でかんたんに水出しコーヒーが作れる「COLD BREW PACK」が、今年も登場しました！',
          '水と一緒にポットに入れて、冷蔵庫でひと晩置くだけ。すっきりとした、まろやかな味わいのアイスコーヒーが楽しめます。',
          'おいしい作り方は、コラム「COLD BREW PACK | おいしい作り方」でもご紹介しています。'
        ]
      },
      {
        id: 'hario-nagoya',
        date: '2026.6.13',
        cat: 'EVENT',
        title: 'HARIO CAFE NAGOYAとのスペシャルコラボ開催！',
        visual: [['label', 'Collaboration'], ['ttl', 'HARIO'], ['sub', 'CAFE NAGOYA']],
        lg: true,
        body: [
          'HARIO CAFE NAGOYAとのスペシャルコラボイベントを開催します！',
          '2日間にわたり、抽出のセミナーと、Melのコーヒーをお楽しみいただけるサービスイベントを行います。名古屋の皆様にお会いできるのを楽しみにしています。',
          {
            type: 'box',
            title: 'HARIO CAFE NAGOYA × Mel Coffee Roasters',
            rows: [
              ['日程', '6月19日(金)・20日(土)'],
              ['内容', 'セミナー / サービスイベント']
            ]
          }
        ]
      },
      {
        id: 'kr-geisha',
        date: '2026.6.12',
        cat: 'NEW BEANS',
        title: '【Panama Geisha】Coffee Beansのご紹介',
        img: './img/news-kr-geisha.jpg',
        body: [
          'パナマのK&R農園から、ゲイシャのナチュラルをご紹介します。',
          '上品で華やかな香りと、オレンジのような甘さが特徴です。ゲイシャの魅力をストレートに感じていただける一杯です。',
          {
            type: 'spec',
            rows: [
              ['Farm', 'K&R'],
              ['Country', 'Panama'],
              ['Process', 'Natural'],
              ['Variety', 'Geisha']
            ]
          }
        ]
      },
      {
        id: 'special-drip-pack',
        date: '2026.6.8',
        cat: 'ONLINE STORE',
        title: 'Special Drip Pack by MEL COFFEE',
        img: './img/news-special-drip-pack.jpg',
        body: [
          'MEL COFFEEから、パナマ産ゲイシャを使った特別なドリップパックが登場しました。',
          'お湯を注ぐだけで、ゲイシャならではの華やかな香りをご自宅で楽しめます。4パック入りなので、ちょっとした贈り物にもおすすめです。',
          {
            type: 'box',
            title: 'Special Drip Pack',
            rows: [
              ['内容', 'Panama Geisha ドリップパック 4パック入り'],
              ['販売', 'MEL COFFEE 店頭 / Online Store']
            ]
          }
        ]
      },
      {
        id: 'anniversary',
        date: '2026.3.14',
        cat: 'EVENT',
        title: '「Mel Coffee Roasters Osakaは\n1周年を迎えます」',
        img: './img/news-anniversary.jpg',
        body: [
          'こんばんは！Mel Coffee Roastersです。',
          '2025年3月21日にグラングリーン大阪にOPENした「Mel Coffee Roasters Osaka」が1周年を迎えます！',
          '大阪・梅田という中心地で、国内外問わず多くの方々にMelのコーヒーを手に取っていただきました。私たちが大切にしている“記憶に残るコーヒー”を少しでも多くの方に知っていただけたのではないでしょうか。',
          'まだまだ始まったばかりのお店で、ご不便ご迷惑をお掛けすることもありますが、皆様からの貴重なご意見をいただきながら、梅田でも皆様に愛していただけるようスタッフ一同これからも励んでまいります。',
          {
            type: 'box',
            title: '1st Anniversary Night Party',
            rows: [
              ['日時', '3月21日(土) 17:00-23:00'],
              ['場所', 'Time Out Market Osaka（グラングリーン大阪 B1F）'],
              ['入場料', '¥5,000（ミールチケット¥3,000、フリーフロー¥2,000）']
            ]
          },
          { type: 'head', label: 'Anniversary Beans', title: 'Colombia Papayo Jungle Natural', note: 'チョコレート、ストロベリー、マンゴー、柘榴' },
          'Mel Coffee Roasters Osakaの1周年を記念しまして、特別なお豆をリリースします！希少なパパヨ種のコーヒーチェリーを厳選し、96時間の発酵工程を経て、イチゴ、マンゴー、ザクロを思わせるトロピカルな風味に仕上がっています。',
          {
            type: 'spec',
            rows: [
              ['Farm', 'El Vergel Estate'],
              ['Country', 'Colombia'],
              ['Area', 'Tolima'],
              ['Process', 'Natural'],
              ['Variety', 'Papayo'],
              ['Altitude', '1,500m']
            ]
          },
          '皆様のご来店、心よりお待ちしております！'
        ]
      }
    ]
  };

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    データ入力 done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 3. コード（関数） */

  // 要素を作る（例：el('p', 'article_text', '文字') → <p class="article_text">文字</p>）
  // ※ 文字は textContent で入れるので、データに < などが入っていてもタグとして読まれない
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // 記事のページの URL を作る（例：./news_detail.html?id=scaj2026）
  function url(item) {
    return data.detail + '?id=' + item.id;
  }

  // タイトルの改行（\n）を消す（タブ・パンくず・関連記事用）
  function plain(title) {
    return title.replace(/\n/g, '');
  }

  // URL の ?id=scaj2026 から、何番目の記事かを探す（見つからないときは、一番新しい記事＝0番目）
  function findIndex() {
    var id = new URLSearchParams(location.search).get('id');
    var index = 0;

    data.items.forEach(function (item, i) {
      if (item.id === id) index = i;
    });

    return index;
  }

  // 画像、または画像の代わりの文字パネル
  function createImage(item) {
    // img があるときは画像
    if (item.img) {
      var img = el('img');
      img.src = item.img;
      return img;
    }

    // ないときは文字パネル（['ttl', 'SCAJ'] → <span class="visual_ttl">SCAJ</span>）
    var visual = el('div', item.lg ? 'visual visual_lg' : 'visual');
    item.visual.forEach(function (line) {
      visual.appendChild(el('span', 'visual_' + line[0], line[1]));
    });
    return visual;
  }

  // [[項目, 内容], ...] を、<dl><div><dt>項目</dt><dd>内容</dd></div>...</dl> にする（box と spec で使う）
  function createRows(className, rows) {
    var dl = el('dl', className);
    rows.forEach(function (row) {
      var div = el('div');
      div.appendChild(el('dt', '', row[0]));
      div.appendChild(el('dd', '', row[1]));
      dl.appendChild(div);
    });
    return dl;
  }

  // 本文のひとかたまり（body の中の1つ）を、種類に合わせて要素にする
  // ※ 種類ごとの書き方は、上の「記事の書き方」を見る
  function createBlock(block) {
    // 文字列 … 段落
    if (typeof block === 'string') {
      return el('p', 'article_text', block);
    }

    // box … タイトル付きの白い囲み
    if (block.type === 'box') {
      var box = el('div', 'article_box');
      box.appendChild(el('h2', 'article_box_ttl', block.title));
      box.appendChild(createRows('article_box_list', block.rows));
      return box;
    }

    // head … 小見出し（note が空のときは、補足の文を出さない）
    if (block.type === 'head') {
      var head = el('div', 'article_head');
      head.appendChild(el('p', 'article_head_label', block.label));
      head.appendChild(el('h2', 'article_head_ttl', block.title));
      if (block.note) head.appendChild(el('p', 'article_head_note', block.note));
      return head;
    }

    // spec … 線で区切った表
    if (block.type === 'spec') {
      return createRows('article_spec', block.rows);
    }

    // list … 番号付きリスト
    if (block.type === 'list') {
      var ol = el('ol', 'article_list');
      block.items.forEach(function (text) {
        ol.appendChild(el('li', '', text));
      });
      return ol;
    }

    // link … リンクのボタン
    if (block.type === 'link') {
      var link = el('a', 'more article_link', block.text);
      link.href = block.href;

      // http / https で始まる外のサイトは、新しいタブで開く
      // （noopener … 開いた先のページから、このページを操作できないようにする）
      if (/^https?:/.test(block.href)) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      return link;
    }
  }

  // ブラウザのタブのタイトルと、ページ上の「News」・パンくずリスト
  function renderHead(article) {
    document.title = plain(article.title) + ' | ' + data.path + ' | Mel Coffee Roasters';
    typeEl.textContent = data.name;
    crumbEl.textContent = data.path;
    crumbEl.href = data.list;
    crumbTtlEl.textContent = plain(article.title);
  }

  // 日付・カテゴリ・タイトル・画像・本文
  // ※ タイトルの \n は、CSS（detail.css の white-space: pre-line）で改行として見せている
  function renderArticle(article) {
    dateEl.textContent = article.date;
    catEl.textContent = article.cat;
    titleEl.textContent = article.title;
    imgEl.appendChild(createImage(article));

    // 本文を上から順に入れる
    article.body.forEach(function (block) {
      bodyEl.appendChild(createBlock(block));
    });
  }

  // 前の記事（古い記事）/ 次の記事（新しい記事）のリンク1つ
  // 記事がないとき（一番古い・一番新しい記事のとき）は、リンクを外して押せなくする
  function setPager(link, item) {
    if (item) {
      link.href = url(item);
    } else {
      link.removeAttribute('href');
      link.classList.add('is-disabled');
    }
  }

  // 前の記事・次の記事・一覧へ戻る
  // 並びは上ほど新しいので、ひとつ後ろ（index + 1）が古い記事、ひとつ前（index - 1）が新しい記事
  function renderPager(index) {
    setPager(prevEl, data.items[index + 1]);
    setPager(nextEl, data.items[index - 1]);
    backEl.href = data.list;
  }

  // 関連する記事：今の記事をのぞいて、新しい順に3件
  function renderRelated(article) {
    relatedTtlEl.textContent = data.related;
    relatedSubttlEl.textContent = data.relatedJa;

    data.items.filter(function (item) {
      return item !== article;
    }).slice(0, 3).forEach(function (item) {
      var li = el('li');
      var a = el('a', 'related_item');
      var figure = el('figure', 'related_img');

      a.href = url(item);
      figure.appendChild(createImage(item));
      a.appendChild(figure);
      a.appendChild(el('p', 'related_date', item.date));
      a.appendChild(el('h3', 'related_name', plain(item.title)));
      li.appendChild(a);
      relatedListEl.appendChild(li);
    });
  }

  /* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                    コード done
     ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */


  /* 4. 実行 */
  var index = findIndex();          // 開いた記事が何番目か
  var article = data.items[index];  // 開いた記事

  renderHead(article);
  renderArticle(article);
  renderPager(index);
  renderRelated(article);
})();
