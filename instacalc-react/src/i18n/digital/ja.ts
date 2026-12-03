import { numberFormat } from "./format";
import type { DigitalCopy, LoremUnitKey } from "./types";

const UNITS_JA: Record<LoremUnitKey, string> = { paragraphs: "段落", sentences: "文", words: "語" };

export const ja: DigitalCopy = {
  common: {
    eyebrow: "デジタルツール",
    results: "結果",
    copyResults: "結果をコピー",
    copied: "コピーしました",
    clear: "クリア",
    words: (n) => `${numberFormat("ja").format(n)}語`,
    sentences: (n) => `${numberFormat("ja").format(n)}文`,
    paragraphs: (n) => `${numberFormat("ja").format(n)}段落`,
    characters: (n) => `${numberFormat("ja").format(n)}文字`,
    duration: (seconds) => {
      const s = Math.max(0, Math.round(seconds));
      if (s < 60) return `${s}秒`;
      const m = Math.floor(s / 60);
      const rest = s % 60;
      if (m < 60) return rest ? `${m}分${rest}秒` : `${m}分`;
      const h = Math.floor(m / 60);
      const restMin = m % 60;
      return restMin ? `${h}時間${restMin}分` : `${h}時間`;
    },
    crack: ({ value, unit }) => {
      switch (unit) {
        case "instant":
          return "瞬時";
        case "universe":
          return "宇宙の年齢より長い";
        case "thousandYears":
          return `${value}千年`;
        case "millionYears":
          return `${value}百万年`;
        default:
          return `${value}${{ seconds: "秒", minutes: "分", hours: "時間", days: "日", years: "年" }[unit]}`;
      }
    },
    strength: { weak: "弱い", fair: "やや弱い", good: "良好", strong: "強い" },
  },
  wordCounter: {
    points: [
      "英単語数・文字数をリアルタイムで計測",
      "読了時間（225語/分）と朗読時間を表示",
      "文数・段落数・行数・最長の単語を算出",
      "ブラウザ内だけで処理され安全",
    ],
    inputLabel: "テキストを貼り付けまたは入力",
    placeholder: "エッセイ、英作文、ブログ記事、スピーチ原稿をここに貼り付けてください…",
    hint: "すべて端末上で計算され、入力した文章が外部サーバーへ送信されることはありません。",
    badge: (n) => `${numberFormat("ja").format(n)}語`,
    heroLabel: "単語数（ワード数）",
    tiles: {
      characters: "文字数（空白含む）",
      noSpaces: "文字数（空白なし）",
      sentences: "文の数",
      paragraphs: "段落数",
      lines: "行数",
      avgWordLength: "平均単語長",
      readingTime: "読了時間の目安",
      speakingTime: "スピーチ時間",
    },
    longestWordLabel: "最も長い単語",
    summary: {
      words: "単語数",
      characters: "文字数",
      readingTime: "読了時間",
      speakingTime: "朗読時間",
    },
    notes: {
      title: "ワードカウンターの使い方とカウント基準",
      paragraphs: [
        "英語のレポート・英作文（エッセイ）、ブログ記事、プレゼン原稿などの語数制限を確認するときに使える無料ワードカウンターです。「don’t」などの短縮形やハイフンでつないだ複合語も標準的なワープロソフトと同様に1語として数えます。",
      ],
      sections: [
        {
          heading: "用途別の単語数・読了時間の目安",
          paragraphs: [
            "読了時間は毎分225語、スピーチ（音読）時間は毎分130語を基準にしています。",
          ],
          bullets: [
            "英語エッセイ・大学出願書類：500〜650語が標準的な指定枠です。",
            "SEO記事・解説ブログ：1,200〜2,500語（読了目安 約5〜10分）。",
            "5分間の英語プレゼン原稿：約650語前後が聞き取りやすい分量です。",
          ],
        },
        {
          heading: "日本語文章と英文のカウントの違い",
          paragraphs: [
            "日本語のようにスペースで単語を区切らない言語では単語数よりも「文字数（空白なし）」が重視されます。SNSや原稿用紙の文字数を確認したい場合は文字数カウンターもあわせてご活用ください。",
          ],
        },
      ],
    },
  },
  characterCounter: {
    points: [
      "空白あり・空白なしの文字数を同時計測",
      "文字・数字・記号の内訳をリアルタイム表示",
      "X（Twitter）・SMS・SEOタイトルの上限判定",
      "登録不要・ブラウザ完結でプライバシー保護",
    ],
    inputLabel: "カウントするテキスト",
    placeholder: "文字数を数えたい文章・タイトル・SNS投稿文を入力してください…",
    hint: "計算はすべてお使いのブラウザ内で行われ、テキストは保存・送信されません。",
    badge: (n) => `${numberFormat("ja").format(n)}文字`,
    heroLabel: "文字数（空白含む）",
    tiles: {
      noSpaces: "空白なし文字数",
      letters: "文字（かな・漢字・英字）",
      digits: "数字",
      punctuation: "句読点・記号",
      words: "単語数",
      sentences: "文の数",
      paragraphs: "段落数",
    },
    limitsTitle: "主要な文字数制限チェック",
    limits: {
      xPost: "X（旧Twitter）通常投稿",
      xPremium: "X（旧Twitter）Premium",
      sms: "SMSメッセージ",
      seoTitle: "SEOページタイトル",
      seoDesc: "SEOメタディスクリプション",
      instagram: "Instagramキャプション",
      linkedin: "LinkedIn投稿",
    },
    remaining: (n) => `残り ${n}`,
    over: (n) => `${n} 超過`,
    summary: {
      characters: "文字数",
      noSpaces: "空白なし",
      words: "単語数",
      sentences: "文の数",
    },
    notes: {
      title: "文字数カウント（空白あり・空白なし）のポイント",
      paragraphs: [
        "空白（全角・半角スペースや改行）を含む文字数と、空白を除いた文字数の両方を即時に計算します。エントリーシート（ES）や原稿、SNS投稿など用途に合わせて確認できます。",
      ],
      sections: [
        {
          heading: "SEO・SNSで推奨される文字数目安",
          paragraphs: [
            "検索結果やSNSタイムラインでは一定の長さを超えると末尾が「…」で省略されるため、事前チェックが効果的です。",
          ],
          bullets: [
            "SEOタイトル：日本語30〜35文字前後（英語60文字以内）が省略されにくい長さです。",
            "メタディスクリプション：日本語80〜120文字、英語155〜160文字が目安です。",
            "X（旧Twitter）：標準ポストは全角140文字／半角280文字相当です。",
          ],
        },
      ],
    },
  },
  caseConverter: {
    points: [
      "大文字・小文字・タイトルケース・文頭大文字に変換",
      "camelCase・snake_case・kebab-caseにも対応",
      "元のテキストを保持したまま別枠に出力",
      "ワンクリックでクリップボードへコピー",
    ],
    inputLabel: "変換したいテキスト",
    placeholder: "大文字・小文字を変換したい英文やコード識別子を入力してください…",
    hint: "変換後の文章は別のボックスに表示されるため、元の入力が上書きされることはありません。",
    badge: (n) => `${numberFormat("ja").format(n)}語`,
    modes: {
      upper: "UPPERCASE（すべて大文字）",
      lower: "lowercase（すべて小文字）",
      title: "Title Case（単語の先頭大文字）",
      sentence: "Sentence case（文頭のみ大文字）",
      camel: "camelCase",
      snake: "snake_case",
      kebab: "kebab-case",
    },
    outputLabel: (modeLabel) => `変換結果：${modeLabel}`,
    heroLabel: "出力文字数",
    tiles: {
      words: "単語数",
      noSpaces: "空白なし文字数",
      lines: "行数",
    },
    summaryPrefix: (modeLabel) => `変換結果（${modeLabel}）:`,
    notes: {
      title: "大文字・小文字変換の使い分けガイド",
      paragraphs: [
        "Caps Lockの押し間違いで全部大文字になってしまった英文を直したり、見出しやプログラム変数名の記法を一括で統一したりするのに便利な無料オンライン変換ツールです。",
      ],
      sections: [
        {
          heading: "文章フォーマットとプログラミング記法",
          paragraphs: [
            "英文タイトルや見出しには単語の頭文字を大文字にする Title Case、本文には文頭のみ大文字にする Sentence case を使います。",
          ],
          bullets: [
            "camelCase：JavaScript や TypeScript、Java の変数名・メソッド名に。",
            "snake_case：Python の関数名、環境変数、データベースのカラム名に。",
            "kebab-case：SEOを意識したURLスラッグやCSSクラス名に最適です。",
          ],
        },
      ],
    },
  },
  duplicateRemover: {
    points: [
      "重複した行をワンクリックで自動削除",
      "最初に出現した行と元の並び順を維持",
      "空白行と前後の余分なスペースを整理",
      "数千行のリストもブラウザ内で高速処理",
    ],
    inputLabel: "リストを入力（1行に1項目）",
    placeholder: "1行ずつ項目を貼り付けてください…\n例：\n東京\n大阪\n東京",
    hint: "前後の空白と連続スペースを整えたうえで比較します。大文字・小文字は区別されるため「apple」と「Apple」は両方残ります。",
    badge: (unique) => `重複なし ${unique}行`,
    ignoreCase: "大文字・小文字を区別しない",
    sortLines: "昇順に並べ替え",
    outputLabel: "重複削除後のリスト",
    heroLabel: "削除された重複行",
    tiles: {
      uniqueKept: "残ったユニーク行",
      linesIn: "入力された行数",
      wordsOut: "結果の語数",
    },
    summary: {
      linesIn: "入力行数",
      uniqueLines: "ユニーク行数",
      duplicatesRemoved: "削除した重複行",
    },
    notes: {
      title: "重複行削除ツールが役立つ場面",
      paragraphs: [
        "スプレッドシートやCSVから抜き出したメールアドレス一覧、SEOキーワードリスト、商品IDや請求書番号などの重複を一瞬で整理したいときに便利です。",
      ],
      sections: [
        {
          heading: "元の順番を崩さずに重複だけを取り除く仕組み",
          paragraphs: [
            "ソート（並べ替え）を行わずに上から順に出現を判定するため、元のリストの順序を保ったまま2回目以降の重複行と空行だけをきれいに除去できます。",
          ],
        },
      ],
    },
  },
  sentence: {
    points: [
      "入力するだけで文の数を表示",
      "1文ごとの長さがわかる",
      "25語以上の長い文をチェック",
      "テキストはブラウザ内だけで処理",
    ],
    inputLabel: "テキストを貼り付け",
    placeholder: "文章・レポート・記事をここに貼り付けてください…",
    hint: "文は「。！？」や「. ! ?」で区切られます。「Dr.」などの略語やイニシャルでは区切りません。",
    badge: (n) => `${numberFormat("ja").format(n)}文`,
    heroLabel: "文の数",
    tiles: {
      words: "語数",
      average: "1文あたりの平均語数",
      longest: "最長の文",
      shortest: "最短の文",
      characters: "文字数",
      readingTime: "読了時間",
    },
    breakdownTitle: "文の長さの分布",
    buckets: ["1〜10語", "11〜20語", "21〜30語", "31語以上"],
    longLabel: "25語以上（読みにくい）",
    summary: {
      sentences: "文の数",
      words: "語数",
      average: "1文あたりの平均語数",
      longest: "最長の文",
    },
    notes: {
      title: "文の長さの目安は",
      paragraphs: [
        "読みやすさを測る指標（Flesch、Gunning Fog、自治体の公用文ガイドラインなど）が最も重視するのは、1文あたりの平均的な長さです。目安は15〜20語。25語を超えると、読者は句点にたどり着く前に主語と述語の関係を見失いがちになります。このツールが25語以上の文を別に数えているのはそのためです。",
        "平均が長くなる原因は語彙ではなく構造であることがほとんどです。「〜で、〜で」と接続したり、修飾節を重ねたりすると文は伸びます。二つに分けるコストはほとんどありません。短い文が続くと今度はリズムが単調になるので、長短を意図的に混ぜるのがコツです。",
        "判定は句読点に従うため、句点のない見出しや箇条書きも1文として数え、「etc.」のような略語や小数点では文を区切りません。入力したテキストはブラウザ内で処理され、サーバーには送信されません。",
      ],
    },
  },
  password: {
    points: [
      "端末上で暗号学的に生成",
      "8〜64文字、記号の有無を選択",
      "エントロピーと解読時間を表示",
      "サーバー送信・保存は一切なし",
    ],
    hint: "ブラウザの暗号学的乱数生成器から作るため、同じパスワードが二度出ることはありません。",
    lengthLabel: "パスワードの長さ",
    lengthBadge: (n) => `${numberFormat("ja").format(n)}文字`,
    lengthHint: (pool) =>
      `1文字増えるごとに、取りうる組み合わせは文字プールの大きさ（現在${pool}種）だけ増えます。`,
    noLookAlikes: "紛らわしい文字を除外",
    generate: "新しいパスワードを生成",
    outputLabel: "生成されたパスワード",
    heroLabel: "強度",
    tiles: {
      entropy: "エントロピー",
      pool: "使用できる文字",
      crack: "解読にかかる時間",
      length: "文字数",
    },
    notes: {
      title: "強いパスワードとは",
      paragraphs: [
        "強さを決めるのは予測できなさであり、単語の文字を記号に置き換えることではありません。94種の文字から無作為に選んだパスワードは1文字あたり約6.6ビットのエントロピーを持つため、16文字なら約105ビットになります。専用ハードウェアを使っても総当たりでは到底たどり着けない水準です。語呂合わせと2文字の置換では、通常その半分にも届きません。",
        "最も安価な強化は長さです。12文字のパスワードに4文字加えるだけで、探索空間は約62万倍になります。日常的なアカウントは12文字以上、メール・銀行・パスワード管理のマスターパスワードは16文字以上を目安にしてください。ここが破られると他もすべて破られるためです。",
        "声に出して伝えたり、スマートフォンのキーパッドで入力したりする場合は「紛らわしい文字を除外」をオンにしてください。O/0、l/1/I などが除かれます。記号は文字プールを広げますが、記号を受け付けないサイトもあるため、その場合は記号を外して長さで補うのが安全です。生成はすべてブラウザ内で行われ送信されませんが、使い回さずパスワード管理アプリに保存してください。",
      ],
    },
  },
  lorem: {
    points: [
      "段落・文・語数で指定",
      "定番のLorem ipsumから開始",
      "ワンクリックで全文コピー",
      "プレーンテキストのみ",
    ],
    amountLabel: "生成する量",
    units: UNITS_JA,
    badge: (n, unit) => `${numberFormat("ja").format(n)}${UNITS_JA[unit]}`,
    startChip: "「Lorem ipsum…」で始める",
    hint: "段落は3〜5文で構成され、残りは標準のLorem ipsum語彙から生成されます。",
    outputLabel: "生成されたテキスト",
    heroLabel: "生成した語数",
    tiles: {
      characters: "文字数",
      paragraphs: "段落数",
      sentences: "文の数",
      noSpaces: "空白を除く文字数",
    },
    notes: {
      title: "なぜLorem ipsumを使うのか",
      paragraphs: [
        "意味の読めない文章を置いておくと、レビューする人はコピーではなくレイアウト（行長・行間・コントラスト）を見ます。これがLorem ipsumの目的です。実際の言葉が入った瞬間、誰かが文章を直し始めてしまいます。",
        "ページや記事テンプレートを埋めるときは段落単位が便利です。カードや引用、お客様の声には文単位、文字数を固定したいデザインには語数指定が向いています。プレースホルダーが「原稿がまだ無い」ことを隠してしまわないよう、量は短めに。1スロットにつき1段落で十分です。",
      ],
    },
  },
};
