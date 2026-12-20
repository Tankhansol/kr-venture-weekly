/*
 * 제32호 (2026년 12월 3주차, 수록 2026.12.14~12.21) — Gemini·ChatGPT 1차 검증 + AI 뉴스 데일리, 2026.12.21 원문 대조 반영
 * 12.14 발표분 중 31호 발행 이후 나온 항목 포함(운영자 결정)
 * 딥엑스 시리즈D 목표액은 출처별 상이(딜사이트 2,500억~2,700억 원 / 운영자 제공 문단 3,000억 원) → 본문에 목표액 미기재, 다음 호 업데이트
 * 금액: 국내 krw(억 원), 해외 usdM(백만 달러)
 */
window.KVW_ISSUES = window.KVW_ISSUES || {};
window.KVW_ISSUES[32] = {
  no: 32,
  week: '2026년 12월 3주차',
  shortWeek: '12월 3주',
  coverage: '2026.12.14 ~ 12.21',
  title: ['딥엑스 590억 원 Series D,', 'Ramp $3B · Physical Intelligence'],
  summary: '핵심 요약: 오픈이노베이션 842억 원 · Anthropic 시총 $2T · 엔비디아 중국 출하 중단 · 딜 13건',
  points: [
    { tag: 'Policy', text: '중기부 오픈이노베이션 842억 원·755개사, 2027년 3대 메가프로젝트 집중' },
    { tag: 'Market', text: 'Anthropic 시총 $2T · 엔비디아 중국 출하 중단 · 다비오 상장 첫날 +205%' },
    { tag: 'Deal', text: '딥엑스 590억 원 · Ramp $3B · Physical Intelligence $1.5B · Perplexity $35B' }
  ],
  articles: [
    {
      type: 'policy', marker: 'POLICY · 오픈이노베이션',
      title: '중기부 오픈이노베이션 지원 842억 원·755개사',
      facts: [
        '중기부, 12.14~15 민관협력 오픈이노베이션 성과공유회 개최',
        '올해 지원 규모 842억 원·755개사(본예산 158억 원 + 추경 684억 원)',
        '2025년 130억 원·120개사에서 6배 이상 확대(중기부 발표)',
        '기술검증 마친 81개사에 시장검증 후속 지원, 기업당 최대 2억 원',
        '2027년 반도체·AI 데이터센터·피지컬 AI 3대 메가프로젝트 중심 지원'
      ],
      sources: [
        { name: '중소벤처기업부 (KDI 경제정보센터)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=291326', date: '2026.12.15' },
        { name: 'MTN', url: 'https://news.mtn.co.kr/article/2026121416501719280', date: '2026.12.14' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 회수 시장',
      title: 'Anthropic 시총 $2T 돌파, 12.21 나스닥100 편입',
      facts: [
        '12.18 종가 $155.07, 시가총액 $2.07T로 첫 $2T 돌파',
        '하루 +12.8% 상승, 6거래일 연속 상승 끝에 기록',
        '12.21 개장 전 나스닥100 편입, 지수 추종 자금 유입 예정',
        '30호 나스닥100 편입 예고 기사의 후속'
      ],
      sources: [
        { name: 'Stock Analysis', url: 'https://stockanalysis.com/news/anthropic-closes-above-2-trillion-market-cap/', date: '2026.12.18' },
        { name: 'PrimeXBT', url: 'https://primexbt.com/news/anthropic-closes-above-2-trillion-market-cap-for-the-first-time/', date: '2026.12.18' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 반도체',
      title: '엔비디아 중국 출하 중단, 의회 수출통제 3법은 지연',
      facts: [
        '12.15 Reuters, 수출규정 충족 AI 칩도 중국 출하 중단 보도',
        '대상은 L20·RTX Pro 5000·RTX Pro 6000D 등 4종',
        'RTX Pro 5500 12월 소량 출하 취소, 중단 사유·기간 미공개',
        '중국·홍콩 매출 $11.05B(10.25 마감 분기)',
        '수출통제 3법 담은 국방수권법, 하원 절차 표결 두 차례 부결(12.10·12.15)'
      ],
      sources: [
        { name: 'The Next Web', url: 'https://thenextweb.com/news/nvidia-stops-china-ai-chip-shipments', date: '2026.12.15' },
        { name: 'Deccan Chronicle (Reuters)', url: 'https://www.deccanchronicle.com/amp/artificial-intelligence/nvidia-halts-china-shipments-of-ai-chips-that-comply-with-us-export-rules-report-2014063', date: '2026.12.15' },
        { name: 'AI Weekly', url: 'https://aiweekly.co/alerts/house-blocks-ndaa-224-197-stalling-chip-export-bundle', date: '2026.12.10' },
        { name: 'Digg (POLITICO 인용)', url: 'https://digg.com/world-business/76dn00wm', date: '2026.12.17' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · IPO',
      title: '다비오 코스닥 상장, 공모가 하단 밑돌고 첫날 3배',
      facts: [
        '12.18 코스닥 상장, 대표주관사 대신증권',
        '공모가 1만 원, 희망밴드 하단 대비 18.7% 낮게 확정, 공모액 85억 원',
        '상장 첫날 오후 3시 3만550원(공모가 대비 +205.5%)',
        '시가총액 공모가 기준 840억 원에서 2,566억 원으로 증가'
      ],
      sources: [
        { name: '딜사이트', url: 'https://dealsite.co.kr/articles/174957', date: '2026.12.18' },
        { name: 'IB토마토', url: 'https://www.ibtomato.com/View.aspx?no=20403&type=1', date: '2026.12.09' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 해외 펀드',
      title: 'J.F. Lehman Fund VII, 약 $4B로 최종 결성',
      facts: [
        '12.17 발표, 최종 하드캡에서 마감',
        '목표액 $2.75B 초과 모집, 설립 약 35년 만의 최대 펀드',
        '투자 분야는 항공우주·방산·정부·해양·환경·인프라',
        '운용자산 $13B 초과(11.30 기준), 모집 주선사 UBS',
        '개별 LP 명단 미공개'
      ],
      sources: [
        { name: 'J.F. Lehman & Company (Newswire)', url: 'https://www.newswire.ca/news-releases/j-f-lehman-amp-company-raises-4-billion-for-oversubscribed-fund-vii-884382047.html', date: '2026.12.17' },
        { name: 'HedgeCo.Net', url: 'https://hedgeco.net/news/12/2026/j-f-lehman-company-closes-oversubscribed-fund-vii-at-4-billion-hard-cap-lifting-aum-past-13-billion.html', date: '2026.12.17' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 안전',
      title: 'AI 안전 스타트업 2곳, 같은 날 각 $200M 유치',
      facts: [
        '12.15 Irregular, Series B $200M, 기업가치 $1.5B, Greenoaks 리드',
        '같은 날 Goodfire, Series C $200M, NEA 리드, 기업가치 $2.1B(보도 기준)',
        'Irregular은 출시 전 모델 보안 검증, Goodfire는 모델 내부 해석 연구'
      ],
      sources: [
        { name: 'SiliconANGLE', url: 'https://siliconangle.com/2026/12/15/ai-safety-specialist-irregular-closes-200m-investment/', date: '2026.12.15' },
        { name: 'Unite.AI', url: 'https://www.unite.ai/goodfire-raises-200m-series-c-to-solve-ai-interpretability/', date: '2026.12.15' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 투자 동향',
      title: '12월 3주 국내 투자: 51곳, 1,664억 원',
      facts: [
        '스타트업레시피 집계(12.14~18) 51곳 투자 유치, 금액 공개 15곳 1,664억 원',
        '팁스 등 지원금 비중 35.3%, 시드 15.7%',
        '100억 원 이상 4건: 딥엑스 590억 원, 옵토전자 223억 원, 아크로멧 200억 원, 크리스틴컴퍼니 150억 원',
        '딥엑스, 시리즈D 5·6차 클로징으로 누적 2,070억 원, 수출입은행 7차 200억 원 집행 예정',
        '분야별 비중 컨슈머테크 25.5%, 제조 21.6%',
        '유니콘팩토리 집계 15곳, 신발·선박·지게차 등 현장기술 기업 투자 두드러짐',
        '소형 딜: 제이제이앤컴퍼니스 시리즈A 47억 원, 알리타메드 시드 14억 원'
      ],
      sources: [
        { name: '스타트업레시피 (주간 투자 동향)', url: 'https://startuprecipe.co.kr/archives/5845489', date: '2026.12.19' },
        { name: '딜사이트', url: 'https://dealsite.co.kr/articles/174594', date: '2026.12.14' },
        { name: '유니콘팩토리 (이주의 투자유치)', url: 'https://www.unicornfactory.co.kr/article/2026122013543438766', date: '2026.12.20' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 섹터 동향',
      title: 'CRETI 2026 프롭테크 투자 동향',
      facts: [
        '12.2까지 공개 투자 $9.43B, 401개사·416건',
        '2026년 연간 $10~12B 전망, 2025년은 $16.7B',
        '건설테크 6개사, 8건으로 약 $1.8B 유치'
      ],
      sources: [
        { name: 'Briefs', url: 'https://www.briefs.co/news/proptech-venture-funding-slid-in-2026-but-construction-tech/', date: '2026.12.18' }
      ]
    }
  ],
  deals: [
    { name: '딥엑스', region: '국내', sector: 'AI 반도체 팹리스', cat: 'AI 인프라·반도체', round: 'Series D', krw: 590, note: '5·6차 클로징, 시리즈D 누적 2,070억 원',
      investors: '아주IB투자·타임폴리오자산운용 등', date: '2026.12.14',
      source: { name: '딜사이트', url: 'https://dealsite.co.kr/articles/174594' } },
    { name: '옵토전자', region: '국내', sector: '웨이퍼 레벨 옵틱스', cat: 'AI 인프라·반도체', round: 'Series B 브릿지', krw: 223, note: '',
      investors: '삼성벤처투자 등', date: '2026.12.18',
      source: { name: '스타트업레시피', url: 'https://startuprecipe.co.kr/archives/5845489' } },
    { name: '아크로멧', region: '국내', sector: '전력변환용 연자성 코어', cat: '에너지·소재·양자', round: 'Series B', krw: 200, note: '누적 283억 원',
      investors: '에코프로파트너스·IBK자산운용·한일벤처·KDB캐피탈', date: '2026.12.14',
      source: { name: '와우테일', url: 'https://wowtale.net/2026/12/15/269661/' } },
    { name: '크리스틴컴퍼니', region: '국내', sector: '신발 제조 AI', cat: '로봇·피지컬 AI', round: 'Series B', krw: 150, note: '본사 부산',
      investors: '라쿠텐캐피탈(리드), 네이버·산업은행·TKG벤처스·아주IB투자 등', date: '2026.12.18',
      source: { name: 'DealStreetAsia', url: 'https://dealstreetasia.com/stories/rakuten-capital-kristin-company-504424' } },
    { name: 'Ramp', region: '해외', sector: '기업 지출관리·AI 재무', cat: '핀테크·프롭테크·소비자', round: '', usdM: 3000, note: '밸류 $78B',
      investors: 'Coatue(리드), Thrive Capital·Founders Fund·TPG(공동 리드)', date: '2026.12.16',
      source: { name: 'TechCrunch', url: 'https://techcrunch.com/2026/12/16/ramps-valuation-nearly-doubles-in-six-months-with-3b-raise/' } },
    { name: 'Physical Intelligence', region: '해외', sector: '범용 로봇 AI 모델', cat: '로봇·피지컬 AI', round: '', amountText: '$1.5B+', note: '밸류 $20.6B, 금액은 보도 기준',
      investors: 'Avenir·Lux Capital(공동 리드)', date: '2026.12.16',
      source: { name: 'The Next Web', url: 'https://thenextweb.com/news/physical-intelligence-1-5bn-20-6bn-valuation-pi1' } },
    { name: 'Perplexity', region: '해외', sector: 'AI 검색·에이전트', cat: 'AI 모델·소프트웨어', round: '', amountText: '비공개', note: '밸류 $35B',
      investors: 'NVIDIA 등', date: '2026.12.14',
      source: { name: 'The AI Insider', url: 'https://theaiinsider.tech/2026/12/15/perplexity-reaches-35b-valuation-with-nvidia-backing/' } },
    { name: 'Irregular', region: '해외', sector: 'AI 모델 보안 검증', cat: 'AI 모델·소프트웨어', round: 'Series B', usdM: 200, note: '밸류 $1.5B, 텔아비브',
      investors: 'Greenoaks(리드), Thrive Capital·Sequoia·Redpoint·Swish Ventures', date: '2026.12.15',
      source: { name: 'SiliconANGLE', url: 'https://siliconangle.com/2026/12/15/ai-safety-specialist-irregular-closes-200m-investment/' } },
    { name: 'Goodfire', region: '해외', sector: 'AI 모델 해석', cat: 'AI 모델·소프트웨어', round: 'Series C', usdM: 200, note: '밸류 $2.1B(보도 기준)',
      investors: 'NEA(리드), Juniper Ventures·Battery Ventures 등', date: '2026.12.15',
      source: { name: 'Unite.AI', url: 'https://www.unite.ai/goodfire-raises-200m-series-c-to-solve-ai-interpretability/' } },
    { name: 'Crux', region: '해외', sector: '에너지 프로젝트 금융', cat: '에너지·소재·양자', round: 'Series C', usdM: 100, note: '',
      investors: 'G2 Venture Partners·CalSTRS(공동 리드), a16z·Lowercarbon 등', date: '2026.12.17',
      source: { name: 'The Next Web', url: 'https://thenextweb.com/news/crux-series-c-100m-clean-energy-financing-ai' } },
    { name: 'AI Clearing', region: '해외', sector: '인프라 공정 모니터링 AI', cat: 'AI 모델·소프트웨어', round: 'Series B', usdM: 32, note: '본사 오스틴',
      investors: 'Future Energy Ventures(리드), Prudence·Vinci VC·ORLEN VC·Movens 등', date: '2026.12.15',
      source: { name: 'Tech.eu', url: 'https://tech.eu/2026/12/16/ai-clearing-lands-32m-series-b-after-near-sevenfold-us-revenue-growth/' } },
    { name: 'Aktoria Robotics', region: '해외', sector: '로봇 원격조작 데이터', cat: '로봇·피지컬 AI', round: 'Seed', usdM: 6, note: '',
      investors: 'Accel(리드), Y Combinator·Pioneer Fund·Duke Capital Partners', date: '2026.12.15',
      source: { name: 'Dealroom', url: 'https://dealroom.co/news/182030-aktoria-robotics-raises-6m-to-capture-robots-hardest-to-get-data/' } },
    { name: 'Minoic Intelligence', region: '해외', sector: '산업 플랜트 자율운영 AI', cat: '로봇·피지컬 AI', round: 'Pre-seed/Seed', usdM: 5.9, note: '',
      investors: 'A*·Sunflower·Valkyrie Ventures·Karman Ventures 등', date: '2026.12.17',
      source: { name: 'SiliconANGLE', url: 'https://siliconangle.com/2026/12/17/minoic-intelligence-launches-with-5-9m-to-bring-autonomous-operations-to-industrial-plants/' } }
  ],
  insight: [
    '피지컬 AI 파운데이션 모델 몸값 $20.6B, 같은 주 로봇 데이터·현장 자동화 초기 라운드 이어짐',
    'AI 모델 검증·해석 인프라로 대형 자금 유입(Irregular·Goodfire 각 $200M)',
    '다비오 공모가 하단 이탈에도 첫날 +205%, 연말 공모가와 상장 후 주가 괴리 확대'
  ]
};
