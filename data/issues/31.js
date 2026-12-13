/*
 * 제31호 (2026년 12월 2주차, 수록 2026.12.08~12.14) — ChatGPT 1차 검증 + AI 뉴스 데일리, 2026.12.14 원문 대조 반영
 * 어사이드(12.3 발표)는 30호 누락분으로 운영자 결정에 따라 31호에 수록, 본사 샌프란시스코이나 운영자 예외로 국내 분류
 * Raphe mPhibr는 매체별 금액·기업가치가 달라 두 보도를 함께 표기(운영자 결정)
 * 금액: 국내 krw(억 원), 해외 usdM(백만 달러)
 */
window.KVW_ISSUES = window.KVW_ISSUES || {};
window.KVW_ISSUES[31] = {
  no: 31,
  week: '2026년 12월 2주차',
  shortWeek: '12월 2주',
  coverage: '2026.12.08 ~ 12.14',
  title: ['에스비티엘첨단소재 200억 원,', 'Exa $500M · Giga Energy $465M'],
  summary: '핵심 요약: 모태펀드 성과확산 방안 · Broadcom AI 반도체 +245% · Nscale 공사 중단 · 국내 딜 5건 · 해외 딜 11건',
  points: [
    { tag: 'Policy', text: '모태펀드 투자기업 5년 생존율 89.5%, 지역 2조 원·창업초기 3조 원 조성' },
    { tag: 'Market', text: 'Broadcom AI 반도체 +245% · Nscale 공사 중단 · GPT-6.3 Astra 공개' },
    { tag: 'Deal', text: '에스비티엘첨단소재 200억 원 · Exa $500M · Giga Energy $465M · Rogo $400M' }
  ],
  articles: [
    {
      type: 'policy', marker: 'POLICY · 정책 금융',
      title: '모태펀드 투자기업 5년 생존율 89.5%',
      facts: [
        '중기부, 12.8 국무회의에 모태펀드 성과확산 방안 보고',
        '모태펀드 투자기업 5년 생존율 89.5%, 일반 기업은 36.4%',
        '국내 유니콘 88%가 자펀드 투자 유치, 63%는 초기 단계에서 유치',
        '자펀드 누적 결성 51.1조 원·투자 37.2조 원, 청산 펀드 연 수익률 8.6%',
        '2030년까지 지역펀드 2조 원·창업초기펀드 3조 원 조성',
        '회수 전용펀드 2조 원 별도 신설'
      ],
      sources: [
        { name: '중소벤처기업부 (KDI 경제정보센터)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=290956&topic=L', date: '2026.12.08' },
        { name: '노컷뉴스', url: 'https://www.nocutnews.co.kr/news/6618590', date: '2026.12.08' },
        { name: '대한일보', url: 'https://www.dhilbo.co.kr/news/articleView.html?idxno=2656', date: '2026.12.08' }
      ]
    },
    {
      type: 'policy', marker: 'POLICY · 정책 금융',
      title: '국민안전산업펀드 1호, 105억 원 결성',
      facts: [
        '행안부, 12.8 국민안전산업펀드 1호 결성 발표',
        '정부 50억 원·민간 55억 원 매칭, 운용사는 현대차증권',
        '결성액 60% 이상을 첨단 재난안전 기업에 투자',
        '2027년 2호 펀드 100억 원 추가 결성 계획'
      ],
      sources: [
        { name: '행정안전부 (KDI 경제정보센터)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=290945&topic=L', date: '2026.12.08' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 반도체',
      title: 'Broadcom AI 반도체 매출 $22.3B, 전년 대비 +245%',
      facts: [
        '12.9 회계연도 4분기(11.1 마감) 실적 발표',
        '매출 $35.4B(전년 대비 +97%), 이 중 AI 반도체 $22.3B(+245%)',
        '다음 분기 전망: 매출 약 $38.7B, AI 반도체 $26.0B',
        '2027 회계연도 AI 매출 전망 $115B에서 $125B로 상향',
        '분기 배당 주당 $0.72로 11% 인상'
      ],
      sources: [
        { name: 'Broadcom (SEC 8-K)', url: 'https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm', date: '2026.12.09' },
        { name: 'Implicator', url: 'https://implicator.ai/broadcom-reports-q4-revenue-up-97-yoy-35-4b-vs-34-9b-est-ai', date: '2026.12.09' },
        { name: 'Stock Analysis', url: 'https://stockanalysis.com/news/avgo-q4-fy2026-earnings-beat/', date: '2026.12.09' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 글로벌 CVC',
      title: '엔비디아, 황 복귀 랠리 3주 만에 반납',
      facts: [
        '12.10 종가 $125.57(−5.5%), 황 복귀 직전 종가와 4센트 차이',
        '복귀 직후 하루 31% 급등, 시가총액 약 $1조 늘었던 랠리 소멸',
        '12.8 미 검찰, 중국 Megaspeed로 GPU 우회 판매 혐의 기소',
        '27~30호 젠슨 황 사임·복귀·분기보고서 지연 기사의 후속'
      ],
      sources: [
        { name: '24/7 Wall St.', url: 'https://247wallst.com/investing/2026/12/11/nvidia-stock-is-now-back-where-it-was-before-huang-returned/', date: '2026.12.11' },
        { name: 'IBTimes', url: 'https://www.ibtimes.com.au/nvidia-shares-erase-gains-after-huang-reinstatement-1880292', date: '2026.12.11' },
        { name: '헤럴드경제', url: 'https://mbiz.heraldcorp.com/article/10966517', date: '2026.12.11' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 인프라',
      title: 'AI 데이터센터, 자금난·규제 역풍 동시에',
      facts: [
        '영국 Nscale, 12.9부터 웨스트버지니아 Monarch 캠퍼스 공사 단계적 중단',
        '8GW 규모, Anthropic이 최대 $45B 연산 사용을 약정한 시설',
        '원인은 자금 조달 지연, 2027년 1분기 조달 완료 목표',
        '12.10 부지 매각설은 공식 부인',
        '12.9 공화당 Hawley 상원의원, AI 데이터센터 1년 건설 유예 법안 발의',
        '전기요금 인상 금지 등 5개 조건 충족 시에만 예외 허용'
      ],
      sources: [
        { name: 'TechCrunch', url: 'https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/', date: '2026.12.10' },
        { name: 'Construction Dive', url: 'https://www.constructiondive.com/news/anthropic-data-center-provider-nscale-pauses-west-virginia-project/877153/', date: '2026.12.10' },
        { name: 'Unite.AI', url: 'https://www.unite.ai/hawley-proposes-conditional-one-year-pause-on-ai-data-center-projects/', date: '2026.12.09' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 모델',
      title: 'OpenAI, GPT-6.2 출시 한 달 만에 6.3 공개',
      facts: [
        '12.11 새 주력 모델 GPT-6.3 Astra 공개, ChatGPT·Codex·API 순차 적용',
        '오디오·영상 직접 처리, 장시간 작업용 지속 모드 추가',
        'API 가격은 100만 토큰당 입력 $8·출력 $40, 전작과 동일',
        '직전 GPT-6.2(11.17 출시)는 반응 부진, 매출 정체 원인으로 지목',
        'OpenAI는 GPT-6.2 부진 때문에 출시를 서두른 것은 아니라는 입장',
        '30호 OpenAI 매출 정체 기사의 후속'
      ],
      sources: [
        { name: 'Fortune', url: 'https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/', date: '2026.12.11' },
        { name: 'The New Stack', url: 'https://thenewstack.io/openai-gpt-6-3-astra', date: '2026.12.11' },
        { name: 'DigitBin', url: 'https://www.digitbin.com/gpt-6-3-astra-launch-pricing/', date: '2026.12.11' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 안전',
      title: 'Anthropic, 위험 평가 상향·차기 모델 학습 연기',
      facts: [
        '12.10 8월 위험 보고서 갱신본 2건 공개',
        '내부 모델 Model 7 능력 향상 근거로 정렬 실패 위험 매우 낮음에서 낮음으로 상향',
        '자동화 AI 연구개발 위험은 낮음에서 불확실로 조정',
        '차기 프런티어 모델 사전학습은 1월 이후로 연기',
        '신규 모델을 역량 연구에 쓰기 전 14일 대기 기간 시범 운영'
      ],
      sources: [
        { name: 'Interesting Engineering', url: 'https://interestingengineering.com/ai-robotics/anthropic-misalignment-risks-model-training-delay', date: '2026.12.10' },
        { name: 'AI Weekly', url: 'https://aiweekly.co/alerts/anthropic-lifts-misalignment-risk-to-low-delays-pretraining', date: '2026.12.10' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · AI 규제',
      title: 'Microsoft "AI 안전 입법, 더 미룰 수 없어"',
      facts: [
        '12.8 백서 AI Safety Can\'t Wait 공개, 5개 항 대책 제시',
        '가장 위험한 AI 역량은 개발·사용 자체를 법으로 제한',
        '프런티어 모델은 정부가 직접 평가',
        '클라우드 사업자에 고객확인 의무 부과',
        '2027년 상반기 초당적 AI 안전법 통과를 의회에 요청'
      ],
      sources: [
        { name: 'Microsoft 공식 블로그', url: 'https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/', date: '2026.12.08' },
        { name: 'GeekWire', url: 'https://geekwire.com/2026/microsoft-calls-for-ai-safety-law-that-would-let-the-government-halt-dangerous-model-releases', date: '2026.12.08' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 오픈이노베이션',
      title: 'COMEUP 2026, 55개국 463곳 참가',
      facts: [
        '12.9~11 서울 코엑스 개최',
        '198개사 IR 진행',
        '대·중견기업 65곳 오픈이노베이션 참여'
      ],
      sources: [
        { name: '전자신문', url: 'https://www.etnews.com/20261209000285', date: '2026.12.09' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 투자 동향',
      title: '12월 2주 국내 투자: 23곳, 608억 원',
      facts: [
        '스타트업레시피 집계(12.7~11) 23곳 투자 유치, 금액 공개 10곳 608억 원',
        '정부 지원금 비중 17.4%',
        '100억 원 이상: 에스비티엘첨단소재 200억 원, 코넥티브 시리즈B 100억 원',
        '오토노머스에이투지, 일본 종합상사 가네마쯔에서 전략적 투자 유치(금액 비공개)',
        '소형 딜: 지신 프리A 20억 원(그래비티벤처스 리드)'
      ],
      sources: [
        { name: '스타트업레시피 (주간 투자 동향)', url: 'https://startuprecipe.co.kr/archives/5844638', date: '2026.12.12' },
        { name: '유니콘팩토리 (이주의 투자유치)', url: 'https://www.unicornfactory.co.kr/article/2026121311055565614', date: '2026.12.13' }
      ]
    }
  ],
  deals: [
    { name: '에스비티엘첨단소재', region: '국내', sector: '알루미늄 파우치 필름', cat: '에너지·소재·양자', round: '유상증자', krw: 200, note: '대전 공장 신설 자금',
      investors: '푸른인베스트먼트 등', date: '2026.12.10',
      source: { name: '헤럴드경제', url: 'https://mbiz.heraldcorp.com/article/10965691' } },
    { name: '코넥티브', region: '국내', sector: '의료 AI·수술 로봇', cat: '바이오·헬스케어', round: 'Series B', krw: 100, note: '',
      investors: '산업은행·DSC인베스트먼트·BSK인베스트먼트·카카오·TS인베스트먼트', date: '2026.12.08',
      source: { name: '스타트업레시피', url: 'https://startuprecipe.co.kr/archives/5844638' } },
    { name: '어사이드(Aside)', region: '국내', sector: 'AI 브라우저 에이전트', cat: 'AI 모델·소프트웨어', round: 'Seed', krw: 80, note: '$6M, 본사 샌프란시스코, 30호 누락분',
      investors: 'Y Combinator·Vercel Ventures·Transpose Platform·Pioneer Fund·Bass Ventures 등', date: '2026.12.03',
      source: { name: 'Unite.AI', url: 'https://unite.ai/aside-raises-6-million-ai-browser-agent' } },
    { name: '지신', region: '국내', sector: '제조 AI 운영체제', cat: 'AI 모델·소프트웨어', round: 'Pre-A', krw: 20, note: '',
      investors: '그래비티벤처스(리드)·빌랑스인베스트먼트·구름랩스', date: '2026.12.13',
      source: { name: '유니콘팩토리', url: 'https://www.unicornfactory.co.kr/article/2026121311055565614' } },
    { name: '오토노머스에이투지', region: '국내', sector: '레벨4 자율주행', cat: '로봇·피지컬 AI', round: '전략적 투자', amountText: '비공개', note: '',
      investors: '가네마쯔', date: '2026.12.13',
      source: { name: '유니콘팩토리', url: 'https://www.unicornfactory.co.kr/article/2026121311055565614' } },
    { name: 'Exa', region: '해외', sector: 'AI 에이전트용 검색', cat: 'AI 모델·소프트웨어', round: 'Series D', usdM: 500, note: '밸류 $7B',
      investors: 'Menlo Ventures(리드), TCV·Tiger Global·Evantic Capital·Sapphire Ventures', date: '2026.12.09',
      source: { name: 'Dealroom', url: 'https://dealroom.co/news/180330-exa-raises-500m-series-d-at-7b-for-its-ai-agent-search-engine/' } },
    { name: 'Giga Energy', region: '해외', sector: '모듈형 AI 데이터센터', cat: 'AI 인프라·반도체', round: 'Series B', usdM: 465, note: '지분 $155M·부채 $310M, 밸류 $1.93B(소식통)',
      investors: 'CIV(리드), Spark·Lowercarbon Capital 등', date: '2026.12.09',
      source: { name: 'Traded', url: 'https://traded.co/blog/giga-energy-raises-465m-series-b-including-155m-in-equity-led-by-civ/' } },
    { name: 'Rogo', region: '해외', sector: '금융업 AI 분석', cat: '핀테크·프롭테크·소비자', round: 'Series E', usdM: 400, note: '밸류 $3.75B',
      investors: 'Bessemer·General Catalyst(공동 리드), Sapphire Ventures·Pershing Square 등', date: '2026.12.10',
      source: { name: 'Traded', url: 'https://traded.co/vc/articles/rogo-raises-400m-series-e-at-a-3-75b-valuation-co-led-by-bessemer-and-general-catalyst/' } },
    { name: 'Overland AI', region: '해외', sector: '자율 지상 군용 차량', cat: '방산·우주', round: 'Series B', usdM: 360, note: '밸류 $1.5B, 벤처 대출 $60M 포함',
      investors: 'Benchmark(리드), Paradigm·NEA·Sands Capital 등', date: '2026.12.08',
      source: { name: 'GeekWire', url: 'https://geekwire.com/2026/overland-ai-raises-360m-to-hit-1-5b-valuation-as-it-plans-new-factory-for-autonomous-military-vehicles' } },
    { name: 'Karman Industries', region: '해외', sector: 'AI 데이터센터 냉각', cat: 'AI 인프라·반도체', round: 'Series B', usdM: 320, note: '밸류 $1.6B',
      investors: 'Interlagos·Riot Ventures(공동 리드), Google·Microsoft·Jane Street 등', date: '2026.12.11',
      source: { name: 'TechCrunch', url: 'https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/' } },
    { name: 'ZaiNar', region: '해외', sector: '무선망 기반 위치 인식', cat: 'AI 인프라·반도체', round: 'Series A2', usdM: 190, note: '밸류 $3.5B',
      investors: 'Steve Jurvetson·IfMagic Ventures(공동 리드), Open Doors 등', date: '2026.12.10',
      source: { name: 'The Next Web', url: 'https://thenextweb.com/news/zainar-190m-series-a2-3-5b-valuation-physical-ai' } },
    { name: 'Mecka', region: '해외', sector: '로봇 학습 데이터', cat: '로봇·피지컬 AI', round: 'Series C', usdM: 126, note: '밸류 $1.4B, 22·23호 후속',
      investors: 'Lightspeed(리드), CapitalG·SBVA 등', date: '2026.12.08',
      source: { name: 'Dealroom', url: 'https://dealroom.co/news/180091-mecka-raises-126m-series-c-at-1-4b-valuation-for-robot-training-data/' } },
    { name: 'Conduct', region: '해외', sector: '기업 IT 변경 AI 플랫폼', cat: 'AI 모델·소프트웨어', round: 'Series B', usdM: 100, note: '밸류 $1.35B',
      investors: 'ICONIQ(리드), Index Ventures·Creandum', date: '2026.12.10',
      source: { name: 'TechCrunch', url: 'https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/' } },
    { name: 'Slip Robotics', region: '해외', sector: '트럭 상하차 로봇', cat: '로봇·피지컬 AI', round: 'Series C', usdM: 60, note: '누적 $105M',
      investors: 'Event Horizon Capital(리드), ArcTern·Crosslink·Descante·SkyDeck 등', date: '2026.12.10',
      source: { name: 'Tech Startups', url: 'https://techstartups.com/2026/12/10/slip-robotics-raises-60m-in-series-c-to-automate-heavy-freight-movement-and-eliminate-forklifts' } },
    { name: 'LatentWorlds', region: '해외', sector: '피지컬 AI 데이터 인프라', cat: 'AI 모델·소프트웨어', round: 'Seed', usdM: 31, note: '€28M',
      investors: 'Northzone(리드), DST Global·Forward One 등', date: '2026.12.09',
      source: { name: 'Tech Funding News', url: 'https://techfundingnews.com/latentworlds-31m-seed-robot-fleet-data-layer/' } },
    { name: 'Raphe mPhibr', region: '해외', sector: '군용 드론', cat: '방산·우주', round: '', amountText: '₹175 crore / ₹200 crore', note: 'PTI $2.3B · Inc42 Series C $2.25B 보도 상이',
      investors: 'General Catalyst 등 기존 투자자', date: '2026.12.11',
      source: { name: 'Inc42', url: 'https://inc42.com/buzz/raphe-mphibr-becomes-indias-first-defence-tech-unicorn-at-2-25-bn-valuation/' } }
  ],
  insight: [
    'Broadcom AI 반도체 +245%와 Nscale 공사 중단·엔비디아 랠리 반납, AI 인프라 내부 온도차 확대',
    'Exa 7개월, Mecka 2개월, Conduct 6개월 미만 만에 후속 라운드, 몸값 재산정 잇따라',
    '정부는 모태펀드 성과를 근거로 초기·지역 출자 확대 공식화'
  ]
};
