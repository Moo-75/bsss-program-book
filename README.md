# 15th BSSS 모바일 프로그램북

GitHub Pages에 배포할 수 있는 정적 웹사이트입니다. 별도의 설치나 빌드가 필요하지 않습니다. `index.html`, `styles.css`, `app.js`, `data.js`, `assets/`를 같은 상대 위치로 유지해 주세요.

디자인은 포스터 최종본(`2026_poster_draft_4`)을 따릅니다. 색(`#EEE2DF` 배경, `#0E5AAA` 코발트, `#82AFDD` 연파랑), BoonTook 글꼴, 왼쪽 BSSS 띠, 포스터 일러스트를 그대로 사용합니다.

## 현재 반영된 정보

- 행사 날짜: 2027년 1월 14일 (목) — 15회 최종 스케줄표 기준
- 장소: DGIST E7, L29 (최종 스케줄표와 일치)
- 시간표: **15회 최종 스케줄표 반영** (시간·순서·기조강연/Rewarded Talk 연사). 발표 제목·초록, 구두발표자, 포스터·연구실·위원회는 아직 **임시 데이터**(2025·2024 프로그램북 내용)입니다. 시상 부문 2개는 임의 항목입니다.
- "임시 데이터" 안내는 지웠습니다(2026-12-24). 다시 띄우려면 `data.js`에 `draft: "문구"` 줄을 넣으세요.

실제 정보로 바꿀 때는 확인된 내용만 입력하세요. 공개 저장소이므로 지난 발표자의 이름·초록이 지금도 공개되어 있다는 점에 유의하세요.

## 정보 입력 (`data.js`)

배열에 객체를 추가하면 페이지에 자동으로 표시됩니다. 모든 텍스트는 큰따옴표로 감싸고 각 항목은 쉼표로 구분합니다. 아래는 형식 예시이며 실제 행사가 아닙니다.

```js
window.SYMPOSIUM = {
  event: {
    date: "2027-01-14",              // 당일 '진행 중' 표시에 사용 (YYYY-MM-DD)
    dateLabel: "2027. 01. 14 (THU)",
    venue: "DGIST E7, L29",
    venueNote: "",                   // 오시는 길 안내 문구. 비워 두면 나오지 않음
    mapUrl: ""                       // 정확한 지도 링크가 있으면 입력
  },
  schedule: [
    // type: opening, keynote, oral, poster, flash, rewarded, award, break, closing
    // ref: 연결할 발표 id (예: "oral-01") 또는 섹션 id (예: "posters")
    { time: "10:00–10:50", type: "keynote", title: "Keynote Lecture", speaker: "연사 이름", location: "장소", ref: "keynote-01" }
  ],
  keynote:  [{ number: "01", title: "강연 제목", speaker: "연사", affiliation: "소속", time: "10:00", photo: "./assets/speakers/이름.jpg", bio: "소개", abstract: "초록", publications: ["논문 정보"] }],
  oral:     [{ number: "01", title: "발표 제목", speaker: "발표자", affiliation: "소속", time: "10:50", abstract: "초록" }],
  posters:  [{ number: "P01", title: "포스터 제목", speaker: "발표자", affiliation: "소속", abstract: "초록" }],
  // 시간표 한 칸에 발표가 여러 개면 talks로 묶는다 (Student Oral 1~3, Rewarded Talk 1·2 등)
  // { time: "11:10–11:55", type: "oral", title: "Student Oral Presentation", talks: [{ label: "Student Oral Presentation 1", ref: "oral-01", title: "제목", speaker: "이름", affiliation: "소속" }] }
  // type 아이콘: registration, opening, keynote, oral, photo, lunch, poster, coffee, flash, rewarded, award, closing, social, break
  // 발표 항목에 lang: "Korean"을 넣으면 "IN KOREAN" 표시
  prizes: [{ name: "Lucky Draw", detail: "참여 방법과 경품" }],   // INFO > 경품·이벤트
  // laboratories 항목에 group: "In DGIST" 처럼 넣으면 기관별 소제목으로 묶인다
  // 포스터 배치도(선택). 구역마다 rows에 실제 게시판 줄 순서대로 번호를 적는다. entrance: "bottom" 이면 아래쪽에 입구 표시
  posterMap: { note: "안내 문구(선택)", areas: [{ name: "E7 로비 A", rows: [["P01", "P02", "P03"], ["P04", "P05", "P06"]], entrance: "bottom" }] },
  flash:    [{ number: "01", title: "발표 제목", speaker: "발표자", affiliation: "소속" }],
  rewarded: [{ number: "01", title: "발표 제목", speaker: "발표자", affiliation: "소속", abstract: "초록" }],
  laboratories: [{ name: "연구실 이름", detail: "기관 및 책임교수" }],
  committee:    [{ name: "분과 이름", members: [{ name: "위원 이름", role: "Head", photo: "assets/committee/파일.webp" }] }]
};
```

- 비어 있는 배열(`[]`)은 "준비 중" 안내로 표시됩니다.
- 초록의 줄바꿈은 `\n`으로 넣습니다. `photo`, `bio`, `publications`, `references`(초록의 참고문헌 목록), `support`(연구비 지원 문구), `keywords`(키워드, 초록 아래에 표시)는 선택 항목입니다. 플래시 토크는 초록이 없으면 초록 칸을 두지 않습니다.
- *C. elegans* 기울임, Ca2+ 위첨자 같은 학술 표기는 `data.js`에는 보통 글자로 쓰고, `notation.js`의 규칙이 화면과 PDF에서 자동으로 입힙니다.
- 시간은 `"10:00–10:20"` 또는 `"10:00"` 형식으로 씁니다. 끝 시간이 없으면 다음 순서 시작까지로 계산합니다.

## 기능

- **당일 진행 표시**: `event.date`와 같은 날에는 시간표에 지금(NOW)·다음(NEXT) 순서가 표시됩니다. 미리 확인하려면 주소 뒤에 `?now=2027-01-14T10:30`을 붙이세요.
- **발표별 링크**: `주소#oral-01`, `#keynote-01`, `#poster-P01`, `#flash-01`, `#rewarded-01`로 들어오면 해당 초록이 펼쳐집니다. 각 초록의 "이 발표 링크 공유" 버튼으로 복사·공유할 수 있습니다.
- **포스터 검색**: 번호, 제목, 발표자, 소속 검색과 일치 부분 강조. 포스터가 없을 때는 검색창이 숨겨집니다.
- **공유 미리보기**: 카카오톡 등에 링크를 보내면 `assets/og-image.jpg`가 표시됩니다. 날짜나 디자인이 바뀌면 이 이미지도 바꿔야 합니다. 일부 메신저는 절대 주소를 요구하므로 Pages 주소가 정해지면 `index.html`의 `og:image`를 `https://.../assets/og-image.jpg`로 바꾸세요.

- **어디서나 보이는 NOW 띠**: 당일에는 상단 탭 아래에 지금 순서와 남은 시간이 항상 표시됩니다. 누르면 시간표의 해당 줄로 이동합니다.
- **저장(★)**: 발표·포스터 오른쪽의 별을 누르면 그 기기에 저장됩니다. 포스터는 "저장한 포스터"만 모아 볼 수 있고, MENU 아래에 저장 목록이 나옵니다.
- **공지**: `data.js`에 `notices: [{ time: "10:20", title: "제목", detail: "내용" }]`를 넣으면 맨 위에 파란 공지로 표시됩니다.
- **업데이트 알림**: 열어 둔 화면은 3분마다 `data.js`를 다시 확인하고, 바뀌었으면 "새로고침" 알림을 띄웁니다. (GitHub Pages 반영까지 최대 10분쯤 걸릴 수 있습니다.)
- **오프라인**: 한 번 연 뒤에는 연결이 끊겨도 열립니다(`sw.js`). 화면·데이터는 최신을 먼저 받고 3초 안에 안 오면 저장본을 씁니다. 이미지·글꼴 파일을 **같은 이름으로 교체**했다면 `sw.js`의 `CACHE` 이름(현재 `bsss15-v43`)을 올려 주세요.
- **홈 화면 추가**: `manifest.webmanifest`와 `assets/icon-*.png`.
- **예시 데이터 미리보기**: 주소 뒤에 `?demo=1`을 붙이면 `data-demo.js`의 가짜 데이터로 모든 기능을 볼 수 있습니다. 예: `?demo=1&now=2027-01-21T11:10`. 실제 방문자에게는 보이지 않습니다.
- **D-day**: 행사 전에는 첫 화면에 D-n, 당일에는 TODAY가 표시됩니다.
- **발표 메모**: 각 초록 아래 MY NOTE 칸에 적은 메모는 그 기기 브라우저에만 저장됩니다 (종이 프로그램북의 Note 페이지 대신).
- **포스터 배치도**: POSTER 섹션 맨 위. `posterMap.plan`이 있으면 실제 자리대로 그린 평면도를 보여 줍니다(프로그램북도 같은 값을 씁니다). 위쪽의 `stage`(강단)·`seats`(좌석)는 방향을 알려 주는 표시로, 줄 수와 크기는 실제와 다릅니다. `posterMap`이 없으면 "임시 배치도"로 표시됩니다(포스터가 있으면 번호 순서로 6개씩, 없으면 P01–P24 예시 자리). 자리를 누르면 그 포스터 초록이 열리고, 초록의 "배치도에서 위치 보기"를 누르면 배치도의 자리가 깜빡입니다. 검색 결과와 저장한 포스터도 배치도에 색으로 표시됩니다.

## 에셋

- `assets/art/*.webp`: 포스터 원본(`2027_poster_draft_4_2.ai`)에서 꺼낸 일러스트 부품(뇌 `brain`, 세포 `cell`, 망점 원 `halftone`, 막단백질 `membrane`, 점 3개 `dots`, 큰 연파랑 원 `bubble`, 작은 원 2개 `circles`). 포스터에 놓인 위치·회전·겹침 순서 그대로이며 PDF 프로그램북 표지(`build.js`의 `heroArt`)와 같은 좌표를 씁니다. 예전 부품(`astrocyte`, `ring`, `orbit`)은 쓰지 않습니다. 첫 화면에서 각자 조금씩 다르게 움직입니다. 위치는 `index.html`, 움직임은 `styles.css`의 `.art-*`에서 조정합니다.
- `assets/labs/*.webp`: 연구실 단체 사진(3:2), `assets/speakers/*.jpg`: 기조강연자 사진. `../output/programbook-2026/prepare_photos.py`로 만든다. `laboratories` 항목에 `photo: "assets/labs/이름.webp"`를 넣으면 사진 카드로 보인다.
- `assets/bsss-band*.webp`, `dgist-logo.png`: 포스터 PDF에서 추출한 그래픽
- `assets/BoonTook-Regular.woff`: 영문 표제 글꼴(SIL OFL, 라틴 문자만 남긴 subset). 본문은 Pretendard(jsDelivr CDN)로 표시됩니다. 화면 문구는 모두 영어입니다.

## 배포 (확정)

- 주소: **https://moo-75.github.io/bsss-program-book/**
- 저장소: https://github.com/Moo-75/bsss-program-book (공개, `main` 브랜치 루트에서 Pages 배포)
- QR 코드: `../output/qr/` (`bsss_qr_black.*` 인쇄용 기본, `bsss_qr_blue.*` 포스터 색). 오류 정정 H 등급.

수정은 `symposium-web/`에서 하고, `symposium-publish/`(저장소와 연결된 폴더)로 복사한 뒤 commit·push하면 1분 안팎으로 반영됩니다. **저장소 이름이나 계정을 바꾸면 주소가 바뀌어 이미 인쇄한 QR이 작동하지 않습니다.** 공개 저장소이므로 `data.js`에 넣은 내용은 누구나 볼 수 있습니다.
