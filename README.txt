BiteVoyage SUDOKU Master Premium V1.0 — 설치 안내

1. GitHub 신규 저장소: https://github.com/new
   Owner: yesafrica-byte / Repository: bitevoyage-sudoku / Public / Add README ON
2. GitHub_FULL.zip 압축을 해제합니다. ZIP 자체가 아닌 내부 파일을 업로드합니다.
   루트: https://github.com/yesafrica-byte/bitevoyage-sudoku/upload/main
   아이콘 폴더: https://github.com/yesafrica-byte/bitevoyage-sudoku/upload/main/icons
   icons 폴더가 없으면 https://github.com/yesafrica-byte/bitevoyage-sudoku/new/main 에서 icons/.gitkeep 생성 후 커밋.
   .nojekyll 파일이 숨김 처리되어 보이지 않으면 저장소 루트에 직접 만들어 커밋합니다.
3. Pages 설정: https://github.com/yesafrica-byte/bitevoyage-sudoku/settings/pages
   Deploy from a branch → main → / (root) → Save.
4. 배포 후 실제 URL 확인:
   https://yesafrica-byte.github.io/bitevoyage-sudoku/index.html
   https://yesafrica-byte.github.io/bitevoyage-sudoku/install.html
   https://yesafrica-byte.github.io/bitevoyage-sudoku/sudoku-rules.js
   https://yesafrica-byte.github.io/bitevoyage-sudoku/sudoku-worker.js
   https://yesafrica-byte.github.io/bitevoyage-sudoku/sudoku-app.js
   https://yesafrica-byte.github.io/bitevoyage-sudoku/sudoku-style.css
   https://yesafrica-byte.github.io/bitevoyage-sudoku/blogger-bridge.js
   https://yesafrica-byte.github.io/bitevoyage-sudoku/manifest.webmanifest
   https://yesafrica-byte.github.io/bitevoyage-sudoku/icons/icon-192.png
   https://yesafrica-byte.github.io/bitevoyage-sudoku/thumbnail.png
5. Blogger 새 글 → HTML 보기(<>) → Blogger_FULL.txt 전체 복사·붙여넣기.
   Copy_Helper.html에서 전체 복사 가능. 작성 모드로 바꾸지 않고 HTML 상태에서 저장/발행 권장.
   제목: 무료 온라인 스도쿠 게임｜클래식·미니·킬러 등 5종 두뇌 퍼즐
   맞춤 퍼머링크: online-sudoku-game-free-5-in-1
   예상 발행 주소: https://www.bitevoyage.com/2026/11/online-sudoku-game-free-5-in-1.html
   게임실: https://www.bitevoyage.com/2026/11/online-sudoku-game-free-5-in-1.html#sudoku-play
   검색 설명: 설치 없이 즐기는 무료 온라인 스도쿠 게임. 클래식, 미니 4×4·6×6, 대각선, 킬러, 직소, 유일해 검증, 매일 도전, 스마트 힌트와 홈 화면 설치.
   라벨: 스도쿠, 무료게임, 두뇌게임, 숫자퍼즐, 온라인게임
   발행 월이 달라지면 install.html의 게시글 링크만 실제 주소로 수정. 아이콘은 독립 게임실을 실행하므로 발행 월에 의존하지 않음.
   썸네일은 이미 연결. 교체하려면 THUMBNAIL SLOT img src를 변경.
6. 테스트 체크: 첫 문제 표시, 5가지 유형/6판형, 숫자 입력, 메모, 후보, 힌트, 되돌리기, 일일 도전, 새 게임/다시 시작 후 게임판 상단 이동, 광고 4개, 허브 링크, 홈 화면 설치.
   광고는 기존 client ca-pub-9524179834302691 / slot 1443087299, loader 1회 및 외부 bridge로 push 4회.
   독립 앱에는 광고 없음. Blogger 자동 광고가 켜져 있으면 추가 노출 가능.
7. 주의: 난이도는 단서 수 및 기초 논리 분석 기반으로 실제 대회 등급이 아님. 킬러는 일부 숫자 단서가 있는 혼합형.
   실제 외부 네트워크/localhost 접속이 환경 정책으로 차단되어 코드 직접 주입 Chromium·모의 저장소·모의 iframe 메시지·Node VM Worker 검증만 수행. 실배포/PWA/광고/실기기 확인 필요.
   기록은 브라우저별로 저장; iframe과 독립 실행판 저장이 분리될 수 있음. 오프라인은 SW 캐시 완료 조건.
