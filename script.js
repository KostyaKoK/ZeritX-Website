const translations = {
  ru: {
    navFeatures:'Возможности',navScreens:'Скриншоты',navRequirements:'Требования',navStart:'Быстрый старт',download:'Скачать',heroTitle:'Создавай миры.<br><span>Задавай стиль.</span>',heroSubtitle:'3D Engine для игр в аниме-стилистике.',version:'Версия 0.3',heroBottom:'Инструменты для твоего следующего мира',introTitle:'Движок с характером.',introText:'ZERITX — специализированная среда для создания 3D-игр в аниме-стилистике. Знакомая основа Godot Engine 4.8, C# и инструменты, собранные вокруг выразительного визуального стиля.',featuresTitle:'Всё для создания игры.',featureLauncher:'Проекты под рукой',featureLauncherText:'Создавай 3D C#-проекты, находи недавние работы через поиск и запускай их из лаунчера.',featureLayout:'Пространство под себя',featureLayoutText:'Настраиваемая раскладка панелей: иерархия, инспектор, файлы и консоль.',featureShader:'Аниме-шейдер',featureShaderText:'Toon-тени с цветом, блики, полоса на волосах, rim light, свечение и обводка.',featureDemo:'Начни с демо-сцены',featureDemoText:'Новый проект включает демонстрационную сцену с фирменным аниме-шейдером.',featureLoading:'Загрузка в твоём стиле',featureLoadingText:'Экран загрузки со сменными изображениями и анимированная заставка ZERITX при запуске лаунчера и игр.',screensTitle:'Взгляни на рабочий процесс.',screensLead:'Реальные кадры лаунчера, редактора, 3D-сцены и фирменной заставки ZERITX.',screenOne:'Редактор и аниме-шейдер',screenTwo:'Лаунчер проектов',screenThree:'3D-сцена проекта',requirementsTitle:'Техническая сторона.',requirementsText:'ZERITX 0.3 построен на Godot Engine 4.8 и использует C# на платформе .NET 10.',requirementsNote:'Подробные минимальные и рекомендуемые системные требования будут опубликованы отдельно.',specEngine:'Основа',specLanguage:'Язык скриптов',specRuntime:'Среда',specPlatforms:'Платформы',specRequirements:'Системные требования',notPublished:'Не опубликованы',startTitle:'Первый проект начинается здесь.',stepOneTitle:'Установи ZERITX',stepOneText:'Скачай сборку для своей операционной системы. Ссылка появится после публикации.',stepTwoTitle:'Создай проект',stepTwoText:'Выбери создание нового 3D C#-проекта в лаунчере.',stepThreeTitle:'Исследуй сцену',stepThreeText:'Открой демо-сцену, изучи материалы и настрой визуальный стиль игры.',changelogTitle:'История изменений.',currentVersion:'Текущая версия',releaseTitle:'ZERITX 0.3',releaseText:'Информация о составе изменений для этой версии пока не опубликована.',datePlaceholder:'Дата не указана',ctaTitle:'Твой мир. Твои правила.',ctaText:'ZERITX 0.3 — скоро будет доступен для загрузки.',comingSoon:'Скоро',backTop:'Наверх ↑',footerCopyright:'Основан на Godot Engine 4.8. Godot Engine распространяется под лицензией MIT.',licenseLink:'Текст лицензии MIT ↗'
  },
  en: {
    navFeatures:'Features',navScreens:'Screenshots',navRequirements:'Requirements',navStart:'Quick start',download:'Download',heroTitle:'Build worlds.<br><span>Define the style.</span>',heroSubtitle:'A 3D Engine for anime-style games.',version:'Version 0.3',heroBottom:'Tools for your next world',introTitle:'An engine with character.',introText:'ZERITX is a focused environment for creating anime-style 3D games. A familiar Godot Engine 4.8 foundation, C#, and tools built around a distinctive visual style.',featuresTitle:'Everything to build your game.',featureLauncher:'Projects within reach',featureLauncherText:'Create 3D C# projects, find recent work with search, and launch projects from the launcher.',featureLayout:'A workspace of your own',featureLayoutText:'Arrange editor panels: hierarchy on the left, inspector on the right, files and console below.',featureShader:'Anime shader',featureShaderText:'Colored toon shadows, highlights, a hair highlight band, rim light, glow, and outlines.',featureDemo:'Start with a demo scene',featureDemoText:'Every new project includes a demonstration scene featuring the anime shader.',featureLoading:'Loading, your way',featureLoadingText:'A loading screen with replaceable images, plus an animated ZERITX intro when launching the editor and games.',screensTitle:'Take a look at the workflow.',screensLead:'Real captures of the launcher, editor, 3D scene, and ZERITX splash screen.',screenOne:'Editor and anime shader',screenTwo:'Project launcher',screenThree:'3D project scene',requirementsTitle:'Technical details.',requirementsText:'ZERITX 0.3 is based on Godot Engine 4.8 and uses C# on .NET 10.',requirementsNote:'Detailed minimum and recommended system requirements will be published separately.',specEngine:'Foundation',specLanguage:'Scripting language',specRuntime:'Runtime',specPlatforms:'Platforms',specRequirements:'System requirements',notPublished:'Not published',startTitle:'Your first project starts here.',stepOneTitle:'Install ZERITX',stepOneText:'Download the build for your operating system. The link will be available after release.',stepTwoTitle:'Create a project',stepTwoText:'Choose to create a new 3D C# project in the launcher.',stepThreeTitle:'Explore the scene',stepThreeText:'Open the demo scene, explore the materials, and shape your game’s visual style.',changelogTitle:'Release history.',currentVersion:'Current version',releaseTitle:'ZERITX 0.3',releaseText:'Detailed release notes for this version have not been published yet.',datePlaceholder:'Date not specified',ctaTitle:'Your world. Your rules.',ctaText:'ZERITX 0.3 will be available to download soon.',comingSoon:'Coming soon',backTop:'Back to top ↑',footerCopyright:'Based on Godot Engine 4.8. Godot Engine is distributed under the MIT license.',licenseLink:'MIT license text ↗'
  }
};
const languageToggle = document.querySelector('#languageToggle');
let language = 'ru';
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[next][key]) node.innerHTML = translations[next][key];
  });
  languageToggle.textContent = next === 'ru' ? 'EN' : 'RU';
  languageToggle.setAttribute('aria-label', next === 'ru' ? 'Switch to English' : 'Переключить на русский');
}
languageToggle.addEventListener('click', () => setLanguage(language === 'ru' ? 'en' : 'ru'));
const menuToggle = document.querySelector('#menuToggle');
const mobileNav = document.querySelector('#mobileNav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileNav.classList.toggle('open', open);
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
}));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
