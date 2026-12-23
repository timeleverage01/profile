// 한국어와 일본어 문구를 한곳에 모아 관리합니다
const translations = {
  ko: {
    pageTitle: '홍길동 | 자기소개 페이지',
    themeDark: '다크 모드',
    themeLight: '라이트 모드',
    name: '홍길동',
    bio: '컴퓨터공학을 배우며 매일 조금씩 성장하는 신입생입니다.',
    interestsTitle: '관심 분야',
    interestWebTitle: '웹 개발',
    interestWebDesc: '누구나 편하게 쓸 수 있는 깔끔한 웹사이트를 만들고 싶습니다.',
    interestAiTitle: '인공지능',
    interestAiDesc: 'AI 에이전트를 활용해 일상을 돕는 도구를 탐구하고 있습니다.',
    interestGameTitle: '게임',
    interestGameDesc: '재미있는 아이디어가 화면 속에서 움직이는 과정이 흥미롭습니다.',
    goalsTitle: '올해 목표',
    goal1: 'HTML, CSS, JavaScript 기초 탄탄하게 익히기',
    goal2: 'Git과 GitHub 사용법 익혀서 꾸준히 기록하기',
    goal3: '나만의 미니 웹 프로젝트 2개 이상 완성하기',
    goal4: 'JLPT N3 시험에 도전하고 합격하기',
    goal5: '전공 공부와 알고리즘 문제 풀이 꾸준히 하기',
    emailLabel: '이메일',
    footerNote: '© 2026 홍길동'
  },
  ja: {
    pageTitle: 'ホン・ギルドン | 自己紹介ページ',
    themeDark: 'ダーク',
    themeLight: 'ライト',
    name: 'ホン・ギルドン',
    bio: 'コンピュータ工学を学ぶ1年生です。',
    interestsTitle: '興味のある分野',
    interestWebTitle: 'Web開発',
    interestWebDesc: '使いやすいWebサイトを作りたいです。',
    interestAiTitle: 'AI（人工知能）',
    interestAiDesc: 'AIエージェントの活用を学んでいます。',
    interestGameTitle: 'ゲーム',
    interestGameDesc: 'アイデアを形にするのが好きです。',
    goalsTitle: '今年の目標',
    goal1: 'HTML・CSS・JavaScriptの基礎を学ぶ',
    goal2: 'GitとGitHubに慣れる',
    goal3: 'ミニWebアプリを2つ作る',
    goal4: 'JLPT N3に合格する',
    goal5: '毎日少しずつコードを書く',
    emailLabel: 'メール',
    footerNote: '© 2026 ホン・ギルドン'
  }
};

const langToggleBtn = document.getElementById('lang-toggle');
const themeToggleBtn = document.getElementById('theme-toggle');
const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');

// 현재 선택된 언어와 테마 상태를 기억합니다
let currentLang = localStorage.getItem('profileLang') || 'ko';
let currentTheme = localStorage.getItem('profileTheme') || 'light';

// 화면의 모든 텍스트를 선택한 언어로 바꾸는 함수
function applyLanguage(lang) {
  const texts = translations[lang];
  document.documentElement.lang = lang;
  document.title = texts.pageTitle;

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (texts[key]) {
      element.textContent = texts[key];
    }
  });

  updateThemeButtonLabel();
}

// 다크모드 버튼의 아이콘과 글자를 현재 상태에 맞게 바꾸는 함수
function updateThemeButtonLabel() {
  const texts = translations[currentLang];
  if (currentTheme === 'dark') {
    themeToggleBtn.textContent = `☀️ ${texts.themeLight}`;
  } else {
    themeToggleBtn.textContent = `🌙 ${texts.themeDark}`;
  }
}

// 라이트 / 다크 모드를 적용하는 함수
function applyTheme(theme) {
  currentTheme = theme;
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeButtonLabel();
}

// 체크리스트 상태를 브라우저에 불러오고 저장합니다
function setupChecklist() {
  checkboxes.forEach((box) => {
    const goalId = box.getAttribute('data-goal-id');
    box.checked = localStorage.getItem(goalId) === 'true';

    box.addEventListener('change', () => {
      localStorage.setItem(goalId, box.checked);
    });
  });
}

// 버튼 클릭 이벤트 연결
langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'ko' ? 'ja' : 'ko';
  localStorage.setItem('profileLang', currentLang);
  applyLanguage(currentLang);
});

themeToggleBtn.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('profileTheme', nextTheme);
  applyTheme(nextTheme);
});

// 페이지가 처음 열릴 때 저장된 설정을 적용합니다
applyLanguage(currentLang);
applyTheme(currentTheme);
setupChecklist();
