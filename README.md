# 김용덕 | 자기소개 포트폴리오

순수 HTML, CSS, JavaScript만으로 만든 반응형 자기소개 웹페이지입니다. 외부 라이브러리 없이, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것이 목표입니다.

- 배포 URL: https://yong05610.github.io/AA1-1/
- GitHub 저장소: https://github.com/yong05610/AA1-1

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱: Hero 화면](images/screenshot-desktop.png) | ![모바일: About 화면](images/screenshot-mobile.png) | ![다크 모드: Hero 화면](images/screenshot-dark.png) |

### 더 보기

| Projects (GitHub API 카드) | Contact (문의 폼) | 다크 모드 Projects |
| --- | --- | --- |
| ![데스크톱: Skills와 Projects 카드 목록](images/screenshot-desktop-projects.png) | ![데스크톱: Contact 문의 폼](images/screenshot-desktop-contact.png) | ![다크 모드: Skills와 Projects 카드 목록](images/screenshot-dark-projects.png) |

## 사용 기술
- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (`const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`forEach`, `fetch`, `async/await`, `IntersectionObserver`, `localStorage`)
- GitHub REST API, GitHub Pages (배포)

## 기능 목록
- 반응형 레이아웃: 모바일 우선, 768px(태블릿)·1024px(데스크톱) 기준으로 확장
- 햄버거 메뉴: 768px 미만에서 메뉴를 숨기고 버튼으로 열고 닫기
- 다크 모드: 버튼으로 전환, `localStorage`에 저장해 새로고침 후에도 유지
- 부드러운 스크롤: 메뉴 클릭 시 해당 섹션으로 이동 (모바일에서는 이동 후 메뉴 닫힘)
- 스크롤 효과: 맨 위로 가기 버튼, 스크롤 시 헤더 배경 변경, 섹션 등장 애니메이션
- GitHub 프로젝트: GitHub API로 저장소를 불러와 카드로 표시 (로딩·성공·빈 상태·오류 처리, 다시 시도 버튼)
- 문의 폼: 필수값·이메일 형식 검증, 입력칸 근처 오류 메시지, 제출 성공 메시지

## 폴더 구조
```
index.html      메인 페이지
css/style.css   스타일 (CSS 변수, 라이트/다크 테마, 반응형)
js/main.js      동작 (메뉴, 테마, 스크롤, 폼 검증, GitHub API)
images/         이미지 파일
```

## 스크롤·인터랙션 기준값
기준값은 `js/main.js` 맨 위의 `const`에 모여 있습니다.

| 기능 | 기준값 | 상수 이름 |
| --- | --- | --- |
| 맨 위로 가기 버튼 표시 | 스크롤 300px 이상 | `SCROLL_TOP_BUTTON_OFFSET` |
| 헤더 배경색 변경 | 스크롤 60px 이상 | `HEADER_SCROLLED_OFFSET` |
| 섹션 등장 애니메이션 | `IntersectionObserver` threshold 0.2 (섹션이 20% 보일 때) | `REVEAL_THRESHOLD` |
| 모바일/데스크톱 메뉴 전환 | 768px (CSS 브레이크포인트와 동일) | `DESKTOP_MIN_WIDTH` |

## GitHub 프로젝트 불러오기
- `js/main.js` 맨 위 `GITHUB_USERNAME`의 공개 저장소를 `fetch`로 불러와 Projects 섹션에 카드로 보여 줍니다. (최근 수정순 12개)
- 화면은 `projectState.status`(`loading` / `success` / `empty` / `error`)만 보고 그립니다.
- 개발 확인용 가짜 응답: 주소 뒤에 `?mock=empty`(빈 목록), `?mock=403`(레이트 리밋), `?mock=error`(네트워크 오류)를 붙입니다. 약 1초 뒤 결과가 나타납니다.
- 인증 없이 호출하면 시간당 60회 제한이 있으니 짧은 시간에 새로고침을 반복하지 마세요.

## 다크 모드
- 헤더의 버튼을 누르면 `<html data-theme="light | dark">`가 바뀝니다.
- 선택은 `localStorage`의 `theme` 키에 저장되어 새로고침 후에도 유지됩니다.
- 저장된 값이 없으면 시스템 설정(`prefers-color-scheme`)을 따릅니다.

## 실행 방법
VS Code에서 `index.html`을 열고 Live Server(Go Live)로 실행합니다.
