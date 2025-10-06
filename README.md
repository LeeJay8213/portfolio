# 포트폴리오 웹사이트

모던한 분위기의 개인 포트폴리오 웹사이트입니다. HTML, CSS, 바닐라 JS로 구현되었고, 반응형 디자인과 접근성을 고려했습니다.

## 미리보기 특징
- 히어로: 전체 화면 배경 이미지 + 헤드라인/서브텍스트/CTA 버튼
- 내비게이션: 스티키 헤더, 모바일 토글 메뉴
- 프로젝트: 카드형 레이아웃(3개 예시), 태그/액션 링크 포함
- 연락처: 기본 유효성 검사와 상태 메시지 출력
- 푸터: 현재 연도를 자동 표기

## 기술 스택
- HTML5, CSS3 (Flex/Grid, CSS 변수, 반응형)
- Vanilla JavaScript
- 폰트: Inter (Google Fonts)

## 파일 구조
```
.
├─ index.html     # 문서 구조(헤더/히어로/프로젝트/소개/연락/푸터)
├─ styles.css     # 전체 스타일(다크 테마, 반응형, 카드/그리드/폼)
└─ script.js      # 모바일 내비 토글, 스무스 스크롤, 폼 검증, 연도 자동화
```

## 실행 방법
### 1) 바로 열기
- 저장소를 클론/다운로드한 뒤 `index.html`을 브라우저로 열면 됩니다.

### 2) 로컬 서버로 실행(옵션)
일부 브라우저 보안 정책 회피나 상대경로 테스트에 유용합니다.
```bash
# Python 3
python -m http.server 5500
# 또는(Node.js 설치 시)
npx serve -l 5500
```
- 그 다음 `http://localhost:5500` 접속

## 커스터마이징 가이드
- 색상/테마: `styles.css`의 `:root` CSS 변수를 변경
- 히어로 배경: `styles.css`의 `.hero`의 `background-image` URL 교체
- 로고 텍스트: `index.html`의 `a.logo` 텍스트 변경
- 프로젝트 카드: `index.html`의 `.projects-grid` 내 `article.project-card` 복제/편집
- 폼 전송: 현재는 데모용(가짜 전송). 실제 서버 연동 시 `script.js`의 `setTimeout` 제거 후 `fetch` 사용

## 접근성/반응형
- 시맨틱 태그(`header`, `main`, `section`, `footer`) 사용
- 모바일 내비 토글에 `aria-expanded`, `aria-controls` 반영
- 반응형 브레이크포인트: 960px, 720px

## 배포(GitHub Pages)
1) 초기 커밋 및 원격 푸시
```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/<YOUR_ID>/<REPO_NAME>.git
git push -u origin main
```
2) Pages 설정
- 저장소에서 Settings → Pages 이동
- Build and deployment: `Deploy from a branch`
- Branch: `main` / 폴더: `/ (root)` 선택 후 Save
- 제공된 URL로 접속해 동작 확인

## 라이선스
- 개인 포트폴리오 용도로 자유롭게 수정/배포 가능. 외부 이미지/폰트의 라이선스는 각 제공처 정책을 따릅니다.

## 크레딧
- 폰트: Inter — Google Fonts
- 배경 이미지(예시): Unsplash

문의/개선 제안은 Issues로 남겨주세요. 감사합니다!
