import { numberFormat } from "./format";
import type { DigitalCopy, LoremUnitKey } from "./types";

const UNITS_KO: Record<LoremUnitKey, string> = { paragraphs: "문단", sentences: "문장", words: "단어" };

export const ko: DigitalCopy = {
  common: {
    eyebrow: "디지털 도구",
    results: "결과",
    copyResults: "결과 복사",
    copied: "복사됨",
    clear: "지우기",
    words: (n) => `${numberFormat("ko").format(n)}단어`,
    sentences: (n) => `${numberFormat("ko").format(n)}문장`,
    paragraphs: (n) => `${numberFormat("ko").format(n)}문단`,
    characters: (n) => `${numberFormat("ko").format(n)}자`,
    duration: (seconds) => {
      const s = Math.max(0, Math.round(seconds));
      if (s < 60) return `${s}초`;
      const m = Math.floor(s / 60);
      const rest = s % 60;
      if (m < 60) return rest ? `${m}분 ${rest}초` : `${m}분`;
      const h = Math.floor(m / 60);
      const restMin = m % 60;
      return restMin ? `${h}시간 ${restMin}분` : `${h}시간`;
    },
    crack: ({ value, unit }) => {
      switch (unit) {
        case "instant":
          return "즉시";
        case "universe":
          return "우주의 나이보다 김";
        case "thousandYears":
          return `${value}천 년`;
        case "millionYears":
          return `${value}백만 년`;
        default:
          return `${value}${{ seconds: "초", minutes: "분", hours: "시간", days: "일", years: "년" }[unit]}`;
      }
    },
    strength: { weak: "약함", fair: "보통", good: "좋음", strong: "강함" },
  },
  wordCounter: {
    points: [
      "영어·한글 단어 수 및 글자수 실시간 계산",
      "읽기 시간(225단어/분) · 말하기 시간 표시",
      "문장·문단·줄 수 및 가장 긴 단어 확인",
      "서버 전송 없이 브라우저에서만 안전하게 처리",
    ],
    inputLabel: "텍스트 붙여넣기 또는 입력",
    placeholder: "에세이, 영문 보고서, 블로그 글, 발표 대본을 여기에 붙여넣으세요…",
    hint: "모든 계산은 사용자 기기에서 즉시 처리되며 입력 내용은 서버로 전송되지 않습니다.",
    badge: (n) => `${numberFormat("ko").format(n)}단어`,
    heroLabel: "단어 수",
    tiles: {
      characters: "글자 수 (공백 포함)",
      noSpaces: "글자 수 (공백 제외)",
      sentences: "문장 수",
      paragraphs: "문단 수",
      lines: "줄 수",
      avgWordLength: "평균 단어 길이",
      readingTime: "읽는 시간",
      speakingTime: "말하는 시간",
    },
    longestWordLabel: "가장 긴 단어",
    summary: {
      words: "단어 수",
      characters: "글자 수",
      readingTime: "읽는 시간",
      speakingTime: "말하는 시간",
    },
    notes: {
      title: "무료 온라인 단어수 세기 사용 안내",
      paragraphs: [
        "영문 에세이(유학·공모전), 논문 초록, 블로그 SEO 포스팅, 스피치 원고를 작성할 때 단어 수와 글자수를 동시에 점검할 수 있습니다. ‘don’t’ 같은 축약형과 하이픈(-)으로 연결된 복합어는 표준 문서 편집기와 동일하게 1단어로 계산합니다.",
      ],
      sections: [
        {
          heading: "문서 유형별 권장 단어 수 및 소요 시간",
          paragraphs: [
            "읽기 시간은 성인 평균 읽기 속도(분당 225단어), 말하기 시간은 발표 속도(분당 130단어)를 기준으로 계산합니다.",
          ],
          bullets: [
            "영문 에세이·자기소개서: 보통 500~650단어 분량을 많이 요구합니다.",
            "SEO 블로그 포스팅·가이드: 1,200~2,500단어(약 5~10분 읽기 분량).",
            "5분 영어 프레젠테이션 대본: 약 650단어 내외가 적당합니다.",
          ],
        },
        {
          heading: "단어수 세기 vs 글자수 세기 차이",
          paragraphs: [
            "영어권 문서나 논문은 단어 수(Word Count)를 기준으로, 국내 입사지원서(자소서)나 SNS는 공백 포함·제외 글자 수를 기준으로 분량을 제한하는 경우가 많습니다.",
          ],
        },
      ],
    },
  },
  characterCounter: {
    points: [
      "공백 포함 · 공백 제외 글자수 동시 측정",
      "문자·숫자·문장부호 세부 개수 표시",
      "X(트위터)·SMS·SEO 제목 및 설명 제한 확인",
      "가입 없이 브라우저에서 즉시 실행",
    ],
    inputLabel: "측정할 텍스트",
    placeholder: "글자수를 확인할 자기소개서, SNS 글, 제목을 입력하세요…",
    hint: "모든 계산은 기기에서 직접 이루어지며 입력한 글은 저장되거나 전송되지 않습니다.",
    badge: (n) => `${numberFormat("ko").format(n)}자`,
    heroLabel: "글자 수 (공백 포함)",
    tiles: {
      noSpaces: "공백 제외 글자 수",
      letters: "문자",
      digits: "숫자",
      punctuation: "문장부호 및 기호",
      words: "단어 수",
      sentences: "문장 수",
      paragraphs: "문단 수",
    },
    limitsTitle: "주요 플랫폼 글자수 제한",
    limits: {
      xPost: "X / 트위터 일반 게시물",
      xPremium: "X / 트위터 (Premium)",
      sms: "SMS 문자 메시지",
      seoTitle: "SEO 페이지 제목 (Title)",
      seoDesc: "SEO 메타 설명 (Description)",
      instagram: "인스타그램 본문",
      linkedin: "링크드인 게시물",
    },
    remaining: (n) => `${n}자 남음`,
    over: (n) => `${n}자 초과`,
    summary: {
      characters: "글자 수",
      noSpaces: "공백 제외",
      words: "단어 수",
      sentences: "문장 수",
    },
    notes: {
      title: "글자수 세기 공백 포함 vs 공백 제외 기준",
      paragraphs: [
        "취업 자기소개서(자소서), 대입 수시 원서, 웹소설 연재, SNS 마케팅 문구를 작성할 때는 사이트마다 공백(띄어쓰기·줄바꿈) 포함 여부가 다릅니다. 이 도구는 공백 포함과 공백 제외 수치를 나란히 표시해 한 번에 확인할 수 있습니다.",
      ],
      sections: [
        {
          heading: "검색엔진 SEO 제목·메타 설명 및 SNS 권장 길이",
          paragraphs: [
            "검색 결과와 소셜 피드에서 문장이 잘리지 않도록 아래 기준을 참고하세요.",
          ],
          bullets: [
            "SEO Title(제목 태그): 한글 30~35자(영문 60자 이내)가 검색 화면에서 잘리지 않습니다.",
            "SEO 메타 설명: 한글 80~110자, 영문 150~160자가 이상적입니다.",
            "X(트위터) 기본 게시물: 280자(한글 기준 약 140자) 제한.",
          ],
        },
      ],
    },
  },
  caseConverter: {
    points: [
      "대문자 · 소문자 · Title Case · 문장 첫 글자 변환",
      "개발용 camelCase · snake_case · kebab-case 지원",
      "원본 텍스트는 그대로 유지되고 별도 박스에 출력",
      "원클릭 결과 복사 지원",
    ],
    inputLabel: "변환할 텍스트",
    placeholder: "대소문자를 바꿀 영어 문장이나 변수명을 붙여넣으세요…",
    hint: "변환된 텍스트는 별도 칸에 표시되므로 원본 문장이 덮어써지지 않습니다.",
    badge: (n) => `${numberFormat("ko").format(n)}단어`,
    modes: {
      upper: "UPPERCASE (모두 대문자)",
      lower: "lowercase (모두 소문자)",
      title: "Title Case (단어 첫 글자 대문자)",
      sentence: "Sentence case (문장 첫 글자만 대문자)",
      camel: "camelCase",
      snake: "snake_case",
      kebab: "kebab-case",
    },
    outputLabel: (modeLabel) => `변환 결과 (${modeLabel})`,
    heroLabel: "출력 글자 수",
    tiles: {
      words: "단어 수",
      noSpaces: "공백 제외 글자 수",
      lines: "줄 수",
    },
    summaryPrefix: (modeLabel) => `변환 결과 (${modeLabel}):`,
    notes: {
      title: "상황별 영문 대소문자 변환 선택 가이드",
      paragraphs: [
        "Caps Lock을 실수로 켜고 입력한 영문 문장을 바로 고치거나, 보고서 제목·영문 논문 타이틀·프로그래밍 식별자 표기법을 한 번에 통일할 수 있습니다.",
      ],
      sections: [
        {
          heading: "문서용 케이스와 개발자용 네이밍 규칙",
          paragraphs: [
            "블로그 제목이나 제품명에는 단어마다 첫 글자를 대문자로 바꾸는 Title Case가 적합하며, 본문 문단은 Sentence case가 자연스럽습니다.",
          ],
          bullets: [
            "camelCase: JavaScript, TypeScript, Java 변수 및 함수명에 주로 사용합니다.",
            "snake_case: Python 함수, 환경 변수, DB 컬럼명에 널리 쓰입니다.",
            "kebab-case: SEO 친화적 URL 슬러그와 CSS 클래스명 작성에 표준으로 쓰입니다.",
          ],
        },
      ],
    },
  },
  duplicateRemover: {
    points: [
      "목록의 중복 줄을 클릭 한 번으로 즉시 삭제",
      "처음 등장한 항목과 원래 순서를 그대로 유지",
      "빈 줄과 앞뒤 불필요한 공백 자동 정리",
      "수천 줄 데이터도 브라우저에서 빠르게 처리",
    ],
    inputLabel: "목록 입력 (한 줄에 한 항목)",
    placeholder: "한 줄에 하나씩 붙여넣으세요…\n예:\n서울\n부산\n서울",
    hint: "앞뒤 공백과 연속 띄어쓰기를 정리한 뒤 비교합니다. 대소문자는 구분하므로 ‘apple’과 ‘Apple’은 모두 남습니다.",
    badge: (unique) => `고유 ${unique}줄`,
    ignoreCase: "대소문자 구분 안 함",
    sortLines: "가나다·ABC 정렬",
    outputLabel: "중복 제거된 목록",
    heroLabel: "제거된 중복 줄",
    tiles: {
      uniqueKept: "남은 고유 줄",
      linesIn: "입력된 줄 수",
      wordsOut: "결과 단어 수",
    },
    summary: {
      linesIn: "입력 줄 수",
      uniqueLines: "고유 줄 수",
      duplicatesRemoved: "제거된 중복 줄",
    },
    notes: {
      title: "중복 줄 제거 도구가 필요한 경우",
      paragraphs: [
        "엑셀이나 구글 시트에서 복사한 이메일 목록, SEO 키워드 리스트, 송장 번호, CSV 열 데이터를 다른 프로그램에 넣기 전 중복 항목과 빈 줄을 깔끔하게 걸러낼 때 유용합니다.",
      ],
      sections: [
        {
          heading: "순서를 유지하면서 중복만 지우는 방식",
          paragraphs: [
            "가나다·알파벳 순으로 강제 정렬하지 않고 첫 번째 항목의 원래 위치를 그대로 지키면서 이후 중복 행과 빈 줄만 제거합니다.",
          ],
        },
      ],
    },
  },
  sentence: {
    points: [
      "입력하면 바로 문장 수 표시",
      "문장마다 길이 확인",
      "25단어 이상 긴 문장 표시",
      "텍스트는 브라우저에서만 처리",
    ],
    inputLabel: "텍스트 붙여넣기",
    placeholder: "문단, 리포트, 기사를 여기에 붙여넣으세요…",
    hint: "문장은 마침표·물음표·느낌표로 끝납니다. ‘Dr.’ 같은 약어와 이니셜은 문장을 나누지 않습니다.",
    badge: (n) => `${numberFormat("ko").format(n)}문장`,
    heroLabel: "문장 수",
    tiles: {
      words: "단어 수",
      average: "문장당 평균 단어 수",
      longest: "가장 긴 문장",
      shortest: "가장 짧은 문장",
      characters: "글자 수",
      readingTime: "읽는 시간",
    },
    breakdownTitle: "문장 길이 분포",
    buckets: ["1~10단어", "11~20단어", "21~30단어", "31단어 이상"],
    longLabel: "25단어 이상(읽기 어려움)",
    summary: {
      sentences: "문장 수",
      words: "단어 수",
      average: "문장당 평균 단어 수",
      longest: "가장 긴 문장",
    },
    notes: {
      title: "적절한 문장 길이는",
      paragraphs: [
        "가독성을 재는 지표(Flesch, Gunning Fog, 공공기관의 쉬운 글쓰기 안내)가 가장 크게 보는 것은 문장당 평균 길이입니다. 15~20단어가 적당합니다. 25단어를 넘으면 독자는 마침표에 이르기 전에 주어와 서술어의 관계를 놓치기 시작합니다. 이 도구가 25단어 이상 문장을 따로 세는 이유입니다.",
        "평균이 길어지는 원인은 어휘보다 구조인 경우가 많습니다. ‘~고, ~고’로 이어 붙이거나 수식절을 겹치면 문장이 늘어납니다. 둘로 나누는 비용은 거의 없습니다. 짧은 문장만 이어지면 리듬이 단조로워지므로 길고 짧은 문장을 의도적으로 섞는 것이 좋습니다.",
        "판정은 문장 부호를 따르므로 마침표가 없는 제목이나 목록 항목도 한 문장으로 세고, ‘etc.’ 같은 약어나 소수점에서는 문장을 나누지 않습니다. 입력한 텍스트는 브라우저에서 처리되며 서버로 전송되지 않습니다.",
      ],
    },
  },
  password: {
    points: [
      "기기에서 암호학적으로 생성",
      "8~64자, 기호 포함 여부 선택",
      "엔트로피와 해독 시간 실시간 표시",
      "서버 전송·저장 없음",
    ],
    hint: "브라우저의 암호학적 난수 생성기로 만들어 같은 비밀번호가 두 번 나오지 않습니다.",
    lengthLabel: "비밀번호 길이",
    lengthBadge: (n) => `${numberFormat("ko").format(n)}자`,
    lengthHint: (pool) =>
      `한 글자가 늘어날 때마다 가능한 조합은 문자 풀 크기(현재 ${pool}종)만큼 곱해집니다.`,
    noLookAlikes: "비슷한 글자 제외",
    generate: "새 비밀번호 생성",
    outputLabel: "생성된 비밀번호",
    heroLabel: "강도",
    tiles: {
      entropy: "엔트로피",
      pool: "사용 가능한 문자",
      crack: "해독 예상 시간",
      length: "길이",
    },
    notes: {
      title: "강한 비밀번호란",
      paragraphs: [
        "강도는 예측 불가능성에서 나옵니다. 단어의 글자를 기호로 바꾸는 것으로는 부족합니다. 94종 문자에서 무작위로 뽑은 비밀번호는 글자당 약 6.6비트의 엔트로피를 가지므로 16자면 약 105비트입니다. 전용 장비로도 전수 조사가 불가능한 수준입니다. 기억하기 쉬운 문구에 두 글자만 바꾼 비밀번호는 보통 그 절반에도 못 미칩니다.",
        "가장 저렴한 강화는 길이입니다. 12자 비밀번호에 4자를 더하면 탐색 공간이 약 62만 배 커집니다. 일상 계정은 12자 이상, 이메일·은행·비밀번호 관리자 마스터는 16자 이상을 권합니다. 여기가 뚫리면 나머지도 모두 뚫리기 때문입니다.",
        "소리 내어 알려주거나 버튼식 키패드로 입력해야 한다면 ‘비슷한 글자 제외’를 켜세요. O/0, l/1/I 같은 쌍이 빠집니다. 기호는 문자 풀을 넓히지만 기호를 받지 않는 사이트도 있으니, 그럴 때는 기호를 끄고 길이로 보완하는 편이 안전합니다. 비밀번호는 브라우저에서 만들어져 전송되지 않지만, 재사용하지 말고 비밀번호 관리자에 저장하세요.",
      ],
    },
  },
  lorem: {
    points: [
      "문단·문장·단어 수로 지정",
      "익숙한 Lorem ipsum으로 시작",
      "한 번에 전체 복사",
      "서식 없는 일반 텍스트",
    ],
    amountLabel: "생성할 분량",
    units: UNITS_KO,
    badge: (n, unit) => `${numberFormat("ko").format(n)}${UNITS_KO[unit]}`,
    startChip: "‘Lorem ipsum…’으로 시작",
    hint: "문단은 3~5문장으로 구성되며, 나머지는 표준 Lorem ipsum 어휘로 채워집니다.",
    outputLabel: "생성된 텍스트",
    heroLabel: "생성된 단어 수",
    tiles: {
      characters: "글자 수",
      paragraphs: "문단 수",
      sentences: "문장 수",
      noSpaces: "공백 제외 글자 수",
    },
    notes: {
      title: "디자이너가 Lorem ipsum을 쓰는 이유",
      paragraphs: [
        "의미 없이 읽히는 글을 넣어 두면 검토자는 문구가 아니라 레이아웃(줄 길이, 행간, 대비)을 봅니다. 이것이 목적입니다. 실제 단어가 들어오는 순간 누군가 문장을 고치기 시작합니다.",
        "페이지나 기사 템플릿을 채울 때는 문단 단위가 편합니다. 카드, 인용, 후기 자리에는 문장 단위가, 글자 수가 정해진 디자인에는 정확한 단어 수가 맞습니다. 임시 텍스트가 ‘원고가 아직 없다’는 사실을 가리지 않도록 분량은 짧게 유지하세요. 자리마다 한 문단이면 충분합니다.",
      ],
    },
  },
};
