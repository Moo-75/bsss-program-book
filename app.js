(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  let data = {};
  let event = {};
  const $ = id => document.getElementById(id);
  const list = key => Array.isArray(data[key]) ? data[key] : [];
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = String(text);
    return el;
  };
  // 학술 표기(기울임·첨자)를 입힌 글자 조각을 el에 붙인다. 규칙은 notation.js
  const MARK_TAG = { i: 'i', sup: 'sup', sub: 'sub' };
  const richInto = (el, value) => {
    window.notation(value).forEach(({ text, mark }) => el.append(mark ? node(MARK_TAG[mark], '', text) : document.createTextNode(text)));
    return el;
  };
  const rich = (tag, className, value) => richInto(node(tag, className), value);
  // "Introduction: …"처럼 구분해 낸 초록은 구분마다 문단만 나누고, 글씨는 본문과 똑같이 둔다(2026-12-31 피드백). 구분이 없는 초록은 한 문단 그대로
  const abstractParts = value => /^Introduction:/.test(value)
    ? value.split('\n').map(line => rich('p', 'abs-part', line))
    : [rich('p', '', value)];
  const join = (...parts) => parts.filter(Boolean).join(' · ');
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const empty = (title, description) => {
    const box = node('div', 'empty');
    const text = node('div');
    text.append(node('strong', '', title), node('span', '', description));
    box.append(text);
    return box;
  };

  // 발표 종류별 설정: id 접두어는 공유 링크(#oral-01 등)에 쓰인다
  const KINDS = {
    keynote: { label: 'KEYNOTE LECTURE', prefix: 'keynote', empty: ['Keynote lectures coming soon', 'Speakers and abstracts will appear here once confirmed.'] },
    oral: { label: 'ORAL PRESENTATION', prefix: 'oral', empty: ['Oral presentations coming soon', 'Presenters and abstracts will appear here once confirmed.'] },
    posters: { label: 'POSTER', prefix: 'poster', empty: ['Poster list coming soon', 'Once published, you can search by number and presenter.'] },
    flash: { label: 'FLASH TALK', prefix: 'flash', empty: ['Flash talks coming soon', 'Presenters and topics will appear here once confirmed.'] },
    rewarded: { label: 'REWARDED TALK', prefix: 'rewarded', empty: ['Talks coming soon', 'Confirmed presenters and abstracts will appear here.'] }
  };
  const CHIP = { keynote: 'KEYNOTE', oral: 'ORAL', poster: 'POSTER', posters: 'POSTER', flash: 'FLASH TALK', rewarded: 'REWARDED', award: 'AWARD', awards: 'AWARD', break: 'BREAK', opening: 'OPENING', closing: 'CLOSING' };

  const entryNumber = (item, index) => item.number ? String(item.number) : String(index + 1).padStart(2, '0');
  const entryId = (kind, item, index) => `${KINDS[kind].prefix}-${entryNumber(item, index)}`.replace(/[^\w-]/g, '');

  // 저장(★)한 발표: 이 기기의 브라우저에만 보관된다
  const SAVE_KEY = 'bsss15-saved';
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || '[]')); } catch (error) { /* 저장소를 쓸 수 없으면 이번 방문 동안만 유지 */ }
  let savedOnly = false;
  const PREVIEW = 5;   // 포스터·플래시 토크 목록을 접었을 때 보여 줄 개수
  let picked = null;   // 배치도에서 누른 포스터 번호. 목록에 그 포스터만 보여 준다
  let postersAll = false;
  let flashAll = false;
  const STAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.6l6.1-.8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  // 저장할 때 별이 튀며 작은 점이 퍼진다
  function burst(button) {
    if (reducedMotion()) return;
    button.querySelector('.burst')?.remove();
    const box = node('span', 'burst');
    box.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 8; i++) {
      const dot = node('i');
      dot.style.setProperty('--a', `${i * 45 + 22}deg`);
      box.append(dot);
    }
    button.append(box);
    setTimeout(() => box.remove(), 800);
  }
  function toggleSave(id, button) {
    const on = !saved.has(id);
    if (on) saved.add(id); else saved.delete(id);
    if (on) burst(button);
    try { localStorage.setItem(SAVE_KEY, JSON.stringify([...saved])); } catch (error) { /* 무시 */ }
    button.setAttribute('aria-pressed', String(on));
    toast(on ? 'Saved · find it under MENU' : 'Removed from saved');
    updateSavedButton();
    const board = id.startsWith('poster-') && $(boardId(id.slice(7)));
    if (board) board.classList.toggle('is-saved', on);
    if (savedOnly) renderPosters();
  }
  function updateSavedButton() {
    const button = $('saved-only');
    const count = list('posters').filter((item, index) => saved.has(entryId('posters', item, index))).length;
    button.hidden = !list('posters').length;
    button.textContent = `★ Saved posters ${count}`;
    button.setAttribute('aria-pressed', String(savedOnly));
  }

  // 검색어 강조: textContent만 사용해 입력 데이터가 HTML로 해석되지 않게 한다
  function highlighted(tag, className, text, term) {
    const el = node(tag, className);
    const value = String(text || '');
    if (!term) return richInto(el, value);
    // 학술 표기 조각마다 검색어와 겹치는 부분만 <mark>로 감싼다 (강조해도 기울임·첨자가 유지됨)
    const runs = window.notation(value);
    const lower = runs.map(r => r.text).join('').toLocaleLowerCase();
    const hits = [];
    for (let at = lower.indexOf(term); at !== -1; at = lower.indexOf(term, at + term.length)) hits.push([at, at + term.length]);
    let pos = 0;
    runs.forEach(({ text: part, mark }) => {
      const box = mark ? node(MARK_TAG[mark]) : el;
      const end = pos + part.length;
      let from = pos;
      hits.forEach(([start, stop]) => {
        const s = Math.max(start, pos), e = Math.min(stop, end);
        if (s >= e) return;
        box.append(document.createTextNode(part.slice(from - pos, s - pos)), node('mark', '', part.slice(s - pos, e - pos)));
        from = e;
      });
      box.append(document.createTextNode(part.slice(from - pos)));
      if (mark) el.append(box);
      pos = end;
    });
    return el;
  }

  // 기조강연 카드: 큰 사진(둘레의 원은 화면에 들어올 때 그려진다)과 연사 정보
  function keynotePortrait(item) {
    const box = node('span', 'portrait');
    if (item.photo) {
      const img = node('img');
      img.src = item.photo; img.alt = ''; img.width = 800; img.height = 800;
      box.append(img);
    } else {
      box.append(icon('keynote'));
    }
    box.insertAdjacentHTML('beforeend', '<svg class="portrait-svg" viewBox="0 0 100 100" aria-hidden="true"><circle class="portrait-ring" cx="50" cy="50" r="48" pathLength="1"/></svg><i aria-hidden="true"></i>');
    return box;
  }
  function keynoteLabel(item, index) {
    const slot = list('schedule').find(row => row.ref === entryId('keynote', item, index));
    const tag = node('span', 'keynote-tag', `KEYNOTE LECTURE ${entryNumber(item, index)}`);
    const time = (slot && slot.time) || item.time;
    const parts = [tag, node('strong', 'keynote-name', item.speaker || 'Speaker to be announced')];
    const meta = node('span', 'keynote-meta');
    if (item.affiliation) meta.append(node('span', '', item.affiliation));
    if (time) meta.append(node('span', 'keynote-time', time));
    parts.push(meta, rich('span', 'keynote-title', item.title || 'Title to be announced'));
    return parts;
  }

  function renderEntries(kind, entries, term = '') {
    const target = $(`${kind}-content`);
    if (!entries.length) return false;
    const root = node('div', 'entry-list');
    entries.forEach(({ item, index }) => {
      const isKeynote = kind === 'keynote';
      const wrap = node('div', `entry-item${isKeynote ? ' keynote-card' : ''}`);
      const detail = node('details', 'entry');
      detail.id = entryId(kind, item, index);
      const summary = node('summary');
      if (isKeynote) summary.append(keynotePortrait(item));
      else summary.append(highlighted('span', 'entry-no', entryNumber(item, index), term));
      const label = node('span');
      // 섹션 제목과 겹치는 종류 표시는 생략하고, 발표 언어처럼 추가 정보가 있을 때만 보여 준다
      if (item.lang) label.append(node('span', 'entry-kind', `IN ${String(item.lang).toUpperCase()}`));
      // 플래시 토크는 제목 없이 발표자 이름을 제목 자리에 쓴다
      const byName = kind === 'flash' && !item.title && item.speaker;
      if (isKeynote) label.append(...keynoteLabel(item, index));
      else label.append(highlighted('span', 'entry-title', byName ? item.speaker : item.title || 'Title to be announced', term));
      if (!isKeynote) label.append(highlighted('span', 'entry-meta', join(byName ? '' : item.speaker, item.affiliation, item.time) || 'Presenter to be announced', term));
      // 긴 글(초록)은 접어 두고, 눌러서 연다는 것을 글자로 알려 준다 (문구는 styles.css의 .entry-more)
      const more = node('span', 'entry-more'); more.setAttribute('aria-hidden', 'true');
      label.append(more);
      const plus = node('span', 'plus'); plus.setAttribute('aria-hidden', 'true');
      summary.append(label, plus);

      const body = node('div', 'entry-body');
      if (item.photo || item.bio) {
        body.append(node('h3', '', 'SPEAKER'));
        if (item.photo && !isKeynote) {   // 기조강연 사진은 카드 위쪽에 이미 크게 있다
          const row = node('div', 'speaker');
          const img = node('img'); img.src = item.photo; img.alt = item.speaker || ''; img.loading = 'lazy';
          row.append(img, node('strong', '', join(item.speaker, item.affiliation)));
          body.append(row);
        }
        if (item.bio) body.append(rich('p', '', item.bio));
      }
      // 플래시 토크는 초록을 받지 않으므로, 초록이 없으면 그 칸을 아예 두지 않는다
      if (item.abstract || kind !== 'flash') body.append(node('h3', '', 'ABSTRACT'), ...abstractParts(item.abstract || 'Abstract to be announced.'));
      if (item.support) body.append(node('h3', '', 'SUPPORT'), node('p', 'support', item.support));
      if (item.keywords) body.append(node('h3', '', 'KEYWORDS'), rich('p', 'keywords', item.keywords));
      if (Array.isArray(item.references) && item.references.length) {
        body.append(node('h3', '', 'REFERENCES'));
        const ol = node('ol');
        item.references.forEach(r => ol.append(node('li', '', r)));
        body.append(ol);
      }
      if (Array.isArray(item.publications) && item.publications.length) {
        body.append(node('h3', '', 'SELECTED PUBLICATIONS'));
        const ol = node('ol');
        item.publications.forEach(p => ol.append(rich('li', '', p)));
        body.append(ol);
      }
      if (kind === 'posters') {
        const where = node('button', 'share share-map', 'Show on poster map');
        where.type = 'button';
        where.addEventListener('click', () => locateBoard(entryNumber(item, index)));
        body.append(where);
      }
      body.append(memo(detail.id));
      const share = node('button', 'share', 'Share link to this talk');
      share.type = 'button';
      share.addEventListener('click', () => shareLink(detail.id, item.title || item.speaker));
      body.append(share);
      detail.append(summary, body);

      const save = node('button', 'save');
      save.type = 'button';
      save.innerHTML = STAR;
      save.setAttribute('aria-label', `Save: ${item.title || entryNumber(item, index)}`);
      save.setAttribute('aria-pressed', String(saved.has(detail.id)));
      save.addEventListener('click', () => toggleSave(detail.id, save));

      wrap.append(detail, save);
      root.append(wrap);
    });
    target.replaceChildren(root);
    return true;
  }

  // 목록 아래에 펼치기/접기 버튼을 붙인다
  function appendToggle(kind, expanded, total, noun, onToggle) {
    const toggle = node('button', 'list-more', expanded ? 'Show less' : `Show all ${total} ${noun}`);
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.addEventListener('click', () => {
      onToggle();
      if (!expanded) return;
      $(kind).scrollIntoView({ block: 'start' });
    });
    $(`${kind}-content`).append(toggle);
  }

  function renderTalks(kind) {
    const entries = list(kind).map((item, index) => ({ item, index }));
    // 플래시 토크는 많아서 처음 몇 개만 보여 주고 나머지는 버튼으로 편다
    const foldable = kind === 'flash' && entries.length > PREVIEW;
    if (!renderEntries(kind, foldable && !flashAll ? entries.slice(0, PREVIEW) : entries)) {
      $(`${kind}-content`).replaceChildren(empty(...KINDS[kind].empty));
      return;
    }
    if (foldable) appendToggle(kind, flashAll, entries.length, 'flash talks', () => { flashAll = !flashAll; renderTalks(kind); });
  }

  function renderPosters() {
    const input = $('poster-search');
    const term = input.value.trim().toLocaleLowerCase();
    const all = list('posters').map((item, index) => ({ item, index }));
    $('poster-search-wrap').hidden = !all.length;
    $('clear-search').hidden = !term;
    updateSavedButton();
    if (!all.length) {
      $('posters-content').replaceChildren(empty(...KINDS.posters.empty));
      $('poster-count').textContent = '';
      return;
    }
    const filtered = all.filter(({ item, index }) => picked ? entryNumber(item, index) === picked : (!savedOnly || saved.has(entryId('posters', item, index))) &&
      [entryNumber(item, index), item.title, item.speaker, item.affiliation, item.keywords]
        .some(value => String(value || '').toLocaleLowerCase().includes(term)));
    updateMap(term || savedOnly ? new Set(filtered.map(({ item, index }) => entryNumber(item, index))) : null);
    $('poster-count').textContent = term || savedOnly ? `${filtered.length} / ${all.length} POSTERS` : `${all.length} POSTERS`;
    if (!filtered.length) {
      $('posters-content').replaceChildren(savedOnly && !term
        ? empty('No saved posters', 'Tap ☆ next to a poster to collect it here.')
        : empty('No results', 'Try part of a number, name or title.'));
      return;
    }
    // 포스터가 많으면 처음 몇 개만 보여 주고 나머지는 버튼으로 편다 (검색·저장 보기에서는 전부 표시)
    const foldable = !term && !savedOnly && filtered.length > PREVIEW;
    renderEntries('posters', foldable && !postersAll ? filtered.slice(0, PREVIEW) : filtered, term);
    if (picked) {
      const more = node('button', 'list-more', `Show all ${all.length} posters`);
      more.type = 'button';
      more.addEventListener('click', () => pickPoster(picked));
      $('posters-content').append(more);
    }
    if (foldable) appendToggle('posters', postersAll, filtered.length, 'posters', () => { postersAll = !postersAll; renderPosters(); });
  }

  // 배치도에서 번호를 누르면 검색한 것처럼 그 포스터만 바로 아래에 보여 준다. 같은 번호를 다시 누르면 전체 목록으로 돌아간다
  function pickPoster(number) {
    picked = picked === number ? null : number;
    savedOnly = false;
    $('poster-search').value = picked || '';
    renderPosters();
    if (!picked) return;
    // 배치도는 되도록 그대로 두고, 결과가 화면 아래로 벗어난 만큼만 내린다
    const over = $('posters-content').querySelector('summary').getBoundingClientRect().bottom + 16 - innerHeight;
    if (over > 0) scrollBy({ top: over, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  // 포스터 배치도: data.js의 posterMap을 그린다. 없으면 포스터 번호(또는 예시 번호)로 임시 배치도를 만든다
  const boardId = number => `map-${String(number).replace(/[^\w-]/g, '')}`;
  // 화면 폭이 좁으면 세로로 긴 배치도를 쓴다. 폭이 바뀌면(휴대폰 돌리기 등) 다시 그린다
  const narrowMap = matchMedia('(max-width:559px)');
  narrowMap.addEventListener?.('change', () => { renderPosterMap(); renderPosters(); });
  // 실제 자리대로 그린 평면도 (data.js의 posterMap.plan): 벽·문·관람 방향은 SVG, 안내데스크와 포스터 판은 그 위에 얹는다
  function planMap(plan, makeBoard) {
    const { width: w, height: h, wall: [left, right, bottom], doors, route, desk, stage, seats } = plan;
    const place = (el, [x, y, bw, bh]) => {
      el.style.left = `${x / w * 100}%`; el.style.top = `${y / h * 100}%`;
      el.style.width = `${bw / w * 100}%`; el.style.height = `${bh / h * 100}%`;
      return el;
    };
    const box = node('div', 'map-area map-plan');
    box.style.aspectRatio = `${w} / ${h}`;
    const gaps = [...doors].sort((a, b) => a[0] - b[0]);
    let x = left, walls = `M${left} 0V${bottom}`;
    gaps.forEach(([dx, dw]) => { walls += `M${x} ${bottom}H${dx}`; x = dx + dw; });
    walls += `M${x} ${bottom}H${right}V0`;
    const [start, ...curves] = route;
    const line = `M${start.join(' ')}` + curves.map(c => `C${c.map(p => p.join(' ')).join(' ')}`).join('');
    const [ex, ey] = curves[curves.length - 1][2];
    const art = node('div', 'plan-art');
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML = `<svg viewBox="0 0 ${w} ${h}"><path class="plan-wall" d="${walls}"/>`
      + gaps.map(([dx, dw]) => `<path class="plan-door" d="M${dx} ${bottom}h${dw}"/>`).join('')
      + `<path class="plan-route" d="${line}"/><path class="plan-route" d="M${ex + 3} ${ey - 2.4}L${ex} ${ey}l3 2.4"/></svg>`;
    const name = node('span', 'plan-name', plan.label || '');
    if (plan.labelAt) { name.style.left = `${plan.labelAt[0] / w * 100}%`; name.style.top = `${plan.labelAt[1] / h * 100}%`; }
    box.append(art, name);
    // 포스터 자리 앞쪽(위): 강단과 좌석. 좌석 줄 수는 실제와 다르다
    if (stage) box.append(place(node('span', 'plan-stage', stage.label), stage.box));
    if (seats) {
      const block = place(node('span', 'plan-seats'), seats.box);
      for (let i = 0; i < seats.rows; i++) block.append(node('i'));
      block.append(node('b', '', seats.label));
      box.append(block);
    }
    if (desk) box.append(place(node('span', 'plan-desk', desk.label), desk.box));
    gaps.filter(d => d[2]).forEach(([dx, dw, name]) => {
      const tag = node('span', 'map-entrance', name);
      tag.style.left = `max(${(dx + dw / 2) / w * 100}%, 46px)`;
      box.append(tag);
    });
    Object.entries(plan.boards).forEach(([number, at]) => {
      const board = place(makeBoard(number), at);
      const [, letter, digits] = number.match(/^(\D*)(.*)$/);
      if (plan === (data.posterMap || {}).planNarrow && letter) board.replaceChildren(node('small', '', letter), digits);   // 좁은 칸에서도 숫자가 크게
      box.append(board);
    });
    return box;
  }
  function renderPosterMap() {
    const body = $('poster-map-body');
    const posters = list('posters');
    const numbers = posters.map((item, index) => entryNumber(item, index));
    const plan = data.posterMap && (narrowMap.matches && data.posterMap.planNarrow || data.posterMap.plan);
    const config = data.posterMap && Array.isArray(data.posterMap.areas) ? data.posterMap : null;
    const chunk = (items, size) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, i * size + size));
    const placeholder = Array.from({ length: 24 }, (_, i) => `P${String(i + 1).padStart(2, '0')}`);
    const areas = config ? config.areas : [{ name: event.venue ? `${event.venue} poster area` : 'Poster area', rows: chunk(numbers.length ? numbers : placeholder, 6), entrance: 'bottom' }];
    const nodes = [];
    const makeBoard = number => {
      const exists = numbers.includes(String(number));
      const board = node(exists ? 'a' : 'span', `board${exists ? '' : ' is-empty'}`, number);
      board.id = boardId(number);
      board.dataset.number = number;
      if (exists) {
        const index = numbers.indexOf(String(number));
        board.href = `#${entryId('posters', posters[index], index)}`;
        board.setAttribute('aria-label', `${number} ${posters[index].title || ''}`);
        board.addEventListener('click', e => { e.preventDefault(); pickPoster(String(number)); });
      }
      return board;
    };
    if (plan) {
      nodes.push(planMap(plan, makeBoard));
    } else if (!config) {
      const flag = node('p', 'map-flag');
      flag.append(node('b', '', 'Draft map'), document.createTextNode(numbers.length ? ' Drawn in number order as an example. Actual positions will be announced.' : ' The real layout will appear once posters and positions are confirmed.'));
      nodes.push(flag);
    } else if (config.note) {
      nodes.push(node('p', 'map-flag', config.note));
    }
    if (!plan) areas.forEach(area => {
      const box = node('div', `map-area${area.entrance ? ` entrance-${area.entrance}` : ''}`);
      box.append(node('span', 'map-label', area.name || ''));
      const rows = node('div', 'map-rows');
      (area.rows || []).forEach(row => {
        const line = node('div', 'map-row');
        row.forEach(number => {
          line.append(makeBoard(number));
        });
        rows.append(line);
      });
      box.append(rows);
      if (area.entrance) box.append(node('span', 'map-entrance', 'ENTRANCE'));
      nodes.push(box);
    });
    const legend = node('p', 'map-legend');
    legend.append(node('span', 'is-saved', 'Saved'), node('span', 'is-match', 'Search match'));
    nodes.push(legend);
    body.replaceChildren(...nodes);
  }

  // 검색에 맞는 번호가 차례로 떠오르게 한다
  function popBoards(boards) {
    if (reducedMotion()) return;
    boards.forEach((board, i) => {
      board.style.setProperty('--i', Math.min(i, 17));
      board.classList.remove('is-pop');
      void board.offsetWidth;
      board.classList.add('is-pop');
    });
  }

  function updateMap(matches) {
    const fresh = [];
    document.querySelectorAll('.board').forEach(board => {
      const number = board.dataset.number;
      const index = list('posters').findIndex((item, i) => entryNumber(item, i) === number);
      board.classList.toggle('is-saved', index !== -1 && saved.has(entryId('posters', list('posters')[index], index)));
      if (matches && matches.has(number) && !board.classList.contains('is-match')) fresh.push(board);
      else if (!matches || !matches.has(number)) board.classList.remove('is-pop');
      board.classList.toggle('is-match', !!matches && matches.has(number));
      board.classList.toggle('is-dim', !!matches && !matches.has(number));
    });
    popBoards(fresh);
  }

  // 포스터 초록에서 "배치도에서 위치 보기"를 누르면 배치도의 해당 자리에서 물결이 퍼지고, 가까운 판부터 차례로 출렁인다
  let locateTimer;
  function ripple(board) {
    const area = board.closest('.map-area');
    const from = board.getBoundingClientRect(), base = area.getBoundingClientRect();
    const cx = from.left + from.width / 2, cy = from.top + from.height / 2;
    const ring = node('span', 'map-ripple');
    ring.setAttribute('aria-hidden', 'true');
    ring.style.left = `${cx - base.left - area.clientLeft}px`;
    ring.style.top = `${cy - base.top - area.clientTop}px`;
    ring.append(node('i'), node('i'), node('i'));
    area.append(ring);
    const boards = [...area.querySelectorAll('.board')].filter(el => el !== board);
    boards.forEach(el => {
      const r = el.getBoundingClientRect();
      const far = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
      if (el.animate) el.animate([{ transform: 'none' }, { transform: 'translateY(-5px) scale(1.06)', offset: .4 }, { transform: 'none' }], { duration: 460, delay: far * 2.6, easing: 'ease-out' });
    });
    setTimeout(() => ring.remove(), 3000);
  }
  function locateBoard(number) {
    const board = $(boardId(number));
    if (!board) { toast('No position on the map yet'); return; }
    $('poster-map').open = true;
    board.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
    document.querySelectorAll('.board.is-located').forEach(el => el.classList.remove('is-located'));
    document.querySelectorAll('.map-ripple').forEach(el => el.remove());
    clearTimeout(locateTimer);
    board.classList.add('is-located');
    if (!reducedMotion()) setTimeout(() => ripple(board), 450);   // 화면이 배치도로 옮겨 간 뒤에
    locateTimer = setTimeout(() => board.classList.remove('is-located'), 4200);
  }

  // 발표별 메모 (종이 프로그램북의 Note 페이지 대신). 이 기기의 브라우저에만 저장된다
  function memo(id) {
    const key = `bsss15-note-${id}`;
    const box = node('label', 'memo');
    const head = node('span', 'memo-head');
    head.append(node('b', '', 'MY NOTE'), node('small', 'memo-state', 'Saved on this device only'));
    const area = node('textarea');
    area.rows = 3;
    area.placeholder = 'Jot down notes or questions during the talk';
    try { area.value = localStorage.getItem(key) || ''; } catch (error) { /* 저장소를 쓸 수 없으면 빈 메모 */ }
    let timer;
    area.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          if (area.value.trim()) localStorage.setItem(key, area.value); else localStorage.removeItem(key);
          head.querySelector('.memo-state').textContent = 'Saved ✓';
        } catch (error) { head.querySelector('.memo-state').textContent = 'Cannot save in this browser'; }
      }, 400);
    });
    box.append(head, area);
    return box;
  }

  function renderSimple(targetId, entries, emptyText, emptyTitle) {
    const target = $(targetId);
    if (!entries.length) {
      target.replaceChildren(emptyTitle ? empty(emptyTitle, emptyText) : node('p', 'muted', emptyText));
      return;
    }
    // photo가 있는 항목(연구실 단체 사진)은 사진 카드로, 없는 항목은 예전처럼 한 줄 목록으로 보인다
    const ul = node('ul', 'simple-list' + (entries.some(item => item.photo) ? ' has-photos' : ''));
    let group;
    const shots = [];
    entries.forEach(item => {
      // group이 있으면 소속 기관별로 묶어 소제목을 단다 (In DGIST / In KBRI)
      if (item.group && item.group !== group) {
        group = item.group;
        ul.append(node('li', 'simple-group', group));
      }
      const li = node('li', item.photo ? 'has-photo' : '');
      const shot = item.photo ? shots.push(item) - 1 : -1;
      if (item.photo) {
        // 누르면 화면 안에서 크게 보여 준다. 새 탭으로 열기(Ctrl+클릭)는 원본 링크로 그대로 된다
        const a = node('a', 'simple-photo');
        a.href = item.photo; a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', `View larger photo: ${item.name || ''}`);
        a.addEventListener('click', e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || !$('lightbox').showModal) return;
          e.preventDefault();
          openLightbox(shots, shot, a);
        });
        const img = node('img');
        img.src = item.photo; img.alt = item.name || ''; img.loading = 'lazy'; img.decoding = 'async';
        a.append(img);
        li.append(a);
      }
      li.append(node('strong', '', item.name || ''));
      if (item.detail) li.append(node('span', '', item.detail));
      ul.append(li);
    });
    target.replaceChildren(ul);
  }

  // 사진 크게 보기: 누른 사진 자리에서 커지고, 옆으로 밀거나 화살표로 넘긴다
  const lightbox = { items: [], at: 0, ready: new Map() };
  // 사진을 미리 받아 풀어 둔다. 준비가 끝난 뒤에 바꿔야 빈 화면이 번쩍이지 않는다
  function preloadShot(at) {
    const { items, ready } = lightbox;
    const src = items[(at + items.length) % items.length].photo;
    if (!ready.has(src)) {
      const img = new Image();
      img.src = src;
      // 디코딩 신호가 늦는 기기에서도 다 받은 뒤 0.15초 안에는 넘어간다
      const loaded = new Promise(resolve => { img.onload = () => setTimeout(resolve, 150); img.onerror = resolve; });
      ready.set(src, { img, done: Promise.race([img.decode().catch(() => {}), loaded]) });
    }
    return ready.get(src).done;
  }
  function paintShot(fade) {
    const { items, at } = lightbox;
    const item = items[at];
    const img = $('lightbox-img');
    document.querySelectorAll('.lightbox-old').forEach(el => el.remove());
    if (fade && !reducedMotion() && img.animate) {
      // 이전 사진을 위에 겹쳐 두고 서서히 걷어 낸다
      const old = img.cloneNode();
      old.removeAttribute('id');
      old.alt = '';
      old.className = 'lightbox-old';
      img.after(old);
      old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).onfinish = () => old.remove();
    }
    img.src = item.photo; img.alt = item.name || '';
    $('lightbox-name').textContent = item.name || '';
    $('lightbox-detail').textContent = join(item.detail, String(item.group || '').replace(/^In /, ''));
    $('lightbox-count').textContent = `${at + 1} / ${items.length}`;
  }
  function showShot(at, step) {
    at = (at + lightbox.items.length) % lightbox.items.length;
    lightbox.at = at;
    const ready = preloadShot(at);
    if (step) ready.then(() => { if (lightbox.at === at) paintShot(true); });
    else paintShot(false);
    preloadShot(at + 1);
    preloadShot(at - 1);
  }
  function openLightbox(items, at, from) {
    lightbox.items = items;
    showShot(at, 0);
    $('lightbox').showModal();
    const img = $('lightbox-img');
    const a = from.getBoundingClientRect(), b = img.getBoundingClientRect();
    if (reducedMotion() || !img.animate || !b.width) return;
    img.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function setupLightbox() {
    const box = $('lightbox');
    const go = step => showShot(lightbox.at + step, step);
    $('lightbox-prev').addEventListener('click', () => go(-1));
    $('lightbox-next').addEventListener('click', () => go(1));
    $('lightbox-close').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
    let startX = null;
    const img = $('lightbox-img');
    img.addEventListener('pointerdown', e => { startX = e.clientX; });
    img.addEventListener('pointercancel', () => { startX = null; });
    addEventListener('pointerup', e => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
  }

  // 운영위원회: 분과별로 사진 + 이름 카드. members가 없는 항목은 예전처럼 이름 목록(detail)으로 보인다
  function renderCommittee() {
    const target = $('committee-content');
    const teams = list('committee');
    if (!teams.length) { target.replaceChildren(node('p', 'muted', 'Organizing committee coming soon.')); return; }
    const wrap = node('div', 'committee');
    teams.forEach(team => {
      const section = node('section', 'committee-team');
      section.append(node('h3', 'committee-name', team.name || ''));
      if (!Array.isArray(team.members)) {
        if (team.detail) section.append(node('p', 'muted', team.detail));
        wrap.append(section);
        return;
      }
      const grid = node('ul', 'committee-grid' + (team.members.length === 1 ? ' is-single' : ''));
      team.members.forEach(m => {
        const li = node('li', 'committee-member' + (m.role ? ' has-role' : ''));
        const frame = node('div', 'committee-photo');
        if (m.photo) {
          const img = node('img');
          img.src = m.photo; img.alt = m.name || ''; img.loading = 'lazy'; img.decoding = 'async';
          frame.append(img);
        }
        li.append(frame, node('strong', '', m.name || ''));
        if (m.role) li.append(node('span', 'committee-role', m.role));
        grid.append(li);
      });
      section.append(grid);
      wrap.append(section);
    });
    target.replaceChildren(wrap);
  }

  // 공지: 당일 변경 사항을 맨 위에 띄운다
  function renderNotices() {
    const target = $('notices');
    const items = list('notices');
    target.hidden = !items.length;
    target.replaceChildren(...items.map(item => {
      const box = node('div', 'notice');
      box.append(node('b', '', item.time ? `NOTICE · ${item.time}` : 'NOTICE'), node('strong', '', item.title || ''));
      if (item.detail) box.append(node('span', '', item.detail));
      return box;
    }));
  }

  // 시간표: "10:00–10:20" 또는 "10:00" 형식. 끝 시간이 없으면 다음 순서의 시작 시간까지로 본다
  const toMinutes = text => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(text || '').trim());
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  };
  function scheduleTimes(entries) {
    const parsed = entries.map(item => {
      const [start, end] = String(item.time || '').split(/\s*[–—~-]\s*/);
      return { start: toMinutes(start), end: toMinutes(end) };
    });
    parsed.forEach((t, i) => {
      if (t.end == null) t.end = parsed.slice(i + 1).find(n => n.start != null)?.start ?? (t.start != null ? t.start + 30 : null);
    });
    return parsed;
  }

  function currentTime() {
    const override = params.get('now'); // 확인용: ?now=2027-01-21T10:30
    const date = override ? new Date(override) : new Date();
    return isNaN(date) ? new Date() : date;
  }
  const localDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const duration = minutes => minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`;

  // 시간표 아이콘 (선 아이콘, currentColor)
  const ICON_PATHS = {
    registration: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M9 6V4h6v2"/><circle cx="8.5" cy="12" r="2"/><path d="M5.5 17c.6-1.8 1.7-2.6 3-2.6s2.4.8 3 2.6M14 11h4M14 14.5h4"/>',
    opening: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    closing: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    keynote: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    oral: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    rewarded: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/><path d="m12 6.5.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 8.6l2-.3z"/>',
    photo: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    lunch: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11"/>',
    poster: '<rect x="4" y="3" width="16" height="13" rx="1.5"/><path d="M8 21l4-5 4 5M8 8h8M8 11h5"/>',
    coffee: '<path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3c-.8 1 .8 2 0 3.5M12 3c-.8 1 .8 2 0 3.5"/>',
    flash: '<path d="M13 2 5 13.5h6L10 22l8-12h-6z"/>',
    award: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 4M17 6h2.5a2.5 2.5 0 0 1-2.6 4M12 14v4M8 21h8M9.5 18h5"/>',
    social: '<circle cx="12" cy="7.5" r="2.5"/><circle cx="5.5" cy="9.5" r="2"/><circle cx="18.5" cy="9.5" r="2"/><path d="M7.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5M2.5 18c0-2.3 1.3-4 3-4M21.5 18c0-2.3-1.3-4-3-4"/>',
    break: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'
  };
  ICON_PATHS.awards = ICON_PATHS.award;
  ICON_PATHS.posters = ICON_PATHS.poster;
  function icon(type) {
    const paths = ICON_PATHS[type];
    if (!paths) return null;
    const box = node('span', 'schedule-icon');
    box.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    return box;
  }
  // 쉬는 시간 성격의 순서는 옅게, 강연은 강조색으로 보여 준다 (점심·포스터 세션처럼 이어지는 내용이 있으면 옅게 하지 않는다)
  const QUIET = ['registration', 'photo', 'lunch', 'coffee', 'break'];
  const FEATURE = ['keynote', 'social'];

  function speakerBlock(item) {
    if (!item.speaker && !item.affiliation) return null;
    const box = node('span', 'schedule-speaker');
    if (item.speaker) box.append(node('strong', '', item.speaker));
    if (item.affiliation) box.append(node('small', '', item.affiliation));
    return box;
  }

  // 'Student Oral Presentation 1' → 'ORAL 1' (좁은 화면에서 제목이 보일 자리를 남긴다)
  function shortLabel(type, label) {
    const number = (String(label || '').match(/(\d+)\s*$/) || [])[1];
    return number && CHIP[type] ? `${CHIP[type]} ${number}` : label || '';
  }

  function renderSchedule() {
    const entries = list('schedule');
    const target = $('schedule-content');
    if (!entries.length) {
      target.replaceChildren(empty('Schedule coming soon', 'The confirmed program will appear here.'));
      return;
    }
    const root = node('ol', 'schedule-list');
    entries.forEach((item, i) => {
      const type = item.type || '';
      const row = node('li', `schedule-row type-${type}${QUIET.includes(type) && !item.ref ? ' is-quiet' : ''}${FEATURE.includes(type) ? ' is-feature' : ''}`);
      row.id = `schedule-row-${i}`;
      const [start, end] = String(item.time || '').split(/\s*[–—~-]\s*/);
      const time = node('span', 'schedule-time');
      time.append(node('b', '', start || 'TBA'));
      if (end) time.append(node('small', '', end));
      const mark = node('span', 'schedule-mark');
      const glyph = icon(type);
      if (glyph) mark.append(glyph);

      const info = node('div', 'schedule-info');
      const head = node('div', 'schedule-head');
      const titleText = item.title || 'To be announced';
      if (item.ref && !item.talks) {
        const a = node('a', 'schedule-title', titleText);
        a.href = `#${item.ref}`;
        // 기조강연은 강연 제목도 함께 보여 준다 (keynote 목록에서 가져오므로 제목은 한 곳만 고치면 된다)
        const lecture = type === 'keynote' && list('keynote').find((talk, k) => entryId('keynote', talk, k) === item.ref);
        if (lecture && lecture.title) {
          a.classList.add('has-topic');
          a.append(rich('span', 'schedule-topic', lecture.title));
        }
        head.append(a);
      } else {
        head.append(node('span', 'schedule-title', titleText));
      }
      const speaker = speakerBlock(item);
      if (speaker) head.append(speaker);
      info.append(head);
      if (item.location) info.append(node('span', 'schedule-meta', item.location));

      // 한 시간대에 여러 발표가 이어지는 경우 (Student Oral 1~3 등)
      if (Array.isArray(item.talks) && item.talks.length) {
        const talks = node('ol', 'schedule-talks');
        item.talks.forEach(talk => {
          const li = node('li');
          const link = node(talk.ref ? 'a' : 'div', 'schedule-talk');
          if (talk.ref) link.href = `#${talk.ref}`;
          const text = node('span', 'schedule-talk-text');
          text.append(node('small', '', shortLabel(type, talk.label)), rich('span', '', talk.title || 'Title to be announced'));
          link.append(text);
          const who = speakerBlock(talk);
          if (who) link.append(who);
          li.append(link);
          talks.append(li);
        });
        info.append(talks);
      }
      row.append(time, mark, info);
      root.append(row);
    });
    target.replaceChildren(root);
  }

  // 시간표의 세로선을 축삭처럼 써서, 스크롤하면 신호가 선을 따라 내려가고 닿은 아이콘이 반짝인다.
  // 지금 시각에 해당하는 순서(stopRow: 줄 번호)까지만 내려가 그 아이콘에 멈추고, 닿으면 그 줄이 빛난다(is-lit).
  // 다음 순서가 시작되면 멈추는 자리도 옮겨 간다. 행사일이 아니어도 시각만 보고 똑같이 멈추되,
  // 파란 칸(is-now)과 NOW 띠는 당일에만 나온다. 해당하는 순서가 없는 시각에는 끝까지 내려간다(당일 시작 전에는 첫 순서에서 기다린다)
  let stopRow = null, stopLit = false;
  let moveSignal = () => {};
  function setupSignal() {
    const host = $('schedule-content');
    const marks = [...host.querySelectorAll('.schedule-mark')];
    if (marks.length < 2 || reducedMotion()) return;
    const rows = marks.map(mark => mark.closest('.schedule-row'));
    const axon = node('div', 'axon');
    axon.setAttribute('aria-hidden', 'true');
    const fill = node('i', 'axon-fill'), spark = node('i', 'axon-spark');
    axon.append(fill, spark);
    host.append(axon);
    let at = 0, frame = 0, last = 0, lit = false;
    let mid = [], first = 0, length = 0;
    // 자리는 크기가 바뀔 때만 재고, 매 프레임에는 스크롤 위치 하나만 읽는다
    const measure = () => {
      const box = host.getBoundingClientRect();
      const boxes = marks.map(mark => mark.getBoundingClientRect());
      mid = boxes.map(b => b.top + b.height / 2 - box.top);
      first = mid[0];
      length = mid[mid.length - 1] - first;
      axon.style.left = `${boxes[0].left + boxes[0].width / 2 - box.left}px`;
      axon.style.top = `${first}px`;
      axon.style.height = `${length}px`;
    };
    const step = time => {
      frame = 0;
      const reach = innerHeight * .6 - host.getBoundingClientRect().top - first;
      const limit = stopRow === null ? length : mid[stopRow] - first;
      const goal = Math.max(0, Math.min(limit, reach));
      // 화면 주사율이나 끊긴 프레임과 상관없이 같은 빠르기로 따라간다
      const dt = last ? Math.min(64, Math.max(0, time - last)) : 16;
      at += (goal - at) * (1 - Math.exp(-dt / 95));
      if (Math.abs(goal - at) < .5) at = goal;
      // 멈춘 자리 근처에서 조금 스크롤해도 켜졌다 꺼졌다 하지 않게, 끌 때는 여유를 둔다
      lit = stopRow !== null && stopLit && at >= limit - (lit ? 24 : 2) && at <= limit + 2;
      fill.style.transform = `scaleY(${length ? at / length : 0})`;
      spark.style.transform = `translateY(${at}px)`;
      axon.classList.toggle('is-running', at > 0 && at < limit && !lit);
      marks.forEach((mark, i) => mark.classList.toggle('is-fired', at > 0 && at >= mid[i] - first - 2));
      rows.forEach((row, i) => row.classList.toggle('is-lit', lit && i === stopRow));
      last = at !== goal ? time : 0;
      if (at !== goal) request();
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(step); };
    measure();
    moveSignal = request;
    addEventListener('scroll', request, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); request(); }).observe(host);
    request();
  }

  // 당일: 시간표 강조 + 어느 위치에서나 보이는 NOW 띠
  function updateNow() {
    const entries = list('schedule');
    const rows = [...document.querySelectorAll('.schedule-row')];
    const banner = $('now-banner');
    const live = $('live');
    const now = currentTime();
    const today = !!event.date && localDate(now) === event.date;
    document.documentElement.classList.toggle('has-live', false);
    live.hidden = true;
    const minutes = now.getHours() * 60 + now.getMinutes();
    const times = scheduleTimes(entries);
    const running = times.findIndex((t, i) => rows[i] && t.start != null && t.start <= minutes && (t.end == null || minutes < t.end));
    stopRow = running === -1 ? null : running;
    stopLit = running !== -1;
    if (!today || !rows.length) { banner.hidden = true; moveSignal(); return; }
    let current = -1, next = -1;
    times.forEach((t, i) => {
      if (!rows[i]) return;
      rows[i].classList.remove('is-past', 'is-now', 'is-next');
      if (t.start == null) return;
      if (t.end != null && t.end <= minutes) rows[i].classList.add('is-past');
      else if (t.start <= minutes) { rows[i].classList.add('is-now'); current = i; }
      else if (next === -1) { rows[i].classList.add('is-next'); next = i; }
    });
    if (current === -1 && next !== -1) stopRow = next;
    moveSignal();
    const lines = [];
    const line = (label, i) => {
      const p = node('p');
      p.append(node('b', '', label), document.createTextNode(`${entries[i].time || ''}  ${entries[i].title || ''}`));
      return p;
    };
    if (current !== -1) lines.push(line('NOW', current));
    if (next !== -1) lines.push(line('NEXT', next));
    if (!lines.length) lines.push(node('p', '', minutes < (times[0]?.start ?? 0) ? 'The symposium starts soon.' : 'That is all for today. Thank you for joining us.'));
    banner.replaceChildren(...lines);
    banner.hidden = false;

    const shown = current !== -1 ? current : next;
    if (shown === -1) return;
    const t = times[shown];
    const isNow = shown === current;
    live.href = `#schedule-row-${shown}`;
    live.classList.toggle('is-next', !isNow);
    live.querySelector('b').textContent = isNow ? 'NOW' : 'NEXT';
    live.querySelector('.live-title').textContent = entries[shown].title || '';
    live.querySelector('.live-left').textContent = isNow ? `${duration(t.end - minutes)} left` : `in ${duration(t.start - minutes)}`;
    live.querySelector('.live-bar').style.transform = `scaleX(${isNow && t.end > t.start ? Math.min(1, (minutes - t.start) / (t.end - t.start)) : 0})`;
    live.hidden = false;
    document.documentElement.classList.add('has-live');
  }

  function fillEvent() {
    document.querySelectorAll('[data-event]').forEach(el => {
      const key = el.dataset.event;
      if (key === 'venueLines' && event.venue) {
        const [first, ...rest] = event.venue.replace(/,/g, '').split(/\s+/);
        el.replaceChildren(document.createTextNode(first), node('br'), document.createTextNode(rest.join(' ')));
      } else if (event[key]) {
        el.textContent = event[key]; el.hidden = false;
      }
    });
    const venue = event.venue || 'DGIST';
    const links = [
      ['Open map', event.mapUrl],
      ['Kakao Map', `https://map.kakao.com/?q=${encodeURIComponent('DGIST')}`],
      ['Naver Map', `https://map.naver.com/p/search/${encodeURIComponent('DGIST')}`]
    ].filter(([, href]) => href);
    $('map-links').replaceChildren(...links.map(([label, href]) => {
      const a = node('a', '', label);
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', `${label}: ${venue} (opens in new tab)`);
      return a;
    }));

    // 행사 전에는 D-day, 당일에는 TODAY
    const target = event.date && new Date(`${event.date}T00:00`);
    if (target && !isNaN(target)) {
      const now = currentTime();
      const days = Math.round((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
      if (days >= 0) {
        $('dday').hidden = false;
        $('dday').querySelector('dd').textContent = days === 0 ? 'TODAY' : `D-${days}`;
      }
    }
  }

  // 공유 링크: 지원되면 기기 공유 창, 아니면 주소 복사
  let toastTimer;
  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }
  async function shareLink(id, title) {
    const url = `${location.origin}${location.pathname}${id ? `#${id}` : ''}`;
    try {
      if (navigator.share) { await navigator.share({ title: title || '15th BSSS Program Book', url }); return; }
      await navigator.clipboard.writeText(url);
      toast('Link copied');
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      window.prompt('Copy this link', url);
    }
  }

  // #oral-01 같은 주소로 들어오면 해당 발표를 펼친다
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    let target = document.getElementById(id);
    if (!target && id.startsWith('poster-')) {
      savedOnly = false;
      picked = null;
      postersAll = true;
      $('poster-search').value = '';
      renderPosters();
      target = document.getElementById(id);
    }
    if (!target && id.startsWith('flash-')) {
      flashAll = true;
      renderTalks('flash');
      target = document.getElementById(id);
    }
    if (target && target.tagName === 'DETAILS') {
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }

  // 현재 보고 있는 섹션의 탭 강조: 상단 탭 바로 아래에 걸친 섹션을 현재 섹션으로 본다.
  // 바로가기를 누르면 이동이 끝날 때까지(사용자가 직접 스크롤하기 전까지) 누른 섹션을 유지한다.
  function watchSections() {
    const tabs = [...document.querySelectorAll('.tabs-inner a')];
    const byId = new Map(tabs.map(a => [a.getAttribute('href').slice(1), a]));
    const sections = [...byId.keys()].map(id => $(id)).filter(Boolean);
    const header = document.querySelector('.tabs');
    let chosen = null;
    let shown;

    const pick = () => {
      if (chosen) return chosen;
      const line = header.getBoundingClientRect().bottom + 90;
      let active = null;
      sections.forEach(s => { if (s.getBoundingClientRect().top <= line) active = s.id; });
      // 맨 아래까지 내려가 마지막 섹션이 위로 올라오지 못하는 경우
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = sections[sections.length - 1].id;
      return active;
    };
    const update = () => {
      const active = pick();
      if (active === shown) return;
      shown = active;
      tabs.forEach(a => a.removeAttribute('aria-current'));
      document.querySelectorAll('.sheet-links a').forEach(a => {
        if (active && a.getAttribute('href') === `#${active}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      const tab = active && byId.get(active);
      if (tab) {
        tab.setAttribute('aria-current', 'true');
        centerTab(tab);
      }
    };
    // 섹션이 바뀌면 바로 현재 탭을 가운데로 옮긴다. 빠르게 여러 섹션을 지날 때만 0.25초 간격으로 묶어 덜 출렁이게 한다
    let movedAt = 0, later;
    const centerTab = tab => {
      clearTimeout(later);
      const wait = 250 - (performance.now() - movedAt);
      if (wait > 0) { later = setTimeout(() => centerTab(tab), wait); return; }
      movedAt = performance.now();
      const bar = tab.parentElement;
      const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
      bar.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
    };

    document.querySelectorAll('.tabs-inner a, .sheet-links a').forEach(a => a.addEventListener('click', () => {
      const id = a.getAttribute('href').slice(1);
      chosen = byId.has(id) ? id : null;
      update();
    }));
    const release = () => { if (chosen) { chosen = null; update(); } };
    ['wheel', 'touchstart', 'keydown'].forEach(type => addEventListener(type, release, { passive: true }));

    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  // 첫 화면을 지나면 오른쪽 아래에 MENU·맨 위로 버튼을 띄운다
  function setupMenu() {
    const fab = $('fab');
    const menu = $('section-menu');
    new IntersectionObserver(([entry]) => fab.classList.toggle('show', !entry.isIntersecting))
      .observe(document.querySelector('.hero-art'));
    // 맨 위로 버튼은 위로 스크롤할 때만 보여 내용을 덜 가린다
    let lastY = scrollY;
    addEventListener('scroll', () => {
      const dy = scrollY - lastY;
      if (Math.abs(dy) < 6) return;
      lastY = scrollY;
      fab.classList.toggle('is-up', dy < 0);
    }, { passive: true });
    const close = () => { if (menu.open) menu.close(); };
    $('menu-open').addEventListener('click', () => {
      renderSavedList();
      if (typeof menu.showModal === 'function') menu.showModal(); else menu.setAttribute('open', '');
      (menu.querySelector('a[aria-current]') || menu.querySelector('a')).focus();
    });
    $('menu-close').addEventListener('click', close);
    menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) close(); });
    $('share-site').addEventListener('click', () => shareLink('', '15th BSSS Program Book'));
  }

  // MENU 안에 저장한 발표 모아 보기
  function renderSavedList() {
    const box = $('sheet-saved');
    const links = [];
    Object.keys(KINDS).forEach(kind => list(kind).forEach((item, index) => {
      const id = entryId(kind, item, index);
      if (!saved.has(id)) return;
      const a = node('a');
      a.href = `#${id}`;
      a.append(node('span', '', `${CHIP[kind]} ${entryNumber(item, index)}`));
      richInto(a, item.title || '');
      const li = node('li'); li.append(a); links.push(li);
    }));
    box.hidden = !links.length;
    box.querySelector('ul').replaceChildren(...links);
  }

  // 날짜 숫자가 슬롯처럼 굴러가다 제자리에 멈춘다. 화면 낭독기는 숨긴 원래 문장을 읽는다
  function rollDate() {
    const date = document.querySelector('.hero-date');
    if (!date || date.dataset.rolled) return;
    date.dataset.rolled = '1';
    const copy = date.cloneNode(true);
    copy.querySelectorAll('br').forEach(br => br.replaceWith(' '));
    const label = node('span', 'sr-only', copy.textContent.replace(/\s+/g, ' ').trim());
    const visual = node('span', 'date-visual');
    visual.setAttribute('aria-hidden', 'true');
    let order = 0;
    [...date.childNodes].forEach(child => {
      if (child.nodeType !== Node.TEXT_NODE) { if (!child.classList?.contains('sr-only')) visual.append(child); else child.remove(); return; }
      [...child.textContent].forEach(ch => {
        if (!/\d/.test(ch)) { visual.append(document.createTextNode(ch)); return; }
        const digit = Number(ch);
        const steps = 7 + order * 3;
        const roll = node('span', 'roll');
        roll.append(node('span', 'roll-size', ch));
        const strip = node('span', 'roll-strip');
        for (let k = steps; k >= 0; k--) strip.append(node('span', '', (digit - k + 100) % 10));
        strip.style.setProperty('--to', `${-steps}em`);
        strip.style.setProperty('--delay', `${0.55 + order * 0.08}s`);
        strip.style.setProperty('--dur', `${1.1 + order * 0.18}s`);
        roll.append(strip);
        visual.append(roll);
        order++;
      });
      child.remove();
    });
    date.replaceChildren(label, visual);
  }

  // 스크롤 진행 막대와 섹션 등장 효과
  function setupMotion() {
    const bar = $('progress');
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    const cards = document.querySelectorAll('.keynote-card');
    if (reducedMotion() || !('IntersectionObserver' in window)) { cards.forEach(card => card.classList.add('in')); return; }
    rollDate();

    // 기조강연 사진 둘레의 원, 연구실 사진: 화면에 들어올 때 한 번씩
    const once = new IntersectionObserver(items => items.forEach(item => {
      if (!item.isIntersecting) return;
      item.target.classList.add('in');
      once.unobserve(item.target);
    }), { threshold: .25 });
    cards.forEach(card => once.observe(card));
    document.querySelectorAll('.simple-list li.has-photo').forEach((li, i) => {
      li.style.setProperty('--i', i % 6);
      li.classList.add('photo-wait');
      once.observe(li);
    });

    // 첫 화면에서 스크롤하면 일러스트 부품이 흩어지고, 다시 올라오면 모인다.
    // 스크롤 위치를 그대로 따라가지 않고, 방향이 정해지는 순간 CSS 전환으로 끝까지 이어서 재생한다
    // (중간에 방향을 바꾸면 그 자리에서 자연스럽게 되돌아간다)
    const art = document.querySelector('.hero-art');
    const SCATTER_AT = 0.1;   // 내려갈 때: 일러스트 높이의 10%를 지나면 흩어지기 시작
    const GATHER_AT = 0.7;    // 올라올 때: 일러스트가 다시 보이는 구간(70%)에 들어오면 모이기 시작
    let lastY = scrollY;
    let artTicking = false;
    const artEnd = () => art.offsetTop + art.offsetHeight;
    const scatter = () => {
      artTicking = false;
      const y = scrollY;
      const dy = y - lastY;
      if (Math.abs(dy) < 2) return;   // iOS 바운스 등 미세한 흔들림 무시
      lastY = y;
      const p = y / artEnd();
      if (dy > 0 && p > SCATTER_AT) art.classList.add('is-scattered');
      else if (dy < 0 && p < GATHER_AT) art.classList.remove('is-scattered');
    };
    // 새로고침해서 이미 아래에 있으면 전환 없이 바로 흩어진 상태로 시작
    art.classList.toggle('is-scattered', scrollY / artEnd() > SCATTER_AT);
    requestAnimationFrame(() => requestAnimationFrame(() => art.classList.add('art-ready')));
    addEventListener('scroll', () => { if (!artTicking) { artTicking = true; requestAnimationFrame(scatter); } }, { passive: true });

    const targets = document.querySelectorAll('.section-head, .section .content, .info-list, .hero-intro');
    const observer = new IntersectionObserver(items => items.forEach(item => {
      if (!item.isIntersecting) return;
      item.target.classList.add('in');
      observer.unobserve(item.target);
    }), { rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  }

  // 행사 중 내용이 바뀌면 알려 준다 (data.js를 주기적으로 다시 확인)
  function watchUpdates() {
    if (params.has('demo') || location.protocol === 'file:') return;
    const snapshot = JSON.stringify(data);
    const check = async () => {
      if (document.hidden || !navigator.onLine) return;
      try {
        const response = await fetch('./data.js', { cache: 'no-store' });
        if (!response.ok) return;
        const scope = {};
        new Function('window', await response.text())(scope);
        if (scope.SYMPOSIUM && JSON.stringify(scope.SYMPOSIUM) !== snapshot) $('update-bar').hidden = false;
      } catch (error) { /* 연결이 불안정하면 다음 확인 때 다시 시도 */ }
    };
    setInterval(check, 3 * 60000);
    document.addEventListener('visibilitychange', check);
    $('update-reload').addEventListener('click', () => location.reload());
  }

  function start() {
    data = window.SYMPOSIUM || {};
    event = data.event || {};
    if (params.has('demo')) document.body.prepend(node('div', 'demo-flag', 'Demo data preview · not the real program'));
    else if (data.draft) document.body.prepend(node('div', 'demo-flag', data.draft));
    fillEvent();
    setupMenu();
    renderNotices();
    renderSchedule();
    updateNow();
    setInterval(updateNow, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateNow(); });
    ['keynote', 'oral', 'flash', 'rewarded'].forEach(renderTalks);
    renderSimple('laboratories-content', list('laboratories'), 'Participating laboratories coming soon.');
    renderCommittee();
    $('prizes').hidden = !list('prizes').length;
    renderSimple('prizes-content', list('prizes'), 'Prizes and events will appear here once decided.');
    $('poster-search').addEventListener('input', () => { picked = null; renderPosters(); });
    $('clear-search').addEventListener('click', () => {
      const typed = !picked;   // 배치도에서 고른 것을 지울 때는 휴대폰 자판을 띄우지 않는다
      picked = null;
      $('poster-search').value = '';
      renderPosters();
      if (typed) $('poster-search').focus();
    });
    $('saved-only').addEventListener('click', () => {
      if (picked) { picked = null; $('poster-search').value = ''; }
      savedOnly = !savedOnly;
      renderPosters();
    });
    renderPosterMap();
    renderPosters();
    watchSections();
    setupMotion();
    setupSignal();
    setupLightbox();
    $('poster-map').addEventListener('toggle', () => { if ($('poster-map').open) popBoards([...document.querySelectorAll('.board.is-match')]); });
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    addEventListener('offline', () => toast('You are offline · showing saved content'));
    watchUpdates();
    // 한 번 열어 두면 연결이 끊겨도 볼 수 있게 한다
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // 주소에 ?demo=1을 붙이면 예시 데이터로 모든 기능을 미리 볼 수 있다
  if (params.has('demo')) {
    const script = document.createElement('script');
    script.src = './data-demo.js';
    script.onload = script.onerror = start;
    document.head.append(script);
  } else {
    start();
  }
})();
