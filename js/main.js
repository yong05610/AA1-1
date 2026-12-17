// ===== GitHub 아이디 (Projects 섹션이 이 아이디의 공개 저장소를 불러옵니다) =====
const GITHUB_USERNAME = 'yong05610';

// ===== 기준값 (숫자를 바꾸고 싶으면 여기만 고치세요. README.md에도 적혀 있습니다) =====
const SCROLL_TOP_BUTTON_OFFSET = 300; // 이 값(px) 이상 내려가면 '맨 위로' 버튼이 나타남
const HEADER_SCROLLED_OFFSET = 60;    // 이 값(px) 이상 내려가면 헤더 배경이 바뀜
const REVEAL_THRESHOLD = 0.2;         // 섹션이 20% 보이면 등장 애니메이션 시작
const DESKTOP_MIN_WIDTH = 768;        // 이 폭(px) 이상이면 메뉴가 항상 보임 (CSS 브레이크포인트와 같은 값)
const THEME_STORAGE_KEY = 'theme';    // localStorage에 테마를 저장할 때 쓰는 이름

// ===== 요소 선택 (querySelector / querySelectorAll) =====
const header = document.querySelector('header');
const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('#menu-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopButton = document.querySelector('#scroll-top');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const sections = document.querySelectorAll('main section');

// ===== 4단계 ① 햄버거 메뉴: 클릭 → .active 토글 → 메뉴 표시/숨김 =====
const setMenuOpen = (isOpen) => {
  nav.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

menuToggle.addEventListener('click', () => {
  // classList.toggle('active')는 클래스가 없으면 붙이고, 있으면 뗀다.
  const isOpen = nav.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 화면을 넓혀 768px 이상이 되면 열려 있던 메뉴 상태를 정리한다.
window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`).addEventListener('change', (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});

// ===== 4단계 ② 다크 모드: 클릭 → 테마 상태 변경 → <html data-theme> 변경 → 저장 =====
const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme); // CSS의 [data-theme="dark"] 변수가 적용됨
  themeToggle.textContent = isDark ? '☀️ 라이트' : '🌙 다크';
  themeToggle.setAttribute('aria-pressed', String(isDark));
};

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme; // 저장된 선택이 있으면 그것이 우선
  }
  // 저장된 값이 없으면 시스템 설정을 따른다. (보너스: prefers-color-scheme)
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme); // 새로고침해도 유지되도록 저장
});

applyTheme(getInitialTheme()); // 페이지가 열릴 때 한 번 적용

// ===== 5단계 ① 부드러운 스크롤: 앵커 링크 클릭 → 해당 섹션으로 이동 → 모바일 메뉴 닫기 =====
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) {
      return;
    }
    event.preventDefault(); // 기본 '순간 이동'을 막고 직접 부드럽게 이동시킨다.
    target.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  });
});

// ===== 5단계 ②③ 스크롤 이벤트: 헤더 배경 변경 + '맨 위로' 버튼 표시 =====
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당: window.scrollY 값을 scrollY로 꺼냄
  header.classList.toggle('scrolled', scrollY >= HEADER_SCROLLED_OFFSET);
  scrollTopButton.classList.toggle('visible', scrollY >= SCROLL_TOP_BUTTON_OFFSET);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침 직후 스크롤 위치가 이미 내려가 있을 때도 맞게 표시

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 5단계 ④ 섹션 등장 애니메이션 (IntersectionObserver) =====
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번 나타나면 더 이상 지켜보지 않음
      }
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

sections.forEach((section) => {
  section.classList.add('reveal'); // JS가 켜져 있을 때만 숨김 상태로 시작
  revealObserver.observe(section);
});

// ===== 6단계 문의 폼 검증: 입력 → 유효성 상태(errors) → 화면(오류 문구) =====
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const FORM_FIELDS = ['name', 'email', 'message']; // input의 id와 같은 이름
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 글@도메인.끝 형태 (공백과 @는 불가)
const SUCCESS_MESSAGE = '문의가 접수되었습니다. 감사합니다!';

// 현재 입력값을 { name, email, message } 객체로 읽는다.
const getFormValues = () => ({
  name: contactForm.elements.name.value,
  email: contactForm.elements.email.value,
  message: contactForm.elements.message.value,
});

// [상태 만들기] 검증 규칙은 모두 여기에 모은다. 칸 이름 → 오류 문구를 담은 errors 객체를 돌려준다.
// 오류가 없는 칸은 객체에 들어가지 않는다.
const validateForm = (values) => {
  const { name, email, message } = values; // 구조분해 할당
  const errors = {};

  if (name.trim() === '') {
    errors.name = '이름을 입력해 주세요.';
  }

  if (email.trim() === '') {
    errors.email = '이메일을 입력해 주세요.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
  }

  if (message.trim() === '') {
    errors.message = '메시지를 입력해 주세요.';
  }

  return errors;
};

// [화면 그리기] errors 객체만 보고 각 칸의 오류 문구를 표시하거나 숨긴다.
const renderErrors = (errors, fields = FORM_FIELDS) => {
  fields.forEach((field) => {
    const input = contactForm.elements[field];
    const errorElement = document.querySelector(`#${field}-error`);
    const errorMessage = errors[field] || '';

    errorElement.textContent = errorMessage;
    errorElement.hidden = errorMessage === '';
    input.classList.toggle('input-invalid', errorMessage !== '');
    input.setAttribute('aria-invalid', String(errorMessage !== ''));
  });
};

const showSuccess = (isVisible) => {
  formSuccess.textContent = isVisible ? SUCCESS_MESSAGE : '';
  formSuccess.hidden = !isVisible;
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출 동작)을 막는다.

  const errors = validateForm(getFormValues());
  renderErrors(errors);

  const errorFields = Object.keys(errors);
  if (errorFields.length > 0) {
    showSuccess(false);
    contactForm.elements[errorFields[0]].focus(); // 첫 번째 오류 칸으로 커서 이동
    return;
  }

  contactForm.reset(); // 폼 비우기
  showSuccess(true);
});

// 입력 중: 이미 오류가 표시된 칸만 다시 검사해서, 고쳐지면 오류가 바로 사라지게 한다.
contactForm.addEventListener('input', (event) => {
  const field = event.target.name;
  if (!FORM_FIELDS.includes(field)) {
    return;
  }

  showSuccess(false); // 새로 입력을 시작하면 이전 성공 메시지는 숨긴다.

  if (event.target.getAttribute('aria-invalid') === 'true') {
    renderErrors(validateForm(getFormValues()), [field]);
  }
});

// ===== 7단계 GitHub 프로젝트: 요청 → 상태(projectState) → 화면(renderProjects) =====
const projectList = document.querySelector('#project-list');
const GITHUB_REPOS_URL = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=12`;
const MOCK_DELAY_MS = 1000; // ?mock= 확인용 가짜 응답의 지연 시간 (로딩 화면을 눈으로 보기 위함)

// 화면 상태는 이 객체 하나에 모은다. status: 'loading' | 'success' | 'empty' | 'error'
const projectState = {
  status: 'loading',
  repos: [],
  errorMessage: '',
};

// 외부 데이터를 HTML에 넣기 전에 특수문자를 바꿔서, 글자가 태그로 해석되지 않게 한다.
const escapeHtml = (text) =>
  String(text ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// [요청] 주소에 ?mock=empty | 403 | error 가 있으면 가짜 응답을, 없으면 진짜 GitHub API를 부른다.
const requestRepos = async () => {
  const mockMode = new URLSearchParams(window.location.search).get('mock');

  if (mockMode === 'empty') {
    await wait(MOCK_DELAY_MS);
    return { ok: true, status: 200, json: async () => [] };
  }
  if (mockMode === '403') {
    await wait(MOCK_DELAY_MS);
    return { ok: false, status: 403 }; // 레이트 리밋 상황 흉내
  }
  if (mockMode === 'error') {
    await wait(MOCK_DELAY_MS);
    throw new TypeError('Failed to fetch'); // 네트워크 오류 흉내
  }
  return fetch(GITHUB_REPOS_URL);
};

// 오류 종류에 따라 사용자에게 보여 줄 이유 문구를 고른다.
const getErrorMessage = (error) => {
  if (error.status === 403) {
    return 'GitHub 요청 한도(시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.';
  }
  if (error.status === 404) {
    return 'GitHub 사용자를 찾을 수 없습니다. 아이디를 확인해 주세요.';
  }
  if (error.status) {
    return `GitHub 서버가 오류를 돌려주었습니다. (코드 ${error.status})`;
  }
  return '네트워크 연결을 확인해 주세요.';
};

// [상태 바꾸기] 상태는 항상 이 함수로만 바꾸고, 바꾼 뒤에는 화면을 다시 그린다.
const setProjectState = (changes) => {
  Object.assign(projectState, { repos: [], errorMessage: '' }, changes);
  renderProjects();
};

const loadProjects = async () => {
  setProjectState({ status: 'loading' });

  try {
    const response = await requestRepos();
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error; // 403 같은 실패 응답도 아래 catch로 보낸다.
    }
    const repos = await response.json();
    setProjectState(repos.length > 0 ? { status: 'success', repos } : { status: 'empty' });
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: getErrorMessage(error) });
  }
};

// 저장소 하나(객체)를 카드 HTML 문자열로 바꾼다. 매개변수에서 필요한 값만 구조분해로 꺼낸다.
const createRepoCard = ({ name, html_url, description, language, stargazers_count }) => `
  <article>
    <h3><a href="${escapeHtml(html_url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a></h3>
    <p class="project-description">${escapeHtml(description || '설명이 없습니다.')}</p>
    <p class="project-meta">
      <span>${escapeHtml(language || '언어 정보 없음')}</span>
      <span>★ ${escapeHtml(stargazers_count)}</span>
    </p>
  </article>`;

// [화면 그리기] projectState만 보고 #project-list 안을 통째로 다시 그린다.
const renderProjects = () => {
  const { status, repos, errorMessage } = projectState;

  if (status === 'loading') {
    projectList.innerHTML = `
      <div class="project-status" role="status">
        <span class="spinner" aria-hidden="true"></span>
        <p>로딩 중...</p>
      </div>`;
  } else if (status === 'success') {
    projectList.innerHTML = repos.map(createRepoCard).join('');
  } else if (status === 'empty') {
    projectList.innerHTML = `
      <div class="project-status">
        <p class="project-status-title">표시할 프로젝트가 없습니다.</p>
      </div>`;
  } else {
    projectList.innerHTML = `
      <div class="project-status is-error">
        <p class="project-status-title">프로젝트를 불러올 수 없습니다.</p>
        <p class="project-status-detail">${escapeHtml(errorMessage)}</p>
        <button type="button" id="retry-button">다시 시도</button>
      </div>`;
  }
};

// 이벤트 위임: 오류 화면의 버튼은 그릴 때마다 새로 만들어지므로, 바깥 #project-list에서 클릭을 받는다.
projectList.addEventListener('click', (event) => {
  if (event.target.closest('#retry-button')) {
    loadProjects();
  }
});

loadProjects();
