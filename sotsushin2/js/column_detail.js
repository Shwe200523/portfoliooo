/* ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
                  記事ページ（column）
   column_detail.html?id=grand-open のように開くと、
   下のデータから該当する記事を探して column_detail.html の中身を入れ替える
   ※ column_detail.html の一番下で読み込む
   ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー */

(function () {
  'use strict';

  /* 1. HTMLとのつながり */
  var typeEl = document.getElementById('articleType');              // ページ上の「Column」 ← data.name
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
    ※ 記事を足したら、一覧ページ（column.html）にも、同じ id へのリンクを書いたカードを足す
  */
  var data = {
    name: 'Column',
    path: 'COLUMN',
    list: './column.html',
    detail: './column_detail.html',
    related: 'Related Column',
    relatedJa: '関連するコラム',
    items: [
      {
        id: 'grand-open',
        date: '2025.11.18',
        cat: 'SHOP',
        title: '『MEL COFFEE』が\nグランドオープンいたしました！',
        img: './img/col-grandopen.png',
        body: [
          'いつもMel Coffee Roastersをご利用くださりありがとうございます。',
          '2025年7月12日、ついに四ツ橋に『MEL COFFEE』がオープンしました。コース仕立てで味わう“COFFEE OMAKASE”の世界をご紹介します。',
          'MEL COFFEEの中心となるのは、コース形式で特別なコーヒー体験をお楽しみいただく「COFFEE OMAKASE」。一杯ごとに異なる産地や精製方法、抽出のアプローチを通して、スペシャルティコーヒーの奥深さを五感で味わっていただけます。',
          'また、店内でご用意している特別なお豆の中から、お好みのものを1杯からご注文いただくことも可能です。気になるお豆があれば、お気軽にスタッフへお声がけください。',
          {
            type: 'box',
            title: 'MEL COFFEE',
            rows: [
              ['オープン', '2025年7月12日'],
              ['営業時間', '10:00〜18:00（完全予約制）'],
              ['ご予約', '公式Instagram または 予約ページより']
            ]
          },
          { type: 'link', text: 'COFFEE OMAKASEを予約する', href: './reservation.html' }
        ]
      },
      {
        id: 'roast-level',
        date: '2025.9.10',
        cat: 'BEANS',
        title: '焙煎度で変わる、\nコーヒーの味わい',
        img: './img/about-roast.jpg',
        body: [
          '同じお豆でも、焙煎の深さによって味わいは大きく変わります。',
          '浅煎りでは、お豆がもともと持っている果実のような酸や、花のような香りがはっきりと感じられます。焙煎が深くなるにつれて酸はおだやかになり、苦味やコク、香ばしさが前に出てきます。',
          { type: 'head', label: 'Roast Level', title: '焙煎度のめやす', note: '浅煎りから深煎りまで' },
          {
            type: 'spec',
            rows: [
              ['Light', '果実のような酸、華やかな香り'],
              ['Medium', '酸と甘さのバランス'],
              ['Dark', 'しっかりとしたコクと苦味、香ばしさ']
            ]
          },
          'Melでは、それぞれのお豆の個性がいちばん生きる焙煎度を探して焼き上げています。お好みに合うお豆選びの参考にしてみてください。'
        ]
      },
      {
        id: 'process',
        date: '2025.8.2',
        cat: 'BEANS',
        title: 'ウォッシュド・ナチュラル・ハニー\n精製方法のちがい',
        visual: [['label', 'Process'], ['ttl', 'WASHED'], ['ttl', 'NATURAL']],
        body: [
          'コーヒーチェリーから種を取り出し、生豆にするまでの工程を「精製（プロセス）」と呼びます。精製方法の違いは、味わいに大きく影響します。',
          { type: 'head', label: 'Process', title: '代表的な3つの精製方法', note: '' },
          {
            type: 'spec',
            rows: [
              ['Washed', '果肉を取り除いて水洗い。クリーンで明るい酸'],
              ['Natural', 'チェリーのまま乾燥。熟した果実のような甘さ'],
              ['Honey', '果肉の一部を残して乾燥。甘さとクリーンさの中間']
            ]
          },
          '最近では、発酵の工程を工夫したさまざまな精製方法も生まれています。お豆を選ぶときは、ぜひ精製方法にも注目してみてください。'
        ]
      },
      {
        id: 'geisha',
        date: '2025.6.20',
        cat: 'BEANS',
        title: 'ゲイシャ品種とは？',
        img: './img/omakase-glass.png',
        body: [
          'スペシャルティコーヒーの世界で特に人気の高い「ゲイシャ（Geisha / Gesha）」。もともとはエチオピアのゲシャ地方で見つかった品種です。',
          'ジャスミンのような花の香りや、柑橘、ベルガモットを思わせる華やかな風味が特徴です。パナマでの栽培が知られるようになってから、世界中で注目されるようになりました。',
          '生産量が少なく、品評会やオークションでは高値がつくこともあります。Melでも、パナマを中心にさまざまな農園のゲイシャをご用意しています。'
        ]
      },
      {
        id: 'best-of-panama',
        date: '2025.5.28',
        cat: 'BEANS',
        title: '「Best of Panama」ってなに？',
        visual: [['label', 'Auction'], ['ttl', 'BEST OF'], ['ttl', 'PANAMA']],
        body: [
          'ニュースでもたびたび登場する「Best of Panama（BOP）」。パナマのスペシャルティコーヒー協会が毎年開催している品評会とオークションです。',
          '国内外の審査員がパナマの農園から出品されたコーヒーを評価し、上位のロットは国際オークションにかけられます。特にゲイシャ部門は世界中から注目を集めています。',
          'BOPで評価された農園のお豆は、品質の高さの証。Melでも、BOPの常連農園のお豆を数多くお届けしています。'
        ]
      },
      {
        id: 'osaka',
        date: '2025.4.17',
        cat: 'SHOP',
        title: 'Mel Coffee Roasters Osaka',
        img: './img/col-timeout.png',
        body: [
          '2025年3月21日にグランドオープンしたグラングリーン大阪。その南館地下1階に「Mel Coffee Roasters Osaka」がオープンしました。',
          'コンセプトは「記憶に残るコーヒー」。デイリーに楽しめるスペシャルティコーヒーから、ハイグレードなロット、コンペティションで使われるようなロットまで。おいしいコーヒーを一人でも多くの方に届けたいという想いで営業しています。',
          '大阪駅のこのお店では、新町店とは異なるラインナップのお豆もご用意する予定です。',
          '店舗のすぐそばには緑あふれるグラングリーンの公園が広がり、天気の良い日にはテイクアウトのコーヒーを片手に芝生の広場でのんびり過ごすのもおすすめ。関西の人気店が集まる「Time Out Market Osaka」も近く、お食事の前後やちょっとした休憩にも気軽にお立ち寄りください。',
          {
            type: 'box',
            title: 'Mel Coffee Roasters Osaka',
            rows: [
              ['住所', '大阪市北区大深町5-54\nグラングリーン大阪 南館 B1F'],
              ['Instagram', '@melcoffeeroasters_osaka']
            ]
          }
        ]
      },
      {
        id: 'hand-drip',
        date: '2025.3.5',
        cat: 'BREWING',
        title: 'はじめてのハンドドリップ',
        img: './img/about-pourover.jpg',
        body: [
          'ご自宅でおいしいコーヒーを淹れたい方へ。ハンドドリップの基本をご紹介します。',
          { type: 'head', label: 'How to Brew', title: 'ハンドドリップの基本', note: '1杯分のめやす' },
          {
            type: 'list',
            items: [
              'お豆を中細挽きにし、ドリッパーにセットします。',
              'お湯を少しだけ注いで、粉全体を湿らせて30秒ほど蒸らします。',
              '中心から「の」の字を描くように、数回に分けてお湯を注ぎます。',
              '落ちきったら、全体を軽く混ぜてからカップに注ぎます。'
            ]
          },
          'まずはスケールでお豆とお湯の量を量るところから始めてみてください。同じ条件で淹れられるようになると、味の違いにも気づきやすくなります。'
        ]
      },
      {
        id: 'grind',
        date: '2025.1.22',
        cat: 'BREWING',
        title: '挽き目で味はどう変わる？',
        img: './img/omakase-drip.png',
        body: [
          'コーヒーの味を左右する大切な要素のひとつが「挽き目」です。',
          '細かく挽くほど成分が出やすくなり、濃く、苦味の強い味わいになります。粗く挽くと成分は出にくくなり、すっきりと軽い味わいになります。',
          '「いつもより苦い」「なんだか薄い」と感じたときは、まず挽き目を少しだけ変えてみてください。それだけで、ぐっとバランスがよくなることがあります。'
        ]
      },
      {
        id: 'gift-guide',
        date: '2024.12.1',
        cat: 'SHOP',
        title: 'コーヒーギフトの選び方',
        visual: [['label', 'Gift'], ['ttl', 'COFFEE'], ['ttl', 'GIFT']],
        body: [
          '大切な方へのギフトに、コーヒーはいかがでしょうか。',
          'ふだんからハンドドリップを楽しんでいる方にはお豆を、手軽に楽しみたい方にはドリップパックを。贈るお相手のコーヒーの楽しみ方を思い浮かべながら選ぶのがおすすめです。',
          '迷ったときは、お気軽にスタッフへご相談ください。お相手の好みに合わせて、一緒にお選びいたします。'
        ]
      },
      {
        id: 'water-temp',
        date: '2024.11.12',
        cat: 'BREWING',
        title: 'お湯の温度と、\n味のバランス',
        visual: [['label', 'Brewing'], ['ttl', '90℃'], ['sub', 'WATER TEMPERATURE']],
        body: [
          'ハンドドリップでは、お湯の温度も味わいに影響します。',
          '温度が高いと成分がしっかり出て、苦味やコクが強くなります。温度が低いと、酸味が感じやすく、やわらかな味わいになります。',
          '浅煎りのお豆は少し高めの温度で香りを引き出し、深煎りのお豆は少し低めの温度で苦味をおだやかに。お豆に合わせて、温度を調整してみてください。'
        ]
      },
      {
        id: 'iced-coffee',
        date: '2024.7.8',
        cat: 'BREWING',
        title: '急冷式アイスコーヒーの淹れ方',
        img: './img/omakase-shots.png',
        body: [
          '暑い季節にぴったりの、急冷式アイスコーヒーの淹れ方をご紹介します。',
          'サーバーに氷を入れておき、その上に直接ドリップする方法です。淹れたてのコーヒーを一気に冷やすことで、香りを閉じ込めたまま、すっきりとしたアイスコーヒーに仕上がります。',
          '氷が溶けるぶん、ホットのときよりもお豆を多め、お湯を少なめにするのがポイントです。'
        ]
      },
      {
        id: 'storage',
        date: '2024.5.30',
        cat: 'BEANS',
        title: 'コーヒー豆のおいしい保存方法',
        img: './img/about-shelf.jpg',
        body: [
          'コーヒー豆は、空気・光・湿気・温度によって少しずつ風味が変わっていきます。',
          'お豆は袋の空気をしっかり抜いて口を閉じ、直射日光の当たらない涼しい場所で保存してください。粉に挽くと空気に触れる面が増えて風味が落ちやすくなるので、できるだけお豆のまま保存し、淹れる直前に挽くのがおすすめです。',
          '長く保存する場合は、小分けにして冷凍するのもひとつの方法です。'
        ]
      },
      {
        id: 'cold-brew',
        date: '2024.4.17',
        cat: 'BREWING',
        title: 'COLD BREW PACK |\nおいしい作り方',
        img: './img/col-coldbrew.jpg',
        body: [
          'ご家庭でかんたんに水出しコーヒーが作れる「COLD BREW PACK」。麦茶を作るような感覚で、1パックにつき250mlの水から手軽に作れます。',
          '夜に仕込んでおけば翌朝に、朝に仕込んでおけば帰宅後に、冷たくておいしいコーヒーをお楽しみいただけます。',
          { type: 'head', label: 'How to Brew', title: 'おいしい作り方', note: '浅煎り（Light Roast）／ 17g × 5個入り' },
          {
            type: 'list',
            items: [
              'パック1つに、常温の水250mlを注ぎます。',
              'そのまま常温で1時間おきます。',
              '冷蔵庫に入れて12時間冷やします。',
              'パックを取り出し、よく混ぜてからお早めにお召し上がりください。'
            ]
          },
          'パックを浸けておく時間で、濃さをお好みに調整できます。COLD BREW PACKは店頭とOnline Storeでお買い求めいただけます。'
        ]
      },
      {
        id: 'ultrakoki',
        date: '2024.2.15',
        cat: 'BREWING',
        title: 'Ultrakoki -COFFEESECRET-\nについて',
        img: './img/col-ultrakoki.png',
        body: [
          'Mel Coffee Roastersでは、Ultrakoki（ウルトラコキ）のスマートコーヒースケールの取り扱いを始めました。',
          '私たちは2019年からこのスケールを使い続けていますが、ハンドドリップ用のスケールとしては最高峰だと断言できます。ブリュワーズカップの世界大会でも多くの選手が使用している、まさにトップオブトップのスケールです。',
          '「同じように淹れたはずなのに、味が違う」。その理由を、アプリで抽出データを振り返ることで確かめられるのが大きな魅力です。',
          { type: 'head', label: 'Feature', title: '上下2分割のスケール構造', note: '比率・流速・温度をリアルタイムに計測' },
          {
            type: 'spec',
            rows: [
              ['計測項目', '抽出量 / 時間 / 温度 / 比率 / 流速'],
              ['温度計', 'コーヒー粉に浸かっている部分を計測'],
              ['アプリ', '抽出レシピの作成・保存・振り返り'],
              ['CS900', '上部スケールの高さ調整に対応']
            ]
          },
          '第一弾の入荷分は完売し、現在は入荷待ちとなっております。発送までお時間をいただく場合がございますが、ご了承ください。'
        ]
      },
      {
        id: 'cupping',
        date: '2023.11.6',
        cat: 'CULTURE',
        title: 'カッピングってなに？',
        img: './img/about-sensory.jpg',
        body: [
          '「カッピング」とは、コーヒーの香りや味わいを評価するためのテイスティング方法です。',
          '挽いたお豆にお湯を注ぎ、香りを確かめたあと、スプーンですくって勢いよくすすります。そうすることで、香りや酸、甘さ、余韻などを細かく感じ取ることができます。',
          'Melでは、生豆の買付や焙煎のチェックのために、スタッフ全員が毎日カッピングを行っています。'
        ]
      },
      {
        id: 'specialty',
        date: '2023.8.19',
        cat: 'CULTURE',
        title: 'スペシャルティコーヒーを\n扱うお店',
        visual: [['label', 'What is'], ['ttl', 'SPECIALTY'], ['ttl', 'COFFEE']],
        body: [
          '私たちが毎日飲んでいる一杯のコーヒー。その一杯は、長い道のりを経て手元に届いています。スペシャルティコーヒーを扱うお店として、改めてその意味をお伝えしたいと思います。',
          'コーヒーは、木に実るチェリーから始まります。木が育つまでには長い年月がかかり、小さなチェリーをひと粒ずつ手で摘み取ります。その後、ウォッシュドやナチュラル、近年では発酵など適切な方法で処理し、欠点豆を取り除きながら細かく品質を管理していきます。',
          'こうして品質を守った優れたコーヒーには適正な価格がつき、生産者の安定した生産につながります。生産者を守り、品質を高め、最終的には消費者にも還元してコーヒーの未来を守る。それがスペシャルティコーヒー協会設立の目的です。',
          { type: 'head', label: 'From seed to cup', title: '一杯に関わるすべての人へ', note: '栽培・精製・焙煎・抽出' },
          '劣化のない状態で届いた生豆を焙煎士が焼き上げ、バリスタがグラム、秒、目盛り、温度を毎日調整しながら一杯に仕上げる。どれかひとつでも欠ければ成り立たない、繊細で大切な流れです。',
          'スペシャルティコーヒーの第一条件は「おいしい」こと。私たちがお届けする酸味は、すっぱさではなく、フルーツのような心地よい酸味と甘さ。それこそがコーヒーチェリー本来の味わいです。その一杯が、皆様の幸せにつながれば嬉しく思います。'
        ]
      },
      {
        id: 'q-grader',
        date: '2023.6.14',
        cat: 'CULTURE',
        title: 'Qグレーダーという仕事',
        img: './img/omakase-profile.png',
        body: [
          '「Qグレーダー」は、コーヒーの品質を国際的な基準で評価できる鑑定士の資格です。',
          '試験では、カッピングによる評価だけでなく、香りの識別や生豆・焙煎豆の欠点の見極めなど、幅広い能力が求められます。',
          'Melのオーナー文元も、アラビカQグレーダーの資格を持っています。確かな評価の目で選んだお豆を、皆様にお届けしています。'
        ]
      },
      {
        id: 'pairing',
        date: '2023.3.20',
        cat: 'CULTURE',
        title: 'コーヒーとフードのペアリング',
        img: './img/omakase-pairing.png',
        body: [
          'ワインと料理のように、コーヒーにも相性のよい食べものがあります。',
          '果実のような酸をもつ浅煎りのコーヒーには、フルーツを使ったお菓子を。コクのある深煎りのコーヒーには、チョコレートやナッツを。似た風味を合わせると、お互いの味わいがより引き立ちます。',
          'MEL COFFEEの「COFFEE OMAKASE」では、コーヒーに合わせた一皿とのペアリングもお楽しみいただけます。'
        ]
      },
      {
        id: 'probat',
        date: '2023.1.18',
        cat: 'SHOP',
        title: '焙煎機の話',
        img: './img/omakase-roaster.png',
        body: [
          'Mel Coffee Roastersでは、1968年のプロバットL5と、1960年のUG15という2台のヴィンテージ焙煎機を使っています。',
          'どちらもリファビッシュとカスタムを重ね、スペシャルティコーヒーの個性を引き出せるよう手を加えてきました。',
          '季節や気温、湿度、生豆の状態に合わせて、常に最適なローストプロファイルを探し続けています。'
        ]
      },
      {
        id: 'jsc2022',
        date: '2022.10.18',
        cat: 'BEANS',
        title: 'ジャパン サイフォニスト チャンピオンシップ\n(JSC) 2022 優勝コーヒー豆',
        visual: [['label', 'Champion Beans'], ['ttl', 'JSC'], ['ttl', '2022']],
        body: [
          'ジャパン サイフォニスト チャンピオンシップ（JSC）2022にて、Kondo Coffee Standの近藤さんが優勝されました。競技には、Mel Coffee Roastersがご提供したコーヒー豆が使われています。',
          '決勝は、サイフォンで淹れたブレンドコーヒーとシグネチャービバレッジを、制限時間15分の中で提供する競技です。コーチングを担当したMASAが競技用のお豆もご依頼いただいたことから、今回のご提供につながりました。',
          { type: 'head', label: 'Blend', title: 'Ethiopia 80% / Honduras 20%', note: '練習時の65:35から、本番前日に配合を変更' },
          {
            type: 'spec',
            rows: [
              ['Ethiopia', 'Special Fermentation Hambella（Guji）'],
              ['Honduras', 'El Puente TIM Natural Geisha（Marcala）'],
              ['Roast', '両ロットとも9分台で焙煎']
            ]
          },
          '本番前日に東京で抽出したところ、2つのお豆のpHの差が大きすぎたため、直前で配合を変更しました。ドライングを短く、メイラード反応とデベロップメントタイムを長くとる焙煎で、味わいの出方を仕上げています。'
        ]
      },
      {
        id: 'coffee-day-2022',
        date: '2022.10.1',
        cat: 'CULTURE',
        title: '【International Coffee day |\n10月1日は国際コーヒーの日】',
        visual: [['label', 'October 1st'], ['ttl', 'COFFEE'], ['ttl', 'DAY']],
        body: [
          '10月1日は「International Coffee day」、国際コーヒーの日です。',
          'この日にちなんで、10月1日から5日までの期間限定でキャンペーンを開催します。',
          'コーヒーに関わるすべての人に感謝を込めて。この機会に、いつもと違うお豆にもぜひ出会ってみてください。'
        ]
      },
      {
        id: 'mothers-day-2022',
        date: '2022.4.15',
        cat: 'SHOP',
        title: 'Mel Coffee Roasters\n母の日コーヒーギフト・プレゼントランキング!!',
        img: './img/onlineshop-box.png',
        body: [
          '2022年の母の日に向けて、コーヒーギフトの販売を始めました。',
          '今年はたくさんの種類をご用意しています。人気のギフトをランキング形式でご紹介しますので、プレゼント選びの参考にしてみてください。',
          'いつもの「ありがとう」を、一杯のコーヒーと一緒に届けてみませんか。'
        ]
      },
      {
        id: 'subscription-april',
        date: '2022.3.24',
        cat: 'SUBSCRIPTION',
        title: 'April | SUBSCRIPTION |\n4月のコーヒー定期便',
        img: './img/col-nn.png',
        body: [
          '2022年4月のコーヒー定期便は、ニカラグア・エンバシー農園のナチュラルプロセスをお届けします。',
          'オーナーのセルヒオさんのお宅でカッピングをした際、とてもクリーンなニカラグアのコーヒーに出会い、買い付けを決めました。ホンジュラスとの国境近く、ニカラグア北部の山岳地帯に位置する農園で、収穫時期が他の農園と3〜4か月ほどずれる特別なロットです。',
          { type: 'head', label: 'Subscription', title: 'Nicaragua Embassy Natural', note: 'スイートキャラメル、スイートオレンジ、スイートナッツ' },
          {
            type: 'spec',
            rows: [
              ['Farm', 'Embassy'],
              ['Country', 'Nicaragua'],
              ['Area', 'Nueva Segovia'],
              ['Process', 'Natural'],
              ['Variety', 'Catuai'],
              ['Altitude', '1,500m - 1,800m']
            ]
          },
          'コーヒー定期便では、毎月100g×2種類のコーヒーを送料無料でご自宅のポストにお届けします。いつでもスキップ可能で、定期便会員の方はすべてのコーヒー豆を10〜15%割引でご購入いただけます。'
        ]
      },
      {
        id: 'melbourne-2',
        date: '2022.2.18',
        cat: 'CULTURE',
        title: 'メルボルンのスペシャルティコーヒー\nVOL.2',
        visual: [['label', 'Coffee Culture'], ['ttl', 'MELBOURNE'], ['sub', 'VOL.2']],
        body: [
          '前回は、メルボルンで初めてスペシャルティコーヒーに出会ったお話をしました。',
          '朝からカフェを巡る日々のなかで気づいたのは、おいしいと感じたお店の多くが、個人経営から始まったお店だということでした。',
          'お店ごとに焙煎や抽出へのこだわりがあり、バリスタとお客様の距離が近い。その文化が、のちのMel Coffee Roastersのお店づくりにつながっていきます。'
        ]
      },
      {
        id: 'melbourne',
        date: '2022.1.11',
        cat: 'CULTURE',
        title: 'メルボルンのスペシャルティコーヒー\nVOL.1',
        visual: [['label', 'Coffee Culture'], ['ttl', 'MELBOURNE'], ['sub', 'VOL.1']],
        body: [
          '2008年から世界を巡り、2010年にたどり着いたメルボルン。一年を通して少し肌寒いこの街には数えきれないほどのカフェがあり、テイクアウトのコーヒーを片手に歩く人であふれていました。',
          '滞在して1週間ほどたった頃、毎日10〜20人の行列ができるカフェ「Brother Baba Budan」に出会います。フレンドリーなスタッフと会話を交わしながら待つこと数分、そこで初めてスペシャルティコーヒーを口にしました。',
          '苦味がなく、甘く、ほのかに香ばしく、上質な酸味がある。それまで飲んできた缶コーヒーやカフェのコーヒーとはまったく違う一杯に、大きな衝撃を受けました。',
          { type: 'head', label: 'Melbourne', title: 'なぜコーヒーに味わいがあるのか', note: '' },
          'その日からほぼ毎日同じカフェに通い、1か月ほどたった頃、スタッフに疑問をぶつけると「それが本当のコーヒーだよ。メルボルンには他にもおいしい店がたくさんある」と教えてくれました。そこから、朝6時からカフェを巡る日々が始まります。（つづく）'
        ]
      },
      {
        id: 'shinmachi',
        date: '2021.12.3',
        cat: 'SHOP',
        title: '新町の焙煎所から',
        img: './img/about-storefront.png',
        body: [
          'Mel Coffee Roastersの本店は、大阪・新町にある焙煎所併設のお店です。',
          '店内では、焙煎したてのお豆の販売や、スタッフによるハンドドリップのコーヒーをお楽しみいただけます。焙煎機が動いている日には、焙煎の様子をご覧いただけることもあります。',
          'お豆選びに迷ったら、お気軽にスタッフにお声がけください。'
        ]
      },
      {
        id: 'subscription-nov',
        date: '2021.10.14',
        cat: 'SUBSCRIPTION',
        title: '【11月 | コーヒー定期便のご案内】',
        img: './img/col-subscription.png',
        body: [
          '11月のコーヒー定期便では、新しく入荷したエチオピアのお豆をお届けします。',
          'エチオピアならではの華やかな香りと、果実のような甘さをお楽しみください。',
          '定期便は、ライフスタイルに合わせて容量をお選びいただけます。Online Storeよりお申し込みください。'
        ]
      },
      {
        id: 'subscription-oct',
        date: '2021.9.9',
        cat: 'SUBSCRIPTION',
        title: 'October | SUBSCRIPTION |\n10月のコーヒー定期便',
        visual: [['label', 'Subscription'], ['ttl', 'OCTOBER'], ['sub', 'HONDURAS']],
        body: [
          '10月のコーヒー定期便は、ホンジュラスのスペシャルティコーヒーをお届けします。',
          'コーヒー定期便は、毎月たくさんのお客様にご利用いただいています。季節ごとにいちばんおいしいお豆を選んでお届けしますので、毎月の楽しみにしていただけたら嬉しいです。'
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

  // 記事のページの URL を作る（例：./column_detail.html?id=grand-open）
  function url(item) {
    return data.detail + '?id=' + item.id;
  }

  // タイトルの改行（\n）を消す（タブ・パンくず・関連記事用）
  function plain(title) {
    return title.replace(/\n/g, '');
  }

  // URL の ?id=grand-open から、何番目の記事かを探す（見つからないときは、一番新しい記事＝0番目）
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

  // ブラウザのタブのタイトルと、ページ上の「Column」・パンくずリスト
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
