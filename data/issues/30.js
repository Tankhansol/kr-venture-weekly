/*
 * 제30호 (2026년 12월 1주차, 수록 2026.12.01~12.07) — Gemini·ChatGPT 리서치 + AI 뉴스 데일리 + 운영자 BTC 원고, 2026.12.07 원문 대조 반영
 * 11.30 발표분 중 29호 미수록 건(뮤즈엠·Kepler)은 운영자 결정으로 30호에 수록
 * 금액: 국내 krw(억 원), 해외 usdM(백만 달러)
 */
window.KVW_ISSUES = window.KVW_ISSUES || {};
window.KVW_ISSUES[30] = {
  no: 30,
  week: '2026년 12월 1주차',
  shortWeek: '12월 1주',
  coverage: '2026.12.01 ~ 12.07',
  title: ['뮤즈엠 433억 원 Series B,', 'Cognition $3B+ · Baseten $3B'],
  summary: '핵심 요약: 국민성장펀드 블라인드 7.2조 원 · Anthropic 나스닥100 · 비트코인 −23.7% · 국내 딜 4건 · 해외 딜 9건',
  points: [
    { tag: 'Policy', text: '국민성장펀드 정책성 블라인드펀드 17개 7조 1,762억 원 결성, 목표의 1.9배' },
    { tag: 'Market', text: 'Anthropic 12.21 나스닥100 편입 · 비트코인 한 주 −23.7%' },
    { tag: 'Deal', text: '뮤즈엠 433억 원 · 채널코퍼레이션 300억 원 · Cognition $3B+ · Baseten $3B' }
  ],
  articles: [
    {
      type: 'policy', marker: 'POLICY · 정책 금융',
      title: '국민성장펀드 블라인드펀드 7.2조 원 결성, 목표의 1.9배*',
      facts: [
        '12.2 금융위 발표, 정책성 블라인드펀드 17개 7조 1,762억 원 결성(목표 3조 8,000억 원)',
        '일반펀드 9개 3조 9,833억 원, 특정 기능펀드 8개 3조 1,929억 원',
        '17개 펀드 모두 결성액의 60% 이상을 중소·중견기업에 의무 투자',
        '10월 결성 펀드는 투자 개시, 대부분 12월부터 본격 집행',
        '누적 승인 32.4조 원(11월 말), 내년 목표 40조 원·우주항공·양자 추가',
        '* 직접 계산한 값: 7조 1,762억 원 ÷ 3조 8,000억 원 = 1.9배'
      ],
      sources: [
        { name: '금융위원회 (KDI 경제정보센터)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=290607&topic=L', date: '2026.12.02' },
        { name: '더나은미래', url: 'https://futurechosun.com/?p=168476', date: '2026.12.02' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 회수 시장',
      title: 'Anthropic, 12.21 나스닥100 편입',
      facts: [
        '12.3 나스닥 발표, 12.21 개장 전 편입',
        '신규 상장사 조기 편입 규정 적용, 12월 정기 재구성과 같은 날 반영',
        '나머지 편입·제외 종목은 12.11 장 마감 후 발표',
        '27호 공모가, 28호 상장 기사의 후속'
      ],
      sources: [
        { name: 'Nasdaq (GlobeNewswire)', url: 'https://finviz.com/news/430081/anthropic-pbc-to-join-the-nasdaq-100-index-inclusion-to-coincide-with-annual-december-reconstitution', date: '2026.12.03' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 글로벌 CVC',
      title: '엔비디아, 분기보고서 제출 지연·내부통제 취약점 공시',
      facts: [
        '12.3 젠슨 황, 상원 은행위원회 출석',
        '12.4 분기보고서(10-Q) 기한 내 제출 불가 공시, 재무보고 내부통제에 중대한 취약점 확인',
        '젠슨 황 관련 이사회 독립 조사와 연관, 12.9까지 제출 예정',
        '27~29호 젠슨 황 사임·복귀 기사의 후속'
      ],
      sources: [
        { name: 'Dealroom', url: 'https://dealroom.co/news/179071-nvidia-delays-its-quarterly-filing-and-flags-material-weaknesses-in-inte/', date: '2026.12.04' },
        { name: 'The National', url: 'https://www.thenationalnews.com/future/technology/2026/12/04/nvidia-misses-10q-deadline-sec/', date: '2026.12.04' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 밸류',
      title: 'Character.AI는 $32M에 매각, OpenAI는 매출 정체',
      facts: [
        'Character.AI 소비자 사업, 법원 경매에서 $32M 이상에 낙찰(12.2)',
        '한때 기업가치 $1B 이상, 10.12 파산보호 신청, 12.31 전후 매각 종결 예정',
        'OpenAI 11월 말 연환산 매출 약 $50B, 두 달째 제자리(WSJ 12.3 보도)',
        '내부 목표 대비 약 20% 미달, 추진 중인 조달 목표 $30B → 최대 $20B로 축소 보도'
      ],
      sources: [
        { name: 'Dealroom', url: 'https://dealroom.co/news/178959-smirks-and-pangs-wins-character-ai-platform-for-32m-in-bankruptcy-auctio/', date: '2026.12.02' },
        { name: 'Blockspace (WSJ 인용)', url: 'https://blockspace.media/insight/openai-revenue-misses-q4-target/', date: '2026.12.04' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 펀드 결성',
      title: 'T. Rowe Price, 첫 후기 투자 전용 펀드 약 $880M 결성',
      facts: [
        '12.3 최종 결성 발표, 목표 초과 마감',
        '주요 보유 기업: Anthropic·Databricks·Revolut·K2 Space',
        '상장·매각까지 2~4년 남은 후기 비상장 기업에 집중 투자'
      ],
      sources: [
        { name: 'T. Rowe Price 보도자료', url: 'https://www.troweprice.com/en/us/press/2026/press-release--t--rowe-price-closes-late-stage-venture-and-growt', date: '2026.12.03' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 비트코인',
      title: '비트코인 한 주 −23.7%*, 5만 달러 붕괴',
      facts: [
        '한 주 동안 $59,939 → $45,753(−23.7%*), 12.4 2024년 2월 이후 처음 $49,000 아래로',
        '계기: 앤트로픽 격자 암호 이론 논문(11.30), NSA 양자내성암호 즉시 전환 권고(12.2)',
        '미 정부 공동성명은 현재 쓰는 암호에 즉각적·광범위한 위협은 아니라고 설명',
        'MSCI의 Strategy 지수 제외는 11.30 장 마감 후 실행, 다음 날 Strategy 주가 +7.3%',
        '11월 미국 현물 비트코인 ETF 순유출 $6.2B, 출시 이후 월간 최대',
        'Glassnode 기준 1년 이상 움직이지 않은 물량 68.5%(7월 62%)',
        '12.8~9 FOMC 0.25%p 인상 확률 92.9%(12.3 CME FedWatch)',
        '* 운영자 계산(Coinbase 일봉): 45,753 ÷ 59,939 − 1 = −23.7%'
      ],
      sources: [
        { name: 'Fortune', url: 'https://fortune.com/2026/12/02/days-after-anthropics-cryptography-breakthrough-the-nsa-urges-national-security-systems-to-speed-up-quantum-safe-upgrades/', date: '2026.12.02' },
        { name: 'The Block', url: 'https://theblock.co/news/markets/2026-12-04-bitcoin-falls-under-49000-first-time-february-2024-liquidations-near-1-billion-450679', date: '2026.12.04' },
        { name: 'The Block', url: 'https://theblock.co/news/markets/2026-12-01-spot-bitcoin-etfs-report-worst-month-on-record-november-447656', date: '2026.12.01' },
        { name: 'GNcrypto', url: 'https://www.gncrypto.news/news/strategy-shares-rise-7-percent-after-msci-index-exit/', date: '2026.12.02' },
        { name: 'KuCoin (Glassnode 인용)', url: 'https://www.kucoin.com/blog/bitcoin-dormant-supply-bear-market-bottom', date: '2026.11' },
        { name: 'CME FedWatch (Capital Markets Elite Group)', url: 'https://www.cmelitegroup.com/?p=35553', date: '2026.12.03' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 국내 AI 생태계',
      title: 'SK, K-AI 얼라이언스 회원사 100곳·기업가치 100조 원 목표',
      facts: [
        '11.27 서울 밋업, 현재 회원사 54곳(2023.02 7곳으로 출범)',
        '회원사 100곳·기업가치 100조 원 규모로 키우는 목표 제시',
        'VC 아시아투지캐피탈·사제파트너스와 AI 스타트업 해외 진출 MOU',
        '회원사의 해외 시장 진입·투자 유치·고객사 연결 지원'
      ],
      sources: [
        { name: 'MTN', url: 'https://news.mtn.co.kr/article/2026112914103120242', date: '2026.11.29' },
        { name: '연합뉴스 (한민족센터 전재)', url: 'https://www.koreancenter.or.kr/news/articleView.html?idxno=1446450', date: '2026.11.29' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 투자 동향',
      title: '12월 1주 국내 스타트업 투자: 11곳 발표, 뮤즈엠 433억 원 최대',
      facts: [
        '11.30~12.4 투자 유치 발표 11곳 (유니콘팩토리 집계)',
        '100억 원 이상: 뮤즈엠 433억 원, 채널코퍼레이션 300억 원, 로커스 100억 원',
        '소형 딜: 다다닥헬스케어 37억 원, 스완로보틱스 25억 원, 홈앤코 20억 원',
        '스완로보틱스는 신성델타테크 20억 원 전략 투자, 홈앤코는 다성벤처스 리드',
        '플랜엑스·아르토에이아이 등 4곳은 금액 비공개'
      ],
      sources: [
        { name: '유니콘팩토리 (이주의 투자유치)', url: 'https://unicornfactory.co.kr/article/2026120613342967354', date: '2026.12.06' }
      ]
    }
  ],
  deals: [
    { name: '뮤즈엠', region: '국내', sector: 'K팝 IP 사업', cat: '핀테크·프롭테크·소비자', round: 'Series B', krw: 433, note: '누적 653억 원, 11.30 발표',
      investors: '카카오인베스트먼트·DS자산운용', date: '2026.11.30',
      source: { name: '유니콘팩토리', url: 'https://unicornfactory.co.kr/article/2026120613342967354' } },
    { name: '노타', region: '국내', sector: 'AI 추론 최적화 (코스닥 상장사)', cat: 'AI 인프라·반도체', round: '사모 CB', krw: 334, note: '',
      investors: 'SBVA·인터레이스자산운용(재투자), SK네트웍스(신규)', date: '2026.12.01',
      source: { name: '이코노미스트', url: 'https://economist.co.kr/article/view/ecn202612010062' } },
    { name: '채널코퍼레이션', region: '국내', sector: '상담 AI 에이전트', cat: 'AI 모델·소프트웨어', round: 'Pre-IPO', krw: 300, note: '누적 810억 원',
      investors: '에이티넘인베스트먼트(리드)·키움인베스트먼트·크래프톤', date: '2026.12.03',
      source: { name: '대한일보', url: 'https://www.dhilbo.co.kr/news/articleView.html?idxno=2594' } },
    { name: '로커스', region: '국내', sector: 'AI 기반 3D 애니메이션', cat: '핀테크·프롭테크·소비자', round: 'Pre-IPO', krw: 100, note: '',
      investors: 'DS자산운용·IBK투자증권·SBI인베스트먼트·지앤텍벤처투자 등 9곳', date: '2026.12.03',
      source: { name: '바이라인네트워크', url: 'https://byline.network/?p=9004111222630288' } },
    { name: 'Cognition', region: '해외', sector: 'AI 코딩 에이전트', cat: 'AI 모델·소프트웨어', round: '', usdM: 3000, note: '$3B+, 밸류 $78B',
      investors: 'Founders Fund·General Catalyst·Lightspeed·Khosla·Avenir', date: '2026.12.03',
      source: { name: 'Axios', url: 'https://www.axios.com/2026/12/04/cognition-ai-coding-valuation' } },
    { name: 'Baseten', region: '해외', sector: 'AI 추론 인프라', cat: 'AI 인프라·반도체', round: 'Series G', usdM: 3000, note: '밸류 $30B, 10·11호 후속',
      investors: 'Sands Capital·Altimeter(공동 리드), NVIDIA·CapitalG 등', date: '2026.12.03',
      source: { name: 'Baseten 발표', url: 'https://www.baseten.co/blog/announcing-our-series-g/' } },
    { name: 'Discovery Loop', region: '해외', sector: 'AI 연구 자동화', cat: 'AI 모델·소프트웨어', round: 'Seed', usdM: 1200, note: '',
      investors: 'Radical·Khosla(공동 리드), Lightspeed·Kleiner Perkins·Alphabet 등', date: '2026.12.02',
      source: { name: 'TechCrunch', url: 'https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/' } },
    { name: 'Kepler Communications', region: '해외', sector: '위성 광통신 데이터 중계', cat: '방산·우주', round: 'Series D', usdM: 430, note: '11.30 발표',
      investors: 'Georgian(리드), Canada Infrastructure Bank·EDC·BDC·Costanoa 등', date: '2026.11.30',
      source: { name: 'Payload', url: 'https://payloadspace.com/kepler-raises-430m-series-d-as-sovereign-demand-grows/' } },
    { name: 'Aikido Security', region: '해외', sector: '개발자용 보안 플랫폼', cat: 'AI 모델·소프트웨어', round: 'Series C', usdM: 370, note: '밸류 $4B',
      investors: 'PSG Equity(리드)', date: '2026.12.03',
      source: { name: 'SecurityWeek', url: 'https://securityweek.com/aikido-securitys-valuation-climbs-to-4b-with-370m-funding-round' } },
    { name: 'TerraFirma', region: '해외', sector: '원격 로봇 토공 시공', cat: '로봇·피지컬 AI', round: 'Series B', usdM: 290, note: '밸류 $2.9B',
      investors: 'Felicis(리드), Kleiner Perkins·Bain Capital Ventures 등', date: '2026.12.01',
      source: { name: 'Unite.AI', url: 'https://www.unite.ai/?p=543944' } },
    { name: 'Eon', region: '해외', sector: '데이터 백업·AI 데이터 인프라', cat: 'AI 모델·소프트웨어', round: '', usdM: 250, note: '밸류 $7B',
      investors: 'Georgian(리드), Swish Ventures·Sequoia·Lightspeed 등', date: '2026.12.01',
      source: { name: 'Ynetnews', url: 'https://www.ynetnews.com/business/article/rk4zsuayqx' } },
    { name: 'Augment', region: '해외', sector: '공급망 AI 에이전트', cat: 'AI 모델·소프트웨어', round: 'Series B', usdM: 100, note: '누적 $210M',
      investors: 'Generation Investment Management(리드), Redpoint·8VC·Shopify Ventures 등', date: '2026.12.01',
      source: { name: 'DC Velocity', url: 'https://www.dcvelocity.com/editorial/featured/augment-raises-100m-in-series-b-funding' } },
    { name: 'Pangram', region: '해외', sector: 'AI 생성물 탐지', cat: 'AI 모델·소프트웨어', round: 'Series A', usdM: 50, note: '밸류 $250M',
      investors: 'a16z(리드), Menlo·Haystack·ScOp 등', date: '2026.12.03',
      source: { name: 'Pangram 발표', url: 'https://www.pangram.com/blog/series-a' } }
  ],
  insight: [
    '정책성 블라인드펀드 7.2조 원이 12월부터 집행, 중소·중견기업 60% 의무 투자로 국내 후기 라운드 수요 확대',
    'AI 인프라·코딩 기업은 수개월 만에 밸류 재평가, Character.AI 매각·OpenAI 매출 정체와 대비',
    '국내 대형 라운드는 상장 준비 기업(뮤즈엠·채널코퍼레이션·로커스)에 집중'
  ]
};
