/*
 * 호 목록 (매주 맨 위에 한 줄 추가하고 latest 숫자를 올립니다)
 * local: true  → 새 디자인 페이지(issues/issue-NN.html), false면 이전 사이트로 연결
 * verified: false → 원문 대조 전 (목록에 "대조 전" 표시). 대조를 마치면 이 항목을 지웁니다
 * keywords: 검색용 회사·기관명 (선택). 제목·대표 딜은 목록용 요약입니다.
 */
window.KVW_ARCHIVE = {
  latest: 33,
  legacyBase: 'https://mjbfkqkk.gensparkspace.com/issues/issue-',
  issues: [
    { no: 33, week: '12월 4주', local: true, title: '창업지원 4조6,943억 원 · 미 수출통제법 발효 · SB Energy IPO 보류', deals: '피클 7,300만 달러 · Databricks $4B · Mujin $168M',
      keywords: '피클코리아 크라이오에이치앤아이 파지티브호텔 노아스팜 더휴식 에이치투메디 바이오드 신선고 모두사이언스 디엑스랩 워터베이션 뉴타입인더스트리즈 유니콘팩토리 피클 Pickle 달파 에니아이 메디인테크 씨메스로보틱스 글로랑 포도 Databricks Colovore Catharos Mujin Plaud BionIT 중기부 창업지원 통합공고 수출통제법 Export Controls Modernization Act 인텔 Crescent Island SoftBank SB Energy Palo Alto Terra Security KT인베스트먼트 S&P Global 메가라운드' },
    { no: 32, week: '12월 3주', local: true, title: '중기부 오픈이노베이션 842억 원 · Anthropic 시총 $2T · 엔비디아 중국 출하 중단', deals: '딥엑스 590억 원 · Ramp $3B · Physical Intelligence $1.5B',
      keywords: '제이제이앤컴퍼니스 알리타메드 딥엑스 옵토전자 아크로멧 크리스틴컴퍼니 Ramp Physical Intelligence Perplexity Irregular Goodfire Crux AI Clearing Aktoria Minoic 중기부 오픈이노베이션 Anthropic 나스닥100 엔비디아 수출통제 다비오 코스닥 J.F. Lehman CRETI 프롭테크 스타트업레시피' },
    { no: 31, week: '12월 2주', local: true, title: '모태펀드 성과확산 방안 · Broadcom AI 반도체 +245% · Nscale 공사 중단', deals: '에스비티엘첨단소재 200억 원 · Exa $500M · Giga Energy $465M',
      keywords: '에스비티엘첨단소재 코넥티브 어사이드 Aside 지신 오토노머스에이투지 가네마쯔 Exa Giga Energy Rogo Overland AI Karman ZaiNar Mecka Conduct Slip Robotics LatentWorlds Raphe mPhibr 모태펀드 국민안전산업펀드 Broadcom 엔비디아 Nscale Hawley 데이터센터 OpenAI GPT-6.3 Astra Anthropic Model 7 Microsoft AI 안전 COMEUP 스타트업레시피 유니콘팩토리' },
    { no: 30, week: '12월 1주', local: true, title: '국민성장펀드 블라인드 7.2조 원 · Anthropic 나스닥100 · 비트코인 급락', deals: '뮤즈엠 433억 원 · Cognition $3B+ · Discovery Loop $1.2B',
      keywords: '뮤즈엠 노타 채널코퍼레이션 채널톡 로커스 Cognition Baseten Discovery Loop Kepler Aikido TerraFirma Eon Augment Pangram 국민성장펀드 블라인드펀드 Anthropic 나스닥100 엔비디아 Character.AI OpenAI T. Rowe Price 비트코인 BTC ETF Strategy MSCI FOMC 다다닥헬스케어 스완로보틱스 홈앤코 SK K-AI 얼라이언스' },
    { no: 29, week: '11월 4주', local: true, title: '국민성장펀드 저리대출 81.6% 대기업 · 삼성전자 CES 휴머노이드', deals: '언락드브랜드 320억 원 · Embo $110M · Agon $70M',
      keywords: '언락드브랜드 에티포스 큐어버스 Embo Agon Zipher AidenAI Lute Sooner Korben 국민성장펀드 저리대출 엔비디아 젠슨 황 삼성전자 휴머노이드 RX사업추진실 피클 Pickle AI 에이전트 BC카드 Cerberus Airbus BlackSky EpochGeo 삼성증권 2027 전망 스타트업레시피' },
    { no: 28, week: '11월 3주', local: true, title: '1~3분기 벤처투자·펀드결성 역대 최대 · Anthropic 나스닥 상장', deals: '메디인테크 338억 원 · Isomorphic Labs $5B · Genesis AI $500M',
      keywords: '메디인테크 익스톨 헥사로보틱스 위너스일렉 Isomorphic Labs Genesis AI Model ML BrightAI Humyn Labs Anthropic IPO 엔비디아 Palo Alto Applied Compute 중기부 벤처투자 펀드결성 수출통제 스타트업레시피' },
    { no: 27, week: '11월 2주', local: true, title: '젠슨 황 엔비디아 CEO 사임 · 엔비디아 국내 AI 스타트업 4곳 투자 계획', deals: '메디컬에이아이 300억 원 · Mirendil $1B · Mercor $750M',
      keywords: '젠슨 황 Mirendil Norwest Anthropic IPO 리벨리온 SKT 메디컬에이아이 페르소나AI 엔트리움 에버엑스 레이와트 숨빗AI Mercor Fractile Torus Path Robotics Q-CTRL Nominal 엔비디아 업스테이지 리얼월드 포인트투테크놀로지 모티프테크놀로지스 매쉬업벤처스 Skydio Axon THE VC' },
    { no: 26, week: '11월 1주', local: true, title: '민간벤처모펀드 올해 7개 · 유로보틱스 400억 원 Series A', deals: '유로보틱스 400억 원 · Zipline $1.5B · Shield AI $1B',
      keywords: '유로보틱스 무빈 MOVIN 액션핏 Zipline Shield AI Echodyne Ocient Supa 민간벤처모펀드 하나증권 하나벤처스 키움 신한 삼성물산 퓨처스케이프 건설 로보틱스 Bedrock Icon 데이터센터 중간선거' },
    { no: 25, week: '10월 5주', local: true, title: '퓨리오사AI 8,200억 원 Series D · 국민성장펀드 누적 22.3조 원', deals: '퓨리오사AI 8,200억 원 · Bedrock $600M · Upwind $400M',
      keywords: 'Bedrock Robotics Upwind General Compute Foundry 퓨리오사AI 프리뉴 나노포지에이아이 Modal Hex Machenta FORT Robotics 국민성장펀드 대전 D-Growth Fund ICI 스타트업레시피' },
    { no: 24, week: '10월 4주', local: true, title: '더휴식 650억 원 Pre-IPO · Tenstorrent $1.5B Series E', deals: 'Tenstorrent $1.5B · 더휴식 650억 원 · Eka Robotics $150M',
      keywords: '네이션에이 휴로틱스 더휴식 Tenstorrent Eka Robotics Dream Labs Kopin' },
    { no: 23, week: '10월 3주', local: true, title: '군인공제회 3,000억 원 출자 확정 · Q3 글로벌 VC 투자 $170.9B', deals: 'Veir $110M · Mecka $60M · 대동로보틱스 50억 원',
      keywords: 'DEEPX 딥엑스 대동로보틱스 NdotLight 엔닷라이트 Veir Mecka Novele 군인공제회 표준계약서 KPMG Crunchbase' },
    { no: 22, week: '10월 2주', local: true, title: 'K-GX 10년 1,000조 원 녹색전환 · 프론티어 AI 사업 계획', deals: 'Mecka $60M · Novele $17M · RentBetter A$5M', keywords: 'Mecka Novele RentBetter' },
    { no: 21, week: '10월 1주', local: true, title: '벤처투자법 개정안 국무회의 통과 · EliseAI $350M', deals: 'EliseAI $350M · Homeward $120M · Destro AI $8M', keywords: 'EliseAI Homeward Destro AI Satlyt' },
    { no: 20, week: '9월 4주', local: true, title: 'KKR 한국 투자 연간 역대 최대 · SK hynix Ventures 출범', deals: 'Adaptive $30M · PicoJool $27.5M · Trebellar $18M', keywords: 'Adaptive PicoJool Trebellar' },
    { no: 19, week: '9월 3주', local: true, title: 'Try Everything 2026 · Crusoe $3.9B Series F', deals: 'Crusoe Energy $3.9B · D-Robotics $400M', keywords: 'Crusoe Energy D-Robotics' },
    { no: 18, week: '9월 2주', local: true, title: '신규 유니콘 39% AI·로보틱스 · Hugging Face 인수 보도', deals: 'Hugging Face $12.9B(인수 보도) · Maven Robotics $100M', keywords: 'Hugging Face Maven Robotics STARK' },
    { no: 17, week: '9월 1주', local: true, title: '증권업계 3년간 1조 원 벤처 세컨더리 투자', deals: 'Gravis Robotics $200M · UBTECH $13.9M', keywords: 'Gravis Robotics UBTECH Robotics' },
    { no: 16, week: '8월 4주', local: true, title: '하나증권 2,000억 원 민간벤처모펀드 결성', deals: 'Lyte $165M · Orbital $60M', keywords: 'Lyte Orbital' },
    { no: 15, week: '8월 3주', local: true, title: '상반기 국내 벤처투자 약 8.9조 원 · Rillet $1B 밸류', deals: 'Infiforce 약 $150M · Rillet $100M · Terra Industries $52M', keywords: 'Infiforce Rillet Terra Industries' },
    { no: 14, week: '7월 3주', local: true, title: '벤처투자법 시행령 개정 시행 · 상반기 글로벌 스타트업 투자 $510B', deals: '홀리데이로보틱스 1,550억 원 · 대동로보틱스 50억 원', keywords: '홀리데이로보틱스 대동로보틱스' },
    { no: 13, week: '7월 2주', local: true, title: '상반기 국내 IPO 17곳(−55%) · Proxima Fusion €411M', deals: 'Proxima Fusion €411M · Norm $120M · Gradium $100M', keywords: 'Proxima Fusion Norm Gradium' },
    { no: 12, week: '7월 1주', local: true, title: '반도체 800조·AI 데이터센터 550조 원 계획 · Joulent $1.75B', deals: 'Joulent $1.75B · Together AI $800M · Etched $500M', keywords: 'Joulent Together AI LeapXpert 8090 Solutions Etched Arena' },
    { no: 11, week: '6월 5주', local: true, title: '메모리 가격 상승·AI 과금 논란 · 4대 창업도시 지원 공고', deals: 'Baseten $1.5B · Groq $650M · Odyssey $310M', keywords: 'DeepSeek Baseten AppsFlyer Groq Odyssey Vaudit 창업도시' },
    { no: 10, week: '6월 4주', local: true, title: '넥스트라이즈 2026 · Anthropic 모델 차단과 AI 주권', deals: 'Supabase $500M · Odyssey $310M · PhysicsX $300M', keywords: 'Baseten Supabase Odyssey PhysicsX Sarvam Flutterwave SpaceX Cursor 넥스트라이즈' },
    { no: 9, week: '6월 3주', local: true, title: '벤처투자법 시행령 국무회의 통과 · 수도권 임대주택 펀드', deals: 'Anthropic $65B · Supabase $500M · Mind Robotics $400M', keywords: 'Anthropic Supabase Mind Robotics PhysicsX Stord Focused Energy Coralogix Standard Bots Corgi Xpanner' },
    { no: 8, week: '6월 2주', local: true, title: '삼성중공업 해상 데이터센터 · 국민성장펀드 퓨리오사AI 8,000억 원', deals: 'Anthropic $65B · Supabase $500M · Focused Energy $240M', keywords: 'Anthropic Supabase Focused Energy Coralogix 퓨리오사AI 삼성중공업' },
    { no: 7, week: '5월 4주', local: true, title: 'AI ROI 점검 · Anthropic–xAI 컴퓨팅 계약', deals: 'Anthropic $65B · Stord $250M · Corgi $106M', keywords: 'Anthropic Stord Corgi xAI' },
    { no: 6, week: '5월 3주', local: true, title: '1분기 벤처투자 3.3조 원(+24.1%) · Gartner AI 지출 전망', deals: 'Anduril $5B · Blitzy $200M · Quantum Motion $160M', keywords: 'Anduril Blitzy Quantum Motion Xpanner' },
    { no: 5, week: '5월 2주', local: true, title: '서울 소상공인 AI 활용률 9.7% · Anthropic–SpaceX 데이터센터', deals: 'Anduril $5B · VoltaGrid $775M · Recursive $650M', keywords: 'Anduril VoltaGrid Recursive Superintelligence SpaceX' },
    { no: 4, week: '5월 1주', local: true, title: 'CVC 지분 처분 9개월 유예 · 업스테이지 5,600억 원', deals: 'Ineffable $1.1B · Kalshi $1B · True Anomaly $650M', keywords: 'Ineffable Intelligence Kalshi True Anomaly Blitzy Robot Era Quantum Motion' },
    { no: 3, week: '4월 4주', local: true, title: 'AI 에이전트 DB 삭제 사고 · 휴머노이드 양산 계획', deals: 'Parallel Web Systems $100M · Firestorm Labs $82M · Legora $50M', keywords: 'Parallel Web Systems Firestorm Labs Legora PocketOS 샤오펑 셰플러' },
    { no: 2, week: '4월 3주', local: true, title: 'CVC 지분 처분 9개월 유예 · 한국 스타트업 미국 플립', deals: 'Anthropic $5B · Reliable Robotics $160M · Ray Therapeutics $125M', keywords: 'Anthropic Reliable Robotics Ray Therapeutics Omni' },
    { no: 1, week: '4월 2주', local: true, title: '벤처투자 제도 개편 · Stanford HAI AI 인덱스', deals: 'General Robotics(비공개)', keywords: 'General Robotics' }
  ]
};
