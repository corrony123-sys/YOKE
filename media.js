/*
  YOKE 웹사이트 · 미디어 경로
  ─────────────────────────────────────────────
  1) 파일을 assets 폴더에 넣습니다 (영문 소문자 · 공백 없는 이름 권장).
  2) 아래에서 해당 줄 맨 앞의 // 를 지우고, 파일 이름을 실제 이름에 맞춥니다.
  3) 저장한 뒤 브라우저에서 새로고침(F5)하면 빈칸이 이미지·영상으로 바뀝니다.
  · 이미지: jpg / png / webp / gif   · 영상: mp4 (자동 재생 · 소리 없음 · 반복)
  · 우선순위  P0 = 발표 전 필수 / P1 = 있으면 좋음 / P2 = 비면 전시 모드에서 숨김
  · 각 줄 끝 주석 = 칸 이름 · 비율 · 권장 크기
*/
window.YOKE_MEDIA={

  /* ===== Hero ===== */
  "film": "assets/brand-film.mp4",            // 브랜드 필름 16:9 · 1920×1080 · 15–30초 (없으면 KV 가로 3종이 교차 재생)  ← 메인 브랜딩 영상 (사용자 제공, 35초)

  /* ===== Concept (메인 발표 페이지) ===== */
  "gap-01": "assets/gap-01.jpg",              // P0 · Background 통계 01 이미지 · 브랜드마다 다른 사이즈 · 3:2 권장 · 1800×1200  ← Higgsfield 생성 이미지
  "gap-02": "assets/gap-02.jpg",              // P0 · Background 통계 02 이미지 · 품절, 다른 매장을 찾아 나섬 · 3:2 권장 · 1800×1200  ← Higgsfield 생성 이미지
  "gap-03": "assets/gap-03.jpg",              // P0 · Background 통계 03 이미지 · 좁은 피팅룸 · 대기 · 3:2 권장 · 1800×1200  ← Higgsfield 생성 이미지
  "as-01": "assets/as-01.jpg",               // P0 · As-is 페인 포인트 01 · 내 옷장을 모름 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "as-02": "assets/as-02.jpg",               // P0 · As-is 페인 포인트 02 · 추천이 내 옷과 안 맞음 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "as-03": "assets/as-03.jpg",               // P0 · As-is 페인 포인트 03 · 같은 사이즈 다른 핏 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "as-04": "assets/as-04.jpg",               // P0 · As-is 페인 포인트 04 · 품절 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "as-05": "assets/as-05.jpg",               // P0 · As-is 페인 포인트 05 · 좁은 피팅룸 · 대기 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "as-06": "assets/as-06.jpg",               // P0 · As-is 페인 포인트 06 · 주문 후 반품 · 3:4 · 1200×1600  ← Higgsfield 생성 이미지
  "ins-01": "assets/ins-01.jpg",             // P1 · Insight 가설 카드 H1 · Fragmented · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 생성 이미지
  "ins-02": "assets/ins-02.jpg",             // P1 · Insight 가설 카드 H2 · Unavailable · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 생성 이미지
  "ins-03": "assets/ins-03.jpg",             // P1 · Insight 가설 카드 H3 · Uncertain · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 생성 이미지
  "ins-04": "assets/ins-04.jpg",             // P1 · Insight 가설 카드 H4 · Disconnected · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 생성 이미지
  "part-01": "assets/part-01.jpg",            // P1 · Three parts 카드 01 · Home Smart Mirror · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 9:16
  "part-02": "assets/part-02.jpg",            // P1 · Three parts 카드 02 · YOKE AI + App · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 9:16
  "part-03": "assets/part-03.jpg",            // P1 · Three parts 카드 03 · Local Capsule · 3:4 · 1200×1600 (아래쪽에 글자가 얹힘)  ← Higgsfield 생성 이미지
  "dq-bg": "assets/dq-bg.mp4",               // P1 · Design Question 배경 (어둡게 깔림) · 16:9 · 1920×1080 · jpg / gif / mp4  ← Higgsfield 생성 영상
  "persona": "assets/persona.mp4",               // P0 · Scenario 01 시작 화면 · 화면 가득 · 주인공과 상황(옷장 앞 · 결혼식 초대장 등) · 16:9 · 1920×1080 · jpg / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-01": "assets/ui-01.mp4",               // P0 · Scene 01 왼쪽 · Interface 프로토타입 화면 녹화 · 거울 · 옷 촬영 → 인식 → 기록 · 1080×3898 그대로 (거울 전체 → 인터페이스 부분 자동 확대) · mp4 / gif  ← v69 프로토타입 · ▶ 01 Archive what you own (24초)
  "scene-01": "assets/scene-01.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 01 · 거울 앞에서 옷을 한 벌씩 촬영하는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-02": "assets/ui-02.mp4",               // P0 · Scene 02 왼쪽 · Interface 프로토타입 화면 녹화 · 거울 · 음성 요청 → 조건 대화 · 1080×3898 그대로 (거울 전체 → 인터페이스 부분 자동 확대) · mp4 / gif  ← v69 프로토타입 · ▶ 02 Ask for a look (26초)
  "scene-02": "assets/scene-02.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 02 · 거울에 말로 요청하는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-03": "assets/ui-03.mp4",               // P0 · Scene 03 왼쪽 · Interface 프로토타입 화면 녹화 · 거울 · 추천 재킷 + 아바타 착용 · 1080×3898 그대로 (거울 전체 → 인터페이스 부분 자동 확대) · mp4 / gif  ← v69 프로토타입 · ▶ 03 See it with your own clothes · 아바타 · 결혼식장 (17초)
  "scene-03": "assets/scene-03.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 03 · 추천 재킷을 아바타로 입혀 보는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-04": "assets/ui-04.mp4",               // P0 · Scene 04 왼쪽 · Interface 프로토타입 화면 녹화 · 앱 · 후보 3벌 → 피팅 요청 · 9:19.5 · 1179×2556 · mp4 / gif  ← v82 프로토타입 · S13 재킷 넘기기 → 캡슐 · 날짜 · 시간 → Request (19초)
  "scene-04": "assets/scene-04.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 04 · 앱으로 피팅을 요청하는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-05": "assets/ui-05.mp4",               // P0 · Scene 05 왼쪽 · Interface 프로토타입 화면 녹화 · 앱 · 요청 → 확정 알림 · 9:19.5 · 1179×2556 · mp4 / gif  ← v82 프로토타입 · S14 재고 없음 → Size L → 확정 (13초)
  "scene-05": "assets/scene-05.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 05 · 예약 확정 알림을 받는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-06": "assets/ui-06.mp4",               // P0 · Scene 06 왼쪽 · Interface 프로토타입 화면 녹화 · 앱 · 캡슐 QR 체크인 · 9:19.5 · 1179×2556 · mp4 / gif  ← v82 프로토타입 · S15 QR 체크인 (7초)
  "scene-06": "assets/scene-06.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 06 · 동네 캡슐에 QR로 체크인하는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-07": "assets/ui-07.mp4",               // P0 · Scene 07 왼쪽 · Interface 프로토타입 화면 녹화 · Retail Mirror · 실물 착용 비교 · 1080×3898 그대로 (거울 전체 → 인터페이스 부분 자동 확대) · mp4 / gif  ← v82 프로토타입 · Retail Mirror 실물 착용 · 핏 피드백 · 옷장 불러오기 (24초)
  "scene-07": "assets/scene-07.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 07 · 실물을 입고 Retail Mirror로 비교하는 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  "ui-08": "assets/ui-08.mp4",               // P0 · Scene 08 왼쪽 · Interface 프로토타입 화면 녹화 · 앱 · 구매한 옷이 옷장에 등록 · 9:19.5 · 1179×2556 · mp4 / gif  ← v82 프로토타입 · S18 Add to Wardrobe (7초)
  "scene-08": "assets/scene-08.mp4",             // P0 · IMAGE · GIF · VIDEO · Scene 08 · 산 재킷이 옷장에 등록된 모습 · 오른쪽 In use · 칸 가득 · 1:1 권장 1440×1440 (16:9 · 4:5 가능, 잘림) · jpg / gif / mp4 · AI 생성 인물  ← Higgsfield 생성 영상
  /* KV 01–03은 이제 코드로 그려져 자동으로 움직입니다(Three values 카드 · 장 표지 · Branding · 거울 목업). 아래 세 줄은 선택 사항:
     Hero에 브랜드 필름이 없을 때 이미지 KV를 교차 재생하고 싶을 때만 채우세요. */
  // "kv-01-h": "assets/kv-01-h.jpg",               // 선택 · Hero 교차 재생 · KV 01 Accumulating Dots · 가로 라이트 · 16:9 · 2400×1350
  // "kv-02-h": "assets/kv-02-h.jpg",               // 선택 · Hero 교차 재생 · KV 02 Overlapping Rings · 가로 라이트 · 16:9 · 2400×1350
  // "kv-03-h": "assets/kv-03-h.jpg",               // 선택 · Hero 교차 재생 · KV 03 Revealing Layers · 가로 라이트 · 16:9 · 2400×1350
  "mirror-archive": "assets/mirror-archive-c-d.mp4", // P0 · GIF · Archive · Capture → Review → Archived (프로토타입 녹화) · 16:9 · 1920×1080 · mp4 loop · ≤20MB  ← 가운데 크롭
  "mirror-render": "assets/mirror-render.jpg",   // P0 · IMAGE · Home Smart Mirror — product render · 4:5 · 1600×2000 · 410×1480mm 거울 + 받침  ← 사용자 KeyShot 렌더 (4:5 크롭)
  "m01": "assets/m01.jpg",                       // P1 · IMAGE · M01 Welcome · 1080×3898  ← v69 프로토타입 · M01 Welcome
  "m02": "assets/m02.jpg",                       // P1 · IMAGE · M02 Connect · 1080×3898  ← v69 프로토타입 · M02 Connect
  "m06": "assets/m06.jpg",                       // P1 · IMAGE · M06 Home · 1080×3898  ← v69 프로토타입 · M06 Home
  "m07": "assets/m07.jpg",                       // P1 · IMAGE · M07 Archive · 1080×3898  ← v69 프로토타입 · M07-C Review
  "app-wardrobe": "assets/app-wardrobe.jpg",     // P2 · IMAGE · App · Wardrobe · 9:19.5 · 1179×2556  ← v82 프로토타입 · S18 Purchased
  "mirror-film": "assets/mirror-film.mp4",       // P2 · VIDEO · Mirror in use — product film · 16:9 · 1920×1080 · mp4  ← Higgsfield 생성 영상
  "mirror-recommend": "assets/mirror-recommend-c-w.mp4",// P0 · GIF · Mirror · 요청 → 추천 → 아바타 (프로토타입 녹화) · 16:9 · 1920×1080 · mp4 loop · ≤20MB  ← 가운데 크롭
  "app-flow": "assets/app-flow.mp4",             // P0 · GIF · App · Request Fitting → Reservation (화면 녹화) · 9:19.5 · 1179×2556 · mp4 loop  ← v82 프로토타입 · Scene 04 + 05 (32초)
  "capsule-render": "assets/capsule-render.jpg", // P0 · IMAGE · Local Capsule — space render · 2:1 · 2400×1200  ← Higgsfield 생성 이미지
  "cap-2": "assets/cap-2-c-w.mp4",                  // P1 · GIF · Retail Mirror · 실물 착용 비교 (프로토타입 녹화) · 16:9 · 1920×1080 · mp4 loop  ← 가운데 크롭
  "cap-1": "assets/cap-1.jpg",                   // P2 · IMAGE · Check-in · 4:3 · 1600×1200  ← Higgsfield 생성 이미지
  "cap-3": "assets/cap-3.jpg",                   // P2 · IMAGE · Fitting room · 4:3 · 1600×1200  ← Higgsfield 생성 이미지
  "ap-mirror": "assets/ap-mirror.jpg",           // P1 · IMAGE · Application · Mirror UI · 4:5 · 1600×2000  ← v69 프로토타입 · S07 Jackets for you 부분
  "ap-app": "assets/ap-app.jpg",                 // P1 · IMAGE · Application · App UI · 4:5 · 1600×2000  ← v82 프로토타입 · S13 · S14 폰 2대
  "ap-space": "assets/ap-space.jpg",             // P1 · IMAGE · Application · Capsule signage · 4:5 · 1600×2000  ← Higgsfield 생성 이미지 (로고 참조)
  "outcome-film": "assets/brand-film-2026.mp4",     // P1 · VIDEO · Final scenario film — Home → App → Capsule · 16:9 · 1920×1080 · mp4 · 1–2 min  ← Scene 영상 편집 · 43초
  /* ===== Process 페이지 ===== */
  // "p-r1": "assets/p-r1.jpg",                     // IMAGE · Secondary research board · 4:3
  // "p-r2": "assets/p-r2.jpg",                     // IMAGE · Interview notes · 4:3
  // "p-r3": "assets/p-r3.jpg",                     // IMAGE · Persona · 4:3
  // "p-define": "assets/p-define.jpg",             // IMAGE · Problem framing · Opportunity map · 2:1
  // "p-flow": "assets/p-flow.jpg",                 // IMAGE · User flow · Mirror onboarding · 4:3
  // "p-ia": "assets/p-ia.jpg",                     // IMAGE · App IA · 4:3
  // "p-w1": "assets/p-w1.jpg",                     // IMAGE · M01
  // "p-w2": "assets/p-w2.jpg",                     // IMAGE · M02
  // "p-w3": "assets/p-w3.jpg",                     // IMAGE · M03
  // "p-w4": "assets/p-w4.jpg",                     // IMAGE · M04
  // "p-w5": "assets/p-w5.jpg",                     // IMAGE · M05
  // "p-w6": "assets/p-w6.jpg",                     // IMAGE · M06
  "p-proto": "assets/p-proto.mp4",               // VIDEO · Prototype walkthrough (screen recording) · 16:9 · mp4  ← v69 프로토타입 · Scene 01 · 02 · 03 (v69) + 07 (v82)
  /* ===== Profile 페이지 ===== */
  "portrait": "assets/portrait.jpg",             // IMAGE · Portrait · 3:4

  /* ===== Archive 페이지 (arc-0 ~ arc-15) ===== */
  "arc-0": "assets/arc-0.jpg",                   // Product · IMAGE · Home Smart Mirror — product render · 4:5  ← KeyShot 렌더
  "arc-1": "assets/arc-1.mp4",                   // Product · GIF · Mirror in use · 4:5  ← mirror-film 4:5 크롭
  "arc-2": "assets/arc-2.jpg",                   // Product · IMAGE · Mirror frame material · 4:5  ← Higgsfield 생성 이미지
  "arc-3": "assets/arc-3.jpg",                   // Space · IMAGE · Local Capsule — fitting zone · 4:5  ← Higgsfield 생성 이미지
  "arc-4": "assets/arc-4.mp4",                   // Space · GIF · Retail Mirror scene · 4:5  ← Scene 07 영상 크롭
  "arc-5": "assets/arc-5.jpg",                   // Space · IMAGE · Capsule floor plan · 4:5  ← Higgsfield 생성 이미지 · 평면 개념도
  "arc-6": "assets/arc-6.jpg",                   // Screen · IMAGE · M01 Welcome · 4:5  ← v69 프로토타입 · M01 Welcome 부분
  "arc-7": "assets/arc-7.jpg",                   // Screen · IMAGE · App · Wardrobe · 4:5  ← v82 프로토타입 · S18 폰
  "arc-8": "assets/arc-8.mp4",                   // Screen · GIF · App · Request Fitting · 4:5  ← v82 프로토타입 · Request a fitting 4:5
  // "arc-9": "assets/arc-9.jpg",                   // Branding · IMAGE · Key visual · 4:5
  // "arc-10": "assets/arc-10.mp4",                 // Branding · GIF · Pixel Density study · 4:5
  // "arc-11": "assets/arc-11.jpg",                 // Branding · IMAGE · Specimen board · 4:5
  // "arc-12": "assets/arc-12.jpg",                 // Process · IMAGE · Interview notes · 4:5
  // "arc-13": "assets/arc-13.jpg",                 // Process · IMAGE · Sketches · 4:5
  // "arc-14": "assets/arc-14.jpg",                 // Process · IMAGE · Wireframes · 4:5
  // "arc-15": "assets/arc-15.mp4",                 // Process · VIDEO · Prototype walkthrough · 4:5

  "lb-6": "assets/arc-6.jpg",               // Archive 확대 보기 · M01
  "lb-7": "assets/arc-7.jpg",               // Archive 확대 보기 · App  ← v82 프로토타입 · Archive 확대 · App
  "lb-8": "assets/arc-8.mp4",               // Archive 확대 보기 · Request Fitting  ← v82 프로토타입 · Archive 확대 · Request a fitting
  "lb-0": "assets/arc-0.jpg",               // Archive 확대
  "lb-2": "assets/arc-2.jpg",               // Archive 확대
  "lb-3": "assets/arc-3.jpg",               // Archive 확대
  "lb-4": "assets/arc-4.mp4",               // Archive 확대
  "lb-5": "assets/arc-5.jpg",               // Archive 확대
  "lb-1": "assets/arc-1.mp4",               // Archive 확대
  "ab-1a": "assets/ab-1a.jpg",               // Higgsfield · As-is 01
  "ab-1b": "assets/ab-1b.jpg",               // Higgsfield · To-be 01
  "ab-2a": "assets/ab-2a.jpg",               // Higgsfield · As-is 02
  "ab-2b": "assets/ab-2b.jpg",               // Higgsfield · To-be 02
  "ab-3a": "assets/ins-04.jpg",               // Higgsfield · As-is 03  ← 재사용 · As-is K4
  "ab-3b": "assets/ab-3b.jpg",               // Higgsfield · To-be 03
  "fs-01": "assets/scene-02.mp4",               // Scene 02 재사용
  "fs-02": "assets/scene-03.mp4",               // Scene 03 재사용
  "fs-03": "assets/scene-04.mp4",               // Scene 04 재사용
  "cv-01": "assets/scene-06.mp4",               // Scene 06 재사용
  "cv-03": "assets/scene-07.mp4",               // Scene 07 재사용
  "cx-bg": "assets/cx-bg.mp4",               // Higgsfield 배경 영상
  "wm-01": "assets/wm-01.jpg",               // Higgsfield
  "wm-02": "assets/wm-02.jpg",               // Higgsfield
  "wm-03": "assets/wm-03.jpg",               // Higgsfield
  "cv-04": "assets/cv-04.jpg",               // Higgsfield
  "bh-u1": "assets/bh-u1.jpg",               // Higgsfield
  "bh-u2": "assets/bh-u2.jpg",               // Higgsfield
  "bh-u3": "assets/bh-u3.jpg",               // Higgsfield
  "bh-u4": "assets/bh-u4.jpg",               // Higgsfield
  "bh-u5": "assets/bh-u5.jpg",               // Higgsfield  ← Higgsfield
  "bh-b1": "assets/bh-b1.jpg",               // Higgsfield
  "bh-b2": "assets/bh-b2.jpg",               // Higgsfield
  "bh-b3": "assets/bh-b3.jpg",               // Higgsfield
  "bh-b4": "assets/bh-b4.jpg",               // Higgsfield
  "bh-b5": "assets/bh-b5.jpg",               // Higgsfield
  "cv-02": "assets/cv-02.jpg",               // Higgsfield
  "dm-01": "assets/dm-01.jpg",               // Higgsfield
  "dm-02": "assets/dm-02.jpg",               // Higgsfield
  "dm-03": "assets/dm-03.jpg",               // Higgsfield
  "dm-04": "assets/dm-04.jpg",               // Higgsfield
  "st-01": "assets/st-01.jpg",               // Higgsfield
  "intro-bg": "assets/intro-bg.mp4",               // Higgsfield 인트로 영상
  "ab-4a": "assets/as-03.jpg",               // 재사용 · As-is K2
  "ab-4b": "assets/wm-01.jpg",               // 재사용 · To-be K2
  "part-04": "assets/arc-4.mp4",               // 재사용 · S4 Connected
  "ai-home": "assets/scene-02.mp4",               // 재사용 · AI at home
  "ai-store": "assets/scene-07.mp4",               // 재사용 · AI in store

  /* ===== Branding · 목업 (GPT로 만든 이미지를 assets에 넣고 // 를 지우세요) ===== */
  "mk-tag-front": "assets/mk-tag-front.jpg",   // P1 · 09.1 Tag & label · Hang tag · front · 2:3 · Symbol · 회색 울 재킷에 달린 50×90mm 무광 오프화이트 택, 가운데 심볼, 은색 아일릿
  "mk-tag-back": "assets/mk-tag-back.jpg",   // P1 · 09.1 Tag & label · Hang tag · back · 2:3 · Logo · info · QR · 택 뒷면: 메인 로고, 상품명 · 사이즈(원 안 숫자) · 가격 · QR
  "mk-label": "assets/mk-label.jpg",   // P1 · 09.1 Tag & label · Woven neck label · 3:2 · Basic logo (ring o) · 셔츠 목 안쪽에 박음질된 Mist White 직조 라벨
  "mk-care": "assets/mk-care.jpg",   // P1 · 09.1 Tag & label · Care label · size tab · 3:2 · Circled numerals · 세탁 라벨과 사이즈 탭, 원 안 숫자 ④
  "mk-card": "assets/mk-card.jpg",   // P1 · 09.2 Paper · Business card · 3:2 · Logo / Symbol · 앞면 로고 · 뒷면 심볼, 90×50mm, 두꺼운 무광지, 대리석 위
  "mk-pass": "assets/mk-pass.jpg",   // P1 · 09.2 Paper · Fitting pass · QR card · 3:2 · Lettering · QR · “prepared.” 레터링과 QR이 있는 피팅 예약 카드
  "mk-receipt": "assets/mk-receipt.jpg",   // P1 · 09.2 Paper · Receipt · 2:3 · Basic logo · pictograms · 좁은 감열지 영수증, 상단 로고, 하단 “Style comes to you.”
  "mk-fascia": "assets/mk-fascia.jpg",   // P1 · 09.3 Store & signage · YOKE Capsule storefront · 16:9 · Main logo · 동네 상가 1층의 작은 캡슐, 유리 파사드, 백릿 메인 로고, 저녁
  "mk-blade": "assets/mk-blade.jpg",   // P1 · 09.3 Store & signage · Projecting blade sign · 4:5 · Symbol · 벽에 수직으로 달린 원형 돌출 간판, 심볼, 흐린 하늘
  "mk-door": "assets/mk-door.jpg",   // P1 · 09.3 Store & signage · Fitting room numbers · 4:5 · Circled numerals · 피팅룸 문의 원 안 숫자 ①②③, 매트 알루미늄
  "mk-way": "assets/mk-way.jpg",   // P1 · 09.3 Store & signage · Wayfinding · 16:9 · Pictograms · 체크인 → 피팅 → 퇴장 안내 사인, 픽토그램 + 레터링
  "mk-bag": "assets/mk-bag.jpg",   // P1 · 09.4 Packaging · Shopping bag · 4:5 · Main logo + seal sticker · Fog Blue 종이 쇼핑백, 앞면 메인 로고, 심볼 봉인 스티커
  "mk-tissue": "assets/mk-tissue.jpg",   // P1 · 09.4 Packaging · Tissue paper · sticker · 4:5 · Lettering pattern · Symbol · 반투명 화이트 티슈에 yoke type 패턴, 심볼 원형 스티커
  "mk-box": "assets/mk-box.jpg",   // P1 · 09.4 Packaging · Delivery box · tape · 4:5 · Logo · pictograms · 무광 화이트 박스, Deep Charcoal 테이프에 로고 반복
  // "mk-apron": "assets/mk-apron.jpg",   // P1 · 09.5 People & fixtures · Staff apron · name badge · 4:5 · Logo · lettering · 차콜 리넨 앞치마와 원형 이름 배지
  "mk-hanger": "assets/mk-hanger.jpg",   // P1 · 09.5 People & fixtures · Hanger · 16:9 · Basic logo (engraved) · 레일에 걸린 매트 화이트 옷걸이, 로고 음각
  "mk-mirror": "assets/mk-mirror.jpg",   // P1 · 09.5 People & fixtures · Retail Smart Mirror · 4:5 · Symbol · UI · 피팅룸의 전신 스마트 미러, 하단에 심볼과 UI
  // "mk-splash": "assets/mk-splash.jpg",   // P1 · 09.6 Digital · App splash · 9:16 · Symbol on gradient · 휴대폰의 앱 첫 화면, Fog → Point Blue 그라데이션 위 심볼
  // "mk-mirrorui": "assets/mk-mirrorui.jpg",   // P1 · 09.6 Digital · Home mirror UI · 9:16 · Logo · pictograms · 침실 전신 거울에 뜬 YOKE 홈 화면
  // "mk-web": "assets/mk-web.jpg",   // P1 · 09.6 Digital · Website on laptop · 16:10 · Logo · KV · 노트북 화면의 YOKE 웹사이트, 키 비주얼
};
