/*
 * 제33호 (2026년 12월 4주차, 수록 2026.12.21~12.28) — Gemini 1차 검증 + AI 뉴스 데일리, 2026.12.28 원문 대조 반영
 * 32호 기간 발표분 중 미수록 항목(Databricks·Colovore·Catharos) 누락분으로 포함(운영자 규칙)
 * 피클: 미국 본사, 국내 분류(운영자 예외). 금액 성격 보도별 상이(시리즈A 단독 / 시드 이후 누적) → 비고에 병기
 * 국내 주간 집계: 유니콘팩토리 12월 4주 그래픽(운영자 제공) 기준, 에니아이 금액 출처별 상이(약 203억 원 / 200억 원)
 * 금액: 국내 krw(억 원), 해외 usdM(백만 달러)
 */
window.KVW_ISSUES = window.KVW_ISSUES || {};
window.KVW_ISSUES[33] = {
  no: 33,
  week: '2026년 12월 4주차',
  shortWeek: '12월 4주',
  coverage: '2026.12.21 ~ 12.28',
  title: ['피클 7,300만 달러 · 달파 470억 원,', 'Databricks $4B · Mujin $168M'],
  summary: '핵심 요약: 창업지원 4조6,943억 원 · 미 수출통제법 발효 · Databricks $4B · 딜 12건',
  points: [
    { tag: 'Policy', text: '2027년 창업지원 4조6,943억 원, 2016년 통합공고 이후 최대' },
    { tag: 'Market', text: '미 수출통제법 서명 없이 발효 · 인텔 중국 칩 약정 · SB Energy IPO 보류' },
    { tag: 'Deal', text: '피클 7,300만 달러 · 달파 470억 원 · Databricks $4B · Mujin $168M' }
  ],
  articles: [
    {
      type: 'policy', marker: 'POLICY · 창업지원',
      title: '2027년 창업지원 예산 4조6,943억 원, 역대 최대',
      facts: [
        '중기부, 12.24 2027년 중앙부처·지방정부 창업지원사업 통합공고 실시',
        '16개 중앙부처·96개 지방정부 등 112개 기관, 521개 사업 추진',
        '전년 발표액 대비 1조2,298억 원(+35.5%) 증가, 2016년 통합공고 이후 최대',
        '신규 모집 예산(통합공고분) 3조7,544억 원',
        '중기부·산업부 R&D 통합공고 약 8조5천억 원, 중기부 R&D 2조5,644억 원(+16.8%)'
      ],
      sources: [
        { name: '중소벤처기업부 (KDI 경제정보센터)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=291991', date: '2026.12.24' },
        { name: '와우테일', url: 'https://wowtale.net/2026/12/23/270124/', date: '2026.12.23' },
        { name: '연합뉴스 (한민족센터 게재)', url: 'https://www.koreancenter.or.kr/news/articleView.html?idxno=1457710', date: '2026.12.22' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 반도체',
      title: '미 수출통제법, 대통령 서명 없이 1.1 발효',
      facts: [
        '상원 12.20 만장일치, 하원 12.21 331-0으로 Export Controls Modernization Act 통과',
        'AI Overwatch Act·Chip Security Act·MATCH Act 등 6개 법안 통합, 위반 벌칙 강화',
        '트럼프, 12.22 "We\'ll see" 이후 12.24 NBC 인터뷰에서 서명 예고',
        '12.27 "불필요하고 미중 관계에 심각한 피해"라며 서명 거부, 발효는 허용',
        'AP 보도 기준 1월 1일 법률 발효'
      ],
      sources: [
        { name: 'Reuters (U.S. News 게재)', url: 'https://www.usnews.com/news/politics/articles/2026-12-27/trump-says-he-will-let-export-control-bill-become-law-without-his-signature', date: '2026.12.27' },
        { name: 'AP (Washington Times 게재)', url: 'https://www.washingtontimes.com/news/2026/dec/27/donald-trump-says-wont-sign-chips-export-control-bill-become-law/', date: '2026.12.27' },
        { name: 'Legis1', url: 'https://legis1.com/news/chip-export-bill-trump-weighs-after-congress', date: '2026.12.22' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 반도체',
      title: '인텔, 중국 빅테크와 AI 칩 200만 개 이상 구매 약정',
      facts: [
        'Reuters 12.22 단독, 바이트댄스·알리바바·텐센트 등 Crescent Island 구매 약정',
        '인텔 제시가 개당 8,000~11,000달러, 소식통 1인 "200억 달러 이상 가능"',
        '확정 주문 여부는 소식통 간 진술 엇갈림',
        '엔비디아 RTX Pro 5500 등 중국향 출하 중단 직후, 양산 목표 2027년 2분기'
      ],
      sources: [
        { name: 'SCMP (Reuters)', url: 'https://scmp.com/tech/tech-war/article/3378992/bytedance-alibaba-tencent-pledge-buy-2-million-intel-ai-chips-nvidia-falters', date: '2026.12.22' },
        { name: 'Deccan Herald (Reuters)', url: 'https://www.deccanherald.com/technology/artificial-intelligence/intel-wins-major-china-ai-chip-commitments-as-nvidia-falters-4264219', date: '2026.12.22' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 인프라',
      title: '소프트뱅크, SB Energy 나스닥 IPO 보류',
      facts: [
        'Bloomberg 12.25 보도, 관계자 인용',
        'SB Energy, 오하이오 Piketon PORTS-Pike AI 데이터센터 캠퍼스 개발 주체',
        '목표 조달 50억~70억 달러, 기업가치 500억 달러(Bloomberg)·600억 달러(The Information)',
        '소프트뱅크 논평 거부, SB Energy는 시장 여건 개선 시 상장 추진 입장'
      ],
      sources: [
        { name: 'Bloomberg (Energy Connects 게재)', url: 'https://www.energyconnects.com/news/utilities/2026/december/masayoshi-sons-500-billion-data-center-bet-tested-by-unit-ipo-pause/', date: '2026.12.25' },
        { name: 'IPOX', url: 'https://www.ipox.com/news/ipo-news-softbank-puts-sb-energy-ipo-on-hold', date: '2026.12.25' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · M&A',
      title: 'Palo Alto Networks, Terra Security 인수',
      facts: [
        '12.23 이스라엘 Terra Security 인수 계획 발표',
        'AI 에이전트 군집 기반 침투 테스트·레드팀 플랫폼',
        '회사는 금액 비공개, 보도 기준 5억5,000만 달러',
        'Cortex 플랫폼 통합 예정, 회계연도 2027년 3분기 종결 예정',
        '11월 Applied Compute(45억 달러) 인수에 이은 AI 보안 인수'
      ],
      sources: [
        { name: 'CyberScoop', url: 'https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/', date: '2026.12.23' },
        { name: 'CSO Online', url: 'https://csoonline.com/article/4265164/palo-alto-networks-to-buy-terra-security-to-add-ai-driven-attack-testing-to-cortex.html', date: '2026.12.23' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 펀드 결성',
      title: 'KT인베스트먼트, 800억 원 규모 펀드 결성',
      facts: [
        '12.23 케이티과학기술혁신투자조합 800억 원 결성, 회사 역대 최대',
        '앵커 LP 과학기술혁신펀드(신한자산운용)',
        'KT 300억 원·KT클라우드 100억 원·KT인베스트먼트 110억 원 출자',
        '운용자산 4,200억 원 상회, 포트폴리오 7개사 2027년 IPO 추진'
      ],
      sources: [
        { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261223092353', date: '2026.12.23' },
        { name: '전자신문', url: 'https://www.etnews.com/20261223000081', date: '2026.12.23' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 메가라운드',
      title: 'S&P Global, 2026년 AI 메가라운드 사상 최대',
      facts: [
        '11.30 기준 VC 메가라운드 82건, 4,102.4억 달러',
        '100억 달러 이상 딜 6건이 금액의 약 59% 차지',
        'AI 기업 중심 대형 라운드 쏠림 확인'
      ],
      sources: [
        { name: 'S&P Global Market Intelligence', url: 'https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/ai-drives-record-410b-in-2026-venture-capital-mega-rounds', date: '2026.12.22' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 투자 동향',
      title: '12월 4주 국내 투자: 유니콘팩토리 집계 15곳',
      facts: [
        '100억 원 이상: 피클코리아 980억 원, 달파 470억 원, 메디인테크 438억 원, 에니아이 200억 원',
        '이 밖에 더휴식 134억 원(SI), 노아스팜 시드 130억 원',
        '시리즈B: 크라이오에이치앤아이 80억 원, 파지티브호텔 70억 원',
        '에이치투메디, UCK파트너스에 350억 원 규모 매각(M&A)',
        '소형 딜: 바이오드 34억 원, 신선고 17억 원, 모두사이언스 7억 원, 디엑스랩 5억 원'
      ],
      sources: [
        { name: '유니콘팩토리 (이주의 투자유치)', url: 'https://www.unicornfactory.co.kr/hashtag/이주의투자유치', date: '2026.12.27' }
      ]
    }
  ],
  deals: [
    { name: '피클', region: '국내', sector: '개인용 AI 에이전트', cat: 'AI 모델·소프트웨어', round: 'Series A', amountText: '7,300만 달러', note: 'MAU 100만 · 금액 성격 보도별 상이(시리즈A/누적)',
      investors: '알토스벤처스·DSC인베스트먼트·베이스벤처스·Krew Capital·HongShan·쓰리바디파트너스', date: '2026.12.22',
      source: { name: '바이라인네트워크', url: 'https://byline.network/2026/12/22_pickle/' } },
    { name: '달파', region: '국내', sector: '소셜 월드모델', cat: 'AI 모델·소프트웨어', round: 'Series A', krw: 470, note: '누적 603억 원',
      investors: '케이투인베스트먼트·레전드캐피탈·크래프톤·미래에셋벤처투자·DSC 등', date: '2026.12.21',
      source: { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261221082811' } },
    { name: '에니아이', region: '국내', sector: '조리 로봇', cat: '로봇·피지컬 AI', round: 'Series A', amountText: '약 203억 원', note: '약 $15M, 유니콘팩토리 집계 200억 원',
      investors: 'DI동일(리드)', date: '2026.12.21',
      source: { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261221153651' } },
    { name: '메디인테크', region: '국내', sector: '전동식 AI 로봇 내시경', cat: '바이오·헬스케어', round: 'Series C', krw: 100, note: '산업은행 납입, 시리즈C 438억 원 완료',
      investors: '산업은행 (시리즈C 리드: 에이티넘·KB인베스트먼트)', date: '2026.12.21',
      source: { name: '전자신문', url: 'https://www.etnews.com/20261221000254' } },
    { name: '씨메스로보틱스', region: '국내', sector: '로봇 비전·자동화', cat: '로봇·피지컬 AI', round: 'CB·CPS', krw: 100, note: '코스닥 상장사, 12.1 200억 원 포함 300억 원',
      investors: '에이티넘인베스트먼트', date: '2026.12.23',
      source: { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261223183220' } },
    { name: '글로랑', region: '국내', sector: 'AI 부모 비서·에듀테크', cat: '핀테크·프롭테크·소비자', round: '', krw: 90, note: '누적 345억 원',
      investors: '', date: '2026.12.23',
      source: { name: '전자신문', url: 'https://www.etnews.com/20261223000359' } },
    { name: 'Databricks', region: '해외', sector: '데이터·AI 플랫폼', cat: 'AI 모델·소프트웨어', round: '', usdM: 4000, note: '밸류 $236B, 32호 누락분',
      investors: 'TPG(리드), Clearlake·J.P. Morgan AM·T. Rowe Price(공동 리드)', date: '2026.12.16',
      source: { name: 'SiliconANGLE', url: 'https://siliconangle.com/2026/12/16/databricks-raises-4b-following-latest-revenue-growth-milestone/' } },
    { name: 'Colovore', region: '해외', sector: '액체냉각 AI 데이터센터', cat: 'AI 인프라·반도체', round: '우선주', usdM: 600, note: '최대 금액 약정, 32호 누락분',
      investors: 'Morgan Stanley Infrastructure Partners', date: '2026.12.17',
      source: { name: 'Broadband Breakfast', url: 'https://broadbandbreakfast.com/colovore-wins-up-to-600-million-commitment-for-u-s-data-centers/' } },
    { name: 'Catharos', region: '해외', sector: '탄소 직접포집·장주기 ESS', cat: '에너지·소재·양자', round: 'Seed+Series A', usdM: 68, note: 'Flux XII 인수, 32호 누락분',
      investors: 'General Catalyst·Bezos Expeditions·ARCH·Rockefeller Foundation 등', date: '2026.12.18',
      source: { name: 'ESG Today', url: 'https://www.esgtoday.com/catharos-raises-68-million-to-deploy-low-cost-electrochemical-carbon-removal-solution/' } },
    { name: 'Mujin', region: '해외', sector: '산업 로봇 OS', cat: '로봇·피지컬 AI', round: 'Series D 확장', usdM: 168, note: '지분 $70M + 부채 $98M, 도쿄',
      investors: 'DENSO·Hulic·Mizuho Capital·Tokyo Century 등', date: '2026.12.22',
      source: { name: 'The Next Web', url: 'https://thenextweb.com/news/mujin-168m-series-d-extension-mujinos-physical-ai' } },
    { name: 'Plaud', region: '해외', sector: 'AI 녹음 기기', cat: 'AI 모델·소프트웨어', round: 'Series A', usdM: 73, note: '밸류 $1B 초과(CEO 발언)',
      investors: 'Vertex Ventures·Carbide Ventures', date: '2026.12.21',
      source: { name: 'Dealroom', url: 'https://dealroom.co/news/183768-plaud-raises-73m-series-a-to-scale-its-ai-note-taking-hardware/' } },
    { name: 'BionIT Labs', region: '해외', sector: '바이오닉 핸드', cat: '로봇·피지컬 AI', round: 'Series A(SAFE)', amountText: '€6.7M', note: '본사 이탈리아 Soleto',
      investors: 'CDP Venture Capital·Eureka! Venture SGR 등', date: '2026.12.23',
      source: { name: 'Dealroom', url: 'https://dealroom.co/news/184235-bionit-labs-raises-6-7m-to-bring-bionic-hands-to-robots/' } }
  ],
  insight: [
    '수출통제법 발효로 중국향 AI 칩 공급 재편 가속, 인텔 약정 실현은 상무부 시행안에 좌우',
    'AI 인프라 자금조달 양극화: Databricks·Colovore 대형 조달, SB Energy IPO 보류',
    '창업 예산 역대 최대, 민간 투자는 AI 에이전트(피클·달파·글로랑)에 집중'
  ]
};
