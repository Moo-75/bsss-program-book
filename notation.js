/* 학술 표기: 데이터(data.js)는 보통 글자로 두고, 보여 줄 때만 기울임·위첨자·아래첨자를 입힌다.
   웹(app.js)과 PPT/PDF 생성기(build.js)가 함께 쓴다. 새 용어는 RULES에 한 줄 추가하면 양쪽에 적용된다. */
(function (root) {
  // [찾을 표현, 서식, 서식을 입힐 부분이 든 묶음 번호(생략하면 전체)]
  const RULES = [
    [/C\. elegans|Caenorhabditis elegans|Drosophila(?: melanogaster)?/g, 'i'],
    [/Labrenzia aggregata|Qipengyuania flava|\b(?:Arenibacter|Thalassospira|Roseibium)(?= sp\.)/g, 'i'],
    [/\b(?:best|eri|pezo|ifa|inx|ins|bbs|osm|unc|tom)-\d+\b/g, 'i'],   // 예쁜꼬마선충 유전자(소문자). 대문자 단백질명은 그대로
    [/\bBmal1\b|\bSlc17a7\b/g, 'i'],
    [/(Bmal1)(-\/-)/g, 'sup', 2],
    [/(Ca)(2\+)/g, 'sup', 2],
    [/(Ca)(V)(?=1\.2)/g, 'sub', 2],
    [/(S0)(II)\b/g, 'sub', 2],
    [/(PI\(4,5\)P)(2)/g, 'sub', 2],
    [/(CO)(2)\b/g, 'sub', 2],
    [/\[\d(?:,\d)*\](?! [A-Z])/g, 'sup']   // 본문 속 참고문헌 번호
  ];
  // 문자열 → [{ text, mark }] (mark: '' | 'i' | 'sup' | 'sub')
  function notation(value) {
    const text = String(value == null ? '' : value).replace(/²⁺/g, '2+');   // 글꼴에 없는 첨자 문자는 서식으로 바꿔 통일
    const marks = new Array(text.length).fill('');
    for (const [pattern, mark, group] of RULES) {
      for (const m of text.matchAll(pattern)) {
        const start = m.index + (group === 2 ? m[1].length : 0);
        marks.fill(mark, start, start + m[group || 0].length);
      }
    }
    const runs = [];
    for (let i = 0; i < text.length; i++) {
      const last = runs[runs.length - 1];
      if (last && last.mark === marks[i]) last.text += text[i]; else runs.push({ text: text[i], mark: marks[i] });
    }
    return runs;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = notation; else root.notation = notation;
})(typeof window !== 'undefined' ? window : this);
