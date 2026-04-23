# 윈도우 설치 USB 가이드 (Window Install Guide)

초보자도 따라할 수 있는 한글 윈도우 11 설치 매뉴얼. Vite + React로 제작되었고 Vercel에서 호스팅하기 좋게 세팅되어 있습니다.

## 구성

- **홈** — 전체 과정 요약
- **1. 준비물** — USB, ISO, 백업, 최소 사양
- **2. USB 만들기** — Rufus로 부팅 USB 제작
- **3. BIOS 설정** — 제조사별 부팅 단축키와 UEFI/Secure Boot/TPM
- **4. 설치 과정** — 12단계 설치 화면 따라하기
- **5. 설치 후 설정** — 드라이버, 업데이트, 필수 앱
- **문제 해결** — 자주 묻는 오류와 해결법

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 프로덕션 빌드 (dist/)
npm run preview  # 빌드된 결과 미리보기
```

## Vercel 배포

1. GitHub 저장소 연결 후 `Import`
2. Framework Preset은 **Vite**로 자동 감지됨
3. Build Command: `npm run build`, Output Directory: `dist`
4. `vercel.json` 의 SPA rewrite가 포함되어 있어 새로고침해도 라우트가 유지됩니다

## 이미지 교체

일부 설치 화면은 `placehold.co` 자리표시자로 되어있습니다. 실제 캡처본으로 바꾸고 싶다면
`src/pages/*.jsx` 의 `<Figure src="..." />` 부분만 수정하세요.

## 라이선스

개인 학습 / 배포용. Microsoft Windows, Rufus, Ventoy는 각 제작사의 상표입니다.
