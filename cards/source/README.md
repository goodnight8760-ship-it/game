# 그림자 왕좌 — 원본 소스

- `src/` : 게임 코드 (shell.html, art.js, paint.js, data.js, engine.js, ui.js, vfx.js)
- `gen/` : 카드·영웅·적 일러스트 (PNG)
- `bg/`  : 배경 이미지 (아레나 전장, 나무판, 흙바닥 텍스처)
- `build.py` : 위 파일들을 하나의 `index.html`로 묶음 (`python3 build.py` → 이 폴더의 index.html 생성, 필요: Pillow)
- `bgtex.py` : 나무판·흙바닥 텍스처 생성 (numpy, Pillow)
- `slice.py` : 그리드 이미지를 카드 그림으로 자르는 도구
- `sim.js`, `simbot.js` : 밸런스 시뮬레이션용 스크립트

빌드 후 생성된 `index.html`을 `cards/index.html`로 복사하면 배포본이 갱신됩니다.
