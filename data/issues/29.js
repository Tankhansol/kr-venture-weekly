/*
 * 제29호 (2026년 11월 4주차, 수록 2026.11.21~11.30) — Gemini 리서치 + Claude 보완, 2026.11.30 원문 대조 반영
 * 수록 범위: 직전 호 다음 날부터 발행일까지(주말 포함)
 * 삼성증권 리포트는 원문 문장을 옮기지 않고 운영자 문장으로 요약. 표·차트·딜 목록은 싣지 않음
 * 금액: 국내 krw(억 원), 해외 usdM(백만 달러), 통화가 다르면 amountText
 */
window.KVW_ISSUES = window.KVW_ISSUES || {};
window.KVW_ISSUES[29] = {
  no: 29,
  week: '2026년 11월 4주차',
  shortWeek: '11월 4주',
  coverage: '2026.11.21 ~ 11.30',
  title: ['언락드브랜드 320억 원 Series B,', 'Embo $110M · Agon $70M'],
  summary: '핵심 요약: 국민성장펀드 대출 81.6% 대기업 · 젠슨 황 복귀 · 피클 MAU 40만 · 국내 딜 3건 · 해외 딜 7건',
  points: [
    { tag: 'Policy', text: '국민성장펀드 저리대출 7조 2,205억 원 승인, 대기업 비중 81.6%' },
    { tag: 'Market', text: '젠슨 황 복귀 · 삼성전자 CES 휴머노이드 · AI 비서 피클 MAU 40만 명' },
    { tag: 'Deal', text: '언락드브랜드 320억 원 · 에티포스 311억 원 · Embo $110M · Agon $70M' }
  ],
  articles: [
    {
      type: 'policy', marker: 'POLICY · 정책 금융',
      title: '국민성장펀드 저리대출 7.2조 원 승인, 대기업 81.6%',
      facts: [
        '금융위 11.25 자료: 10월까지 저리대출 26건 · 7조 2,205억 원 승인',
        '대기업 5조 8,900억 원(81.6%, 8건)',
        '중견기업 1조 1,705억 원(16.2%, 16건), 중소기업 1,600억 원(2.2%, 2건)',
        '삼성전자 P5 2.5조 원 · LG디스플레이 1.5조 원이 전체의 55.4%',
        '대출 금리 0.1~0.2%p 우대, 간접투자 펀드 결성 예상 9.1조 원'
      ],
      sources: [
        { name: '잡포스트 (금융위원회 자료)', url: 'https://www.job-post.co.kr/news/articleView.html?idxno=241000', date: '2026.11.25' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 글로벌 CVC',
      title: '엔비디아, 젠슨 황 CEO 복귀 결정',
      facts: [
        '11.23 이사회 만장일치로 젠슨 황 CEO 복귀 결정 (8-K 공시)',
        '콜렛 크레스 CFO·하비 존스 이사회 의장 유지',
        '미국 정부 고위급 의견을 반영, 독립위원회 조사는 계속',
        '27호 사임, 28호 자금 지원 선별 방침 기사의 후속 소식'
      ],
      sources: [
        { name: 'SEC Form 8-K (NVIDIA 보도자료)', url: 'https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm', date: '2026.11.23' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 휴머노이드',
      title: '삼성전자, CES 2027서 첫 휴머노이드 공개 예정 (11.29 보도)',
      facts: [
        '11.26 이사회에서 시연 점검, 2026.07 출범한 대표이사 직속 RX사업추진실 주도',
        '보행보다 손 조작 중심, 폴더블 힌지 정밀가공 기술 적용',
        '자사 공장에 우선 투입, 2030년 AI 자율공장 계획(2026.03 발표)과 연계',
        '사이트 수록 휴머노이드 딜: Embo $110M(29호), Genesis AI $500M(28호)',
        '홀리데이로보틱스 1,550억 원(14호)'
      ],
      sources: [
        { name: '파이낸셜뉴스', url: 'https://www.fnnews.com/news/202611291838587457', date: '2026.11.29' },
        { name: '허프포스트코리아', url: 'https://www.huffingtonpost.kr/article/262493', date: '2026.11.29' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 특집 AI 에이전트',
      title: 'AI 비서 피클, 출시 40일 만에 MAU 40만 명… 플랫폼 차단이 다음 변수',
      facts: [
        '결론: 자체 모델 없이 한국 생활 서비스 실행을 대행해 급성장, 플랫폼 접근 유지가 핵심 변수',
        '국내 MAU 약 40만 명(11.25 회사 공개), 11.05 10만 → 11.11 20만 → 40만 명',
        '11.10 국내 앱스토어 생산성 무료 1위, 11.16 기준 챗GPT·제미나이보다 상위',
        '직원 6명(엔지니어 3명), 국내는 기본 무료(일일 사용량 제한), 미국은 월 $20~200',
        '기능: 쿠팡 주문·코레일 예매·정부24 발급·캐치테이블 대기·요기요 주문, 전화 대리 예약',
        '플랫폼과 공식 제휴 없이 사용자 계정 권한으로 실행, 공식 연동은 협상 중',
        '2024.09 미국 델라웨어 법인 설립(샌프란시스코), 경희대 의대 출신 박채근 대표(28세)',
        'YC W25 배치, 2025.06 시드 60억 원(베이스벤처스·레벨 펀드·파이어니어 펀드 등)',
        '화상회의 AI 아바타 → AR 글라스 → 2026.10.14 국내 AI 비서(초대제 iOS 베타)로 전환',
        '11월 마찰: 카카오톡 연동 하루 만에 중단(11.11), 코레일 접속 차단(11.12)',
        '유나이티드항공 제3자 AI 에이전트 예약 금지(11.11), 통신 3사·네이버 AI 상담 거부',
        '주소록 속 비가입자 이름·번호를 미국 AWS에 저장, 12.8부터 동의 시 대화 기록 AI 학습',
        '정부: 과기정통부, AI 기본법에 AI 에이전트 정의·규율 넣는 개정 검토(11.25)',
        '협력·확장: BC카드와 에이전틱 페이 PoC 협약(11.17), 내년 일본·대만·홍콩 진출 계획',
        '경쟁: SKT 에이닷올(12월), 메타 뮤즈(출시 6주 미국·캐나다 1,000만 명), 오픈AI 닷츠'
      ],
      notes: {
        label: '운영자 의견',
        items: [
          '경쟁력은 모델이 아닌 한국 서비스 실행 경로, 그 경로는 플랫폼이 언제든 닫을 수 있음',
          '평가 기준은 지금 되는 기능보다 공식 연동으로 계속 유지할 수 있는 기능',
          '에이전트의 본인 대리 여부를 확인하는 장치가 빈칸, BC카드 PoC가 결제 쪽 첫 시도'
        ]
      },
      sources: [
        { name: '이데일리', url: 'https://tv.edaily.co.kr/News/NewsRead?NewsId=02341926645649328&Kind=257', date: '2026.11.25' },
        { name: '한국경제', url: 'https://www.hankyung.com/article/2026111574381', date: '2026.11.15' },
        { name: '한국경제', url: 'https://www.hankyung.com/article/2026112349581', date: '2026.11.23' },
        { name: '테크42', url: 'https://www.tech42.co.kr/?p=123719', date: '2026.11.13' },
        { name: '경향신문', url: 'https://www.khan.co.kr/en/article/202611121717007', date: '2026.11.12' },
        { name: '미주중앙일보', url: 'https://www.koreadaily.com/article/20261110014040989', date: '2026.11.10' },
        { name: '뉴스1', url: 'https://www.news1.kr/it-science/internet-platform/6366097', date: '2026.11.26' },
        { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261125140053', date: '2026.11.25' },
        { name: '한경비즈니스', url: 'https://magazine.hankyung.com/business/article/202611184217b', date: '2026.11.18' },
        { name: '유니콘팩토리', url: 'https://www.unicornfactory.co.kr/article/2025060510011629703', date: '2025.06.05' }
      ]
    },
    {
      type: 'market', marker: 'MARKET · 우주 M&A',
      title: 'Cerberus, Airbus 미국 위성 제조 사업 인수',
      facts: [
        '11.24 발표, 인수 금액 비공개, 2026년 말 종결 예정',
        '플로리다 메리트 아일랜드 생산시설 약 20만 sq ft, 위성 650기 이상 생산',
        '같은 날 BlackSky, 2018년 설립 지리공간 AI 분석 기업 EpochGeo 인수(금액 비공개)'
      ],
      sources: [
        { name: 'Aerospace Testing International', url: 'https://www.aerospacetestinginternational.com/news/airbus-to-sell-us-satellite-business-to-private-equity-firm-cerberus.html', date: '2026.11.26' },
        { name: 'BlackSky 보도자료', url: 'https://ir.blacksky.com/news-events/press-releases/news-details/2026/BlackSky-Acquires-EpochGeo-to-Expand-Real-Time-Intelligence-Capabilities-with-AI-Enabled-RF-Signals-and-Multi-Source-Analytics/default.aspx', date: '2026.11.24' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 2027 전망 ① VC 시장',
      title: '삼성증권 2027 비상장 전망: 투자는 역대 최대, 자금은 좁은 곳에 집중',
      facts: [
        '1~3분기 벤처투자 12.6조 원(+28.4%), 1,000억 원 이상 대형 투자 15건',
        '정책금융 출자 +53.1%로 민간(+25.1%)의 약 2배, 국민성장펀드는 4곳에 직접 투자',
        '시드~시리즈A 비중 19.5%(2024년 39.8%), 투자 건수 767건 → 597건(1~3분기)',
        '반도체 비중 1년 새 13% → 28%, 모태펀드 1차 GP 70%가 최초 기한 내 결성 실패',
        '2027년 재원: 국민성장펀드 연 40조 원, 모태펀드 예산 1.3조 원(+58.5%)',
        '증권사 모험자본 의무 비율 2026년 10% → 2027년 20% → 2028년 25%'
      ],
      sources: [
        { name: '삼성증권 「비상장 2027년 연간 전망」(운영자 요약)', url: '', date: '2026.11.25' },
        { name: '정책브리핑 (중기부 1~3분기 통계)', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148975903', date: '2026.11.17' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 2027 전망 ② 회수 시장',
      title: '자금은 넘치고 회수는 막힘, 2027~28년 펀드 만기 약 20조 원',
      facts: [
        '2019~22년 결성 펀드의 만기(존속 8년 기준)가 2027~28년에 약 20조 원 도래',
        '2026년 신규 상장 59개 예상(2021~25년 평균 76.2개), 코스피는 케이뱅크 1곳',
        '기관 확약 신청률 상반기 43.9% → 하반기 7.4%',
        '상장 6개월 지난 14개 종목 중 공모가 상회 종목 없음',
        '코스닥 고점 대비 −48.1%, 12MF PER 22.3배 → 14.3배(실적보다 수급 문제로 진단)',
        '2027년 무신사·구다이글로벌·소노인터내셔널, AI 기업 리벨리온·업스테이지 등 상장 추진'
      ],
      sources: [
        { name: '삼성증권 Innovation팀 「비상장 2027년 연간 전망」 (운영자 요약, 저작권 삼성증권)', url: '', date: '2026.11.25' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 2027 전망 ③ 섹터 전략',
      title: '정책·시장이 함께 보는 섹터와 정책만 보는 섹터는 전략을 달리해야',
      facts: [
        '동시 주목(반도체·로봇·방산·AI 인프라·이차전지·바이오): 선도 기업·수요처 확보 기업 유망',
        '정책 주도·시장 관심 부족(AI 소프트웨어·미디어·수소·디스플레이): 회수 시 밸류 할인 우려',
        '정책 자금은 시리즈B 이상에 몰려 시드·시리즈A는 합리적 밸류 기회',
        '반도체: 2027년 대형 AI 반도체 기업의 상장 밸류가 비상장 전반 밸류 기준',
        '로봇: 피지컬 AI 예산 0.9조 원 → 3.1조 원, 양산 역량·현장 데이터가 핵심',
        '방산: NATO권 방산 벤처 투자 $27.1B(전년의 1.9배), 계약·매출 검증이 전제',
        'AI 소프트웨어: 범용 모델보다 보안·데이터 통제와 버티컬 데이터에 기회'
      ],
      sources: [
        { name: '삼성증권 Innovation팀 「비상장 2027년 연간 전망」 (운영자 요약, 저작권 삼성증권)', url: '', date: '2026.11.25' }
      ]
    },
    {
      type: 'report', marker: 'REPORT · 투자 동향',
      title: '11월 4주 국내 스타트업 투자: 50곳 유치, 공개 11개사 1,195억 원',
      facts: [
        '투자 유치 스타트업 50곳, 금액 공개 11개사 합계 1,195억 원 (스타트업레시피 집계, 11.23~11.27)',
        '상위 3건(언락드브랜드 320억 원·에티포스 311억 원·큐어버스 230억 원)이 공개 금액의 72.1%*',
        '* 직접 계산한 값: (320 + 311 + 230) ÷ 1,195 = 72.1%'
      ],
      sources: [
        { name: '스타트업레시피 (이번주투자)', url: 'https://startuprecipe.co.kr/archives/5842989', date: '2026.11.29' }
      ]
    }
  ],
  deals: [
    { name: '언락드브랜드', region: '국내', sector: 'K뷰티 B2B 유통', cat: '핀테크·프롭테크·소비자', round: 'Series B', krw: 320, note: '포스트 밸류 2,300억 원',
      investors: '에이티넘·비커밍벤처스·하나벤처스·미래에셋벤처투자(신규), 한국투자파트너스·본엔젤스·CJ인베스트먼트(기존)', date: '2026.11.23',
      source: { name: '한국경제', url: 'https://www.hankyung.com/article/202611222686i' } },
    { name: '에티포스', region: '국내', sector: 'V2X 통신 반도체', cat: 'AI 인프라·반도체', round: 'Series C', krw: 311, note: '신주 235.5억 원 + 구주 75억 원',
      investors: '한화자산운용·SGC파트너스·KC인베스트먼트파트너스(신규), KDB산업은행·LB인베스트먼트·스틱벤처스 등 8곳(기존)', date: '2026.11.23',
      source: { name: '머니투데이 유니콘팩토리', url: 'https://www.unicornfactory.co.kr/article/2026112310571292064' } },
    { name: '큐어버스', region: '국내', sector: '알츠하이머 신약 (KIST 창업)', cat: '바이오·헬스케어', round: 'Pre-IPO', krw: 230, note: '2027년 상반기 코스닥 상장 목표',
      investors: '쿠르마파트너스·하이라이트캐피탈', date: '2026.11.23',
      source: { name: '지디넷코리아', url: 'https://zdnet.co.kr/view/?no=20261123100240' } },
    { name: 'Embo', region: '해외', sector: '휴머노이드용 월드 모델', cat: '로봇·피지컬 AI', round: 'Seed', usdM: 110, note: '',
      investors: 'a16z(리드), Khosla Ventures·DST Global·NVIDIA 등', date: '2026.11.24',
      source: { name: 'The AI Insider', url: 'https://theaiinsider.tech/2026/11/24/embo-raises-110m-seed-round-to-develop-world-models-for-robots/' } },
    { name: 'Agon', region: '해외', sector: '방산 AI 가상 훈련장', cat: '방산·우주', round: 'Series A', usdM: 70, note: '밸류 $450M',
      investors: 'Northzone(리드), 영국 NSSIF·Sovereign AI Fund, Lux·XYZ·Lakestar 등', date: '2026.11.23',
      source: { name: 'Tectonic', url: 'https://www.tectonicdefense.com/first-look-agon-raises-70m-series-a/' } },
    { name: 'Zipher', region: '해외', sector: '에이전트 기반 데이터 인프라', cat: 'AI 모델·소프트웨어', round: 'Seed + Series A', usdM: 53, note: '',
      investors: 'TLV Partners·Maor Investments·Glilot Capital', date: '2026.11.24',
      source: { name: 'The SaaS News', url: 'https://www.thesaasnews.com/news/zipher-raises-53m-seed-series-a/' } },
    { name: 'AidenAI', region: '해외', sector: '기업용 AI 구축', cat: 'AI 모델·소프트웨어', round: 'Series A', usdM: 32, note: '',
      investors: 'A91 Partners', date: '2026.11.22',
      source: { name: 'AidenAI 발표', url: 'https://aidenai.com/updates/series-a-investment/' } },
    { name: 'Lute', region: '해외', sector: '촉각 기반 로봇 AI 모델', cat: '로봇·피지컬 AI', round: 'Pre-seed + Seed', usdM: 20, note: '',
      investors: 'OTB Ventures·FORWARD.one(시드 공동 리드), Credo Ventures·Seedcamp(프리시드 리드)', date: '2026.11.27',
      source: { name: 'The AI Insider', url: 'https://theaiinsider.tech/2026/11/27/lute-raises-20m-in-funding-to-develop-touch-based-ai-models-for-robots/' } },
    { name: 'Sooner', region: '해외', sector: '주택 계약금 분할 지원', cat: '핀테크·프롭테크·소비자', round: 'Seed', usdM: 20, note: '지분 $5M + 대출 $15M',
      investors: 'Nuwa Capital(지분 리드), Amwal Capital Partners(대출)', date: '2026.11.25',
      source: { name: 'Wamda', url: 'https://www.wamda.com/2026/11/uae-sooner-raises-20-million-expand-home-financing-solutions' } },
    { name: 'Korben', region: '해외', sector: '서비스 로봇 통합 관제 SW', cat: '로봇·피지컬 AI', round: 'Seed', amountText: '€10.2M', note: '밸류 €36.2M',
      investors: 'Tiresias Angels(최대 출자), Bpifrance(€2M)', date: '2026.11.27',
      source: { name: 'Vestbee', url: 'https://www.vestbee.com/insights/articles/korben-raises-10-2-m' } }
  ],
  insight: [
    '국민성장펀드 대출이 대기업 설비에 집중, 벤처 몫은 9.1조 원 간접투자 펀드 집행 속도가 관건',
    '삼성전자 휴머노이드 공개로 손 조작·월드 모델(Embo·Lute) 등 로봇 지능 분야 관심 확대 예상',
    '후기 라운드 쏠림과 펀드 만기 20조 원으로 초기 단계·세컨더리에 진입 기회'
  ]
};
