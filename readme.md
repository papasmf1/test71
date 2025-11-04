개발자 포트폴리오 템플릿

- 소개: 반응형(모바일 대응) 개발자 프로필/포트폴리오 템플릿입니다. 다크/라이트 테마 전환, 스무스 스크롤, 섹션 하이라이트, 스킬 바 애니메이션 등을 제공합니다.
- 기술: HTML, CSS, JavaScript (순수)

파일 구성
- index.html: 페이지 마크업과 섹션(히어로, 소개, 기술, 프로젝트, 연락)
- style.css: 테마 변수, 레이아웃, 애니메이션, 반응형 스타일
- script.js: 네비게이션, 스크롤/진행바, 스킬/섹션 애니메이션, 테마 토글

빠른 시작
1) 로컬에서 열기: index.html 파일을 브라우저로 열면 바로 확인할 수 있습니다.
2) VS Code 사용 시: Live Server 확장으로 index.html을 실행하면 자동 새로고침이 됩니다.

커스터마이즈 가이드
- 이름/타이틀: index.html → #home 섹션의 .hero-title, .hero-subtitle 수정
- 소개 내용/경력: index.html → #about 섹션의 텍스트와 통계 수치 수정
- 기술 스택: index.html → #skills 섹션의 기술명과 퍼센트(width 스타일) 조정
- 프로젝트 카드: index.html → #projects 섹션의 카드 제목/설명/기술/링크(GitHub, Live Demo) 수정
- 연락처/소셜: index.html → #contact 섹션의 이메일/전화/위치, 소셜 링크 href 교체
- 색상/브랜딩: style.css 상단 :root 변수 또는 [data-theme="light"] 오버라이드 값 변경

다크/라이트 테마
- 우측 하단 동그란 버튼으로 테마를 전환합니다.
- 선택한 테마는 localStorage에 저장되어 다음 방문에도 유지됩니다.
- 시스템 선호(light/dark)가 저장된 값이 없을 때 기본값으로 사용됩니다.

배포 방법 (GitHub Pages)
1) 이 폴더를 새 GitHub 저장소에 커밋/푸시
2) GitHub → Repository Settings → Pages → Branch: master/main, /root 선택 → Save
3) "Your site is live at" 주소로 접속(약 1분 내외 소요)

메타/SEO
- index.html <head>에 meta description과 theme-color가 포함되어 있습니다. 필요 시 내용을 수정하세요.

아이콘 라이선스
- Font Awesome CDN 사용. 상업적 사용 시 라이선스 정책을 확인하세요.

문의/피드백
- 이 템플릿에 기능을 더 원하시면 이슈로 요청하거나 직접 수정해 사용하세요!
