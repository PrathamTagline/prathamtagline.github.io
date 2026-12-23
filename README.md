# 바이올리니스트 김미리 — 연구 아카이브 (정적 사이트)

빌드 도구 없이 그대로 배포할 수 있는 정적 HTML 사이트입니다.

- 공개 주소: https://violinist-miri.github.io (GitHub Pages 개인 사이트, 저장소 `violinist-miri.github.io` / `main` / 루트)
- `canonical` · `og:url` · `og:image` · JSON-LD의 `image`·`url`·`@id` · `llms.txt` · `robots.txt` · `sitemap.xml` 은 모두 이 주소 기준의 절대 URL로 맞춰져 있습니다.

## 구성

- `index.html` — 아카이브 홈 (No. 01 · No. 02 · No. 03 카드, **저서** — 부크크·Amazon KDP 책 링크, 소개)
- `papers/shoulder-rest-biomechanics-v1.html` — No. 01 정식 리포트 v1.0 (목차, 인용 복사, PDF 인쇄, 4.5 저자의 관점)
- `guides/shoulder-rest-easy-guide.html` — No. 01 쉬운 해설 (용어 풀이 카드, 핵심 수치 박스, 현실 체크 4가지, 저자 김미리의 생각)
- `papers/shoulder-rest-acoustics-v1.html` — No. 02 정식 리포트 v1.0 (음향·공명·감쇠·음색, 4.6 저자의 관점)
- `guides/shoulder-rest-acoustics-easy-guide.html` — No. 02 쉬운 해설 (용어 풀이 카드, 핵심 수치 박스, 현장 체크리스트 5가지, 세 가지 원칙, 저자 김미리의 생각)
- `papers/fingertip-acupoints-cognition-v1.html` — No. 03 정식 리포트 v1.0 (손가락 끝 혈자리·운지·대뇌 가소성·치매 위험, 표 1~10, 주석 8개, 참고문헌 87편, 부록 A)
- `guides/fingertip-acupoints-cognition-easy-guide.html` — No. 03 쉬운 해설 (용어 풀이 카드, 핵심 수치 박스, 확인된 것과 모르는 것, 저자 김미리의 생각, 부록)
- `assets/style.css`, `assets/site.js`, `assets/favicon.svg`
- `assets/miri-profile.jpg` — 바이올리니스트 김미리 흑백 포트레이트(1000×1480, 웹용 리사이즈), `assets/miri-profile-thumb.jpg` — 글 하단 저자 박스용 썸네일
- `llms.txt`, `robots.txt`, `sitemap.xml`
- 모든 페이지에 `ScholarlyArticle` / `Article` / `WebSite` + `Person` JSON-LD 구조화 데이터 포함

## 로컬 미리보기

```bash
cd work/miri-research-archive
python3 -m http.server 8000
# http://localhost:8000/
```

## 배포 (아직 push 전)

1. 사업용 계정과 분리된 개인 GitHub 계정 `violinist-miri`의 `violinist-miri.github.io` 저장소를 만들고, 이 폴더 내용을 그대로 올립니다.

   ```bash
   cd work/miri-research-archive
   git init -b main
   git add .
   git commit -m "Add research archive v1.0"
   git remote add origin https://github.com/violinist-miri/violinist-miri.github.io.git
   git push -u origin main
   ```

2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/(root)`로 저장합니다.
3. 잠시 뒤 https://violinist-miri.github.io/ 에서 열립니다.
4. 모든 내부 링크는 상대 경로여서 루트 배포에서도 그대로 동작합니다.

### 배포 후 할 일

- Google Search Console·Bing Webmaster Tools 에 사이트를 등록하고 `https://violinist-miri.github.io/sitemap.xml` 을 제출합니다.

## 새 글 추가

1. `papers/` 또는 `guides/` 에 새 HTML 페이지를 추가합니다.
2. `index.html` 의 `<article class="entry">` 블록을 복사해 번호(No. 0X)·제목·요약·핵심 수치·링크를 바꿉니다.
3. `llms.txt` 의 "주요 문서" 목록에 한 줄 추가합니다.
4. `sitemap.xml` 에 새 URL을 추가합니다.

원본 마크다운(`docs/`)에서 다시 만들려면 `python3 work/miri-research-archive-build/build_site.py`
