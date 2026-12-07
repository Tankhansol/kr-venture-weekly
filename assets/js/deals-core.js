/* KR Venture Weekly — 딜 모아보기 계산 로직 (화면과 분리, Node 테스트 가능) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KVWDeals = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function str(v) { return v === null || v === undefined ? '' : String(v); }

  function numOrNull(v) {
    if (v === null || v === undefined || v === '' || typeof v === 'boolean') return null;
    var n = typeof v === 'number' ? v : Number(String(v).replace(/,/g, ''));
    return isFinite(n) ? n : null;
  }

  // 같은 딜 판정: 기업명(대소문자·공백 무시) + 금액. 라운드명은 호마다 표기가 달라 제외
  function amountKey(d) {
    if (d.amountText) return 't:' + str(d.amountText).trim();
    if (d.region === '해외') { var u = numOrNull(d.usdM); return u === null ? 'u:none' : 'u:' + u; }
    var k = numOrNull(d.krw); return k === null ? 'k:none' : 'k:' + k;
  }
  function dealKey(d) {
    return str(d.name).toLowerCase().replace(/\s+/g, '') + '|' + str(d.region) + '|' + amountKey(d);
  }

  // '2026.07.13' / '2026.07' / '' → 정렬용 문자열 (없으면 '')
  function dateKey(s) {
    var m = str(s).match(/(\d{4})\.(\d{1,2})(?:\.(\d{1,2}))?/);
    if (!m) return '';
    function p(x) { return x ? (x.length < 2 ? '0' + x : x) : '00'; }
    return m[1] + p(m[2]) + p(m[3]);
  }

  function nameKey(name) { return str(name).toLowerCase().replace(/\s+/g, ''); }

  // issuesMap: { no: issueData }. 반환: 합친 딜 목록. 각 딜에 issues[](오름차순) 부여
  // 같은 딜이 여러 호에 실리면 가장 최근 호의 기록을 대표로 쓴다
  // sectorMap: { 기업명키: 섹터 } (data/deal-sectors.js). 딜 데이터의 cat 값이 우선, 없으면 '미분류'

  // ---- 투자자 칸 구조화: "A·B(공동 리드), C(신규) 등" → { lead: [...], others: [...] } ----
  function splitTop(s, sep) {
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === '(') depth++;
      if (ch === ')') depth = Math.max(0, depth - 1);
      if (depth === 0 && sep.indexOf(ch) !== -1) { out.push(cur); cur = ''; } else cur += ch;
    }
    out.push(cur);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function cleanName(n) {
    return str(n).replace(/\s+(참여|등)(\s*\d+\s*곳)?$/, '').replace(/\s*등\s*\d+\s*곳$/, '').replace(/\s+등$/, '')
      .replace(/^(영국|미국|일본|중국|프랑스|독일)\s+/, '').trim();
  }
  function aliasOf(n, aliases) {
    var k = nameKey(n);
    return aliases && Object.prototype.hasOwnProperty.call(aliases, k) ? aliases[k] : n;
  }
  function parseInvestors(text, aliases) {
    var res = { lead: [], others: [] };
    var t = str(text).trim();
    if (!t || /^비공개$/.test(t)) return res;
    splitTop(t, ',').forEach(function (g) {
      var groupLead = /\)?\s*공동\s*리드$/.test(g) && !/\([^()]*공동\s*리드\)$/.test(g);
      if (groupLead) g = g.replace(/\s*공동\s*리드$/, '');
      g = g.replace(/\s+참여$/, '');
      var toks = splitTop(g, '·').map(function (tok) {
        var m = tok.match(/^(.*?)\s*\(([^()]*)\)\s*(등.*)?$/);
        return m ? { name: cleanName(m[1]), tag: m[2] } : { name: cleanName(tok), tag: '' };
      });
      // "A·B(공동 리드)": 마지막 토큰의 꼬리표를 앞의 꼬리표 없는 토큰에도 적용
      var last = toks[toks.length - 1];
      if (toks.length > 1 && last.tag) toks.forEach(function (x) { if (!x.tag) x.tag = last.tag; });
      toks.forEach(function (x) {
        if (!x.name || /비공개|글로벌 인터넷 기업/.test(x.name + x.tag)) return;
        if (/고객사|인수자|대출/.test(x.tag)) return; // 투자자가 아닌 역할
        var nm = aliasOf(x.name, aliases);
        if (!nm) return;
        var isLead = groupLead || /리드|단독/.test(x.tag);
        var arr = isLead ? res.lead : res.others;
        if (res.lead.indexOf(nm) === -1 && res.others.indexOf(nm) === -1) arr.push(nm);
      });
    });
    return res;
  }

  // ---- CSV 내보내기 (엑셀용 UTF-8 BOM 포함) ----
  function csvCell(v) {
    var s = str(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(list) {
    var head = ['기업', '지역', '분류', '섹터', '라운드', '금액(원문)', '국내 금액(억 원)', '해외 금액(US$ M)', '리드 투자자', '기타 투자자', '투자자(원문)', '비고', '발표일', '수록 호', '출처', '출처 URL'];
    var rows = (list || []).map(function (d) {
      var amt = d.amountText || (d.region === '해외' ? (d.usdM !== null ? '$' + d.usdM + 'M' : '') : (d.krw !== null ? d.krw + '억 원' : ''));
      return [d.name, d.region, d.cat, d.sector, d.round, amt, d.krw === null ? '' : d.krw, d.usdM === null ? '' : d.usdM,
        (d.leadInvestors || []).join('; '), (d.otherInvestors || []).join('; '), d.investors, d.note, d.date,
        (d.issues || []).join('·'), d.source ? d.source.name : '', d.source ? d.source.url : ''].map(csvCell).join(',');
    });
    return '﻿' + [head.join(',')].concat(rows).join('\r\n');
  }

  function build(issuesMap, sectorMap, aliases) {
    sectorMap = sectorMap || {};
    var nos = Object.keys(issuesMap || {}).map(Number).filter(function (n) { return isFinite(n); }).sort(function (a, b) { return a - b; });
    var byKey = {}, order = [];
    nos.forEach(function (no) {
      var I = issuesMap[no];
      if (!I || !Array.isArray(I.deals)) return;
      I.deals.forEach(function (d) {
        if (!d || !str(d.name).trim()) return;
        var k = dealKey(d);
        if (!byKey[k]) { byKey[k] = { issues: [] }; order.push(k); }
        var rec = byKey[k];
        if (rec.issues.indexOf(no) === -1) rec.issues.push(no);
        rec.deal = d; // 최근 호가 덮어씀
        rec.week = I.shortWeek || I.week || '';
      });
    });
    return order.map(function (k) {
      var r = byKey[k], d = r.deal;
      var inv = parseInvestors(d.investors, aliases);
      return {
        key: k, name: str(d.name).trim(), region: d.region === '해외' ? '해외' : '국내',
        sector: str(d.sector), cat: str(d.cat).trim() || str(sectorMap[nameKey(d.name)]).trim() || '미분류', round: str(d.round), krw: numOrNull(d.krw), usdM: numOrNull(d.usdM),
        amountText: d.amountText ? str(d.amountText) : '', note: str(d.note), investors: str(d.investors),
        date: str(d.date), source: d.source || null, issues: r.issues, latestIssue: r.issues[r.issues.length - 1],
        leadInvestors: inv.lead, otherInvestors: inv.others
      };
    });
  }

  // 정렬용 금액: 국내 억 원, 해외 백만 달러. amountText(통화 상이·비공개·누적)는 비교 불가 → null
  function amountValue(d) {
    if (d.amountText) return null;
    return d.region === '해외' ? d.usdM : d.krw;
  }

  function matches(d, term) {
    if (!term) return true;
    var hay = (d.name + ' ' + d.sector + ' ' + d.round + ' ' + d.investors + ' ' + d.note).toLowerCase();
    return hay.indexOf(term) !== -1;
  }

  // 기본 정렬 순서 끝단: 최근 호 → 기업명 (실행마다 같은 결과)
  function tieBreak(a, b) {
    if (a.latestIssue !== b.latestIssue) return b.latestIssue - a.latestIssue;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  }
  function byDate(a, b) {
    var x = dateKey(a.date), y = dateKey(b.date);
    if (x !== y) { if (!x) return 1; if (!y) return -1; return x < y ? 1 : -1; }
    return tieBreak(a, b);
  }
  function byAmount(a, b) {
    // 통화가 달라 국내·해외는 섞어 비교하지 않음: 국내 묶음 → 해외 묶음
    if (a.region !== b.region) return a.region === '국내' ? -1 : 1;
    var x = amountValue(a), y = amountValue(b);
    if (x !== y) { if (x === null) return 1; if (y === null) return -1; return y - x; }
    return byDate(a, b);
  }

  // opts: { q, region: '전체'|'국내'|'해외', cat: '전체'|섹터명, latest: 최신호 번호, onlyNew: bool, sort: 'date'|'amount' }
  // 잘못된 region·cat 값은 '전체'로 처리
  function normRegion(r) { return r === '국내' || r === '해외' ? r : '전체'; }
  function isNew(d, latest) { return latest !== undefined && latest !== null && d.issues.indexOf(Number(latest)) !== -1; }
  function query(list, opts) {
    opts = opts || {};
    var term = str(opts.q).trim().toLowerCase();
    var region = normRegion(opts.region);
    var cat = str(opts.cat).trim() || '전체';
    var out = (list || []).filter(function (d) {
      return (region === '전체' || d.region === region) &&
        (cat === '전체' || d.cat === cat) &&
        (!opts.onlyNew || isNew(d, opts.latest)) && matches(d, term);
    });
    out.sort(opts.sort === 'amount' ? byAmount : byDate);
    return out;
  }

  function counts(list, latest) {
    var c = { total: 0, domestic: 0, global: 0, latest: 0 };
    (list || []).forEach(function (d) {
      c.total++; if (d.region === '해외') c.global++; else c.domestic++;
      if (isNew(d, latest)) c.latest++;
    });
    return c;
  }

  // 섹터 칩 건수: 섹터 외 다른 조건(지역·신규·검색)을 적용한 뒤 섹터별로 센다
  function catCounts(list, opts, cats) {
    var base = query(list, { q: opts && opts.q, region: opts && opts.region, onlyNew: opts && opts.onlyNew, latest: opts && opts.latest });
    var c = { '전체': base.length };
    (cats || []).forEach(function (k) { c[k] = 0; });
    base.forEach(function (d) { c[d.cat] = (c[d.cat] || 0) + 1; });
    return c;
  }

  return { build: build, query: query, counts: counts, catCounts: catCounts, nameKey: nameKey, isNew: isNew,
    dealKey: dealKey, dateKey: dateKey, amountValue: amountValue,
    parseInvestors: parseInvestors, toCSV: toCSV };
});
