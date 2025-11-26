export const courseData = {
  title: "Автоматизация тестирования на Python",
  description: "Практический курс для тестировщиков. От основ Python до полноценных автотестов.",
  duration: "6-8 недель",
  audience: "Тестировщики без опыта в Python",
  
  modules: [
    {
      id: 1,
      title: "Основы Python",
      duration: "2 недели",
      icon: "🐍",
      description: "Фундамент программирования: от переменных до ООП",
      weeks: [
        {
          title: "Базовый синтаксис и окружение",
          lessons: [
            { id: "1-1", title: "Базовые команды терминала", description: "cd, ls/dir, mkdir, работа с путями", duration: "30 мин" },
            { id: "1-2", title: "Установка Python и IDE", description: "Python, VS Code или PyCharm", duration: "45 мин" },
            { id: "1-3", title: "Виртуальные окружения (venv)", description: "Изоляция проектов", duration: "30 мин" },
            { id: "1-4", title: "pip и requirements.txt", description: "Установка и управление библиотеками", duration: "30 мин" },
            { id: "1-5", title: "Переменные и типы данных", description: "str, int, float, bool", duration: "45 мин" },
            { id: "1-6", title: "Строки и f-strings", description: "Форматирование, методы строк", duration: "45 мин" },
            { id: "1-7", title: "Условия (if/elif/else)", description: "Ветвление программы", duration: "40 мин" },
            { id: "1-8", title: "Циклы (for, while)", description: "Повторяющиеся действия", duration: "45 мин" },
            { id: "1-9", title: "Списки и словари", description: "Коллекции данных", duration: "60 мин" },
            { id: "1-10", title: "Практика: Простые скрипты", description: "Калькулятор, валидатор email", duration: "90 мин" }
          ]
        },
        {
          title: "Функции и работа с данными",
          lessons: [
            { id: "1-11", title: "Функции", description: "def, return, аргументы", duration: "60 мин" },
            { id: "1-12", title: "Обработка исключений", description: "try/except/finally — критично для тестов!", duration: "45 мин" },
            { id: "1-13", title: "Работа с файлами", description: "Чтение и запись файлов", duration: "45 мин" },
            { id: "1-14", title: "Работа с JSON", description: "Парсинг и создание JSON", duration: "45 мин" },
            { id: "1-15", title: "Основы ООП", description: "Классы и методы — базовый уровень", duration: "60 мин" },
            { id: "1-16", title: "Логирование", description: "print, logging — для отладки", duration: "30 мин" },
            { id: "1-17", title: "Отладчик в IDE", description: "Breakpoints, пошаговое выполнение", duration: "45 мин" },
            { id: "1-18", title: "Практика: Парсинг JSON", description: "Работа с тестовыми данными", duration: "90 мин" }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Pytest — основа автотестов",
      duration: "1 неделя",
      icon: "🧪",
      description: "Главный инструмент Python-тестировщика",
      weeks: [
        {
          title: "Pytest от А до Я",
          lessons: [
            { id: "2-1", title: "Установка pytest", description: "Структура проекта для тестов", duration: "30 мин" },
            { id: "2-2", title: "Первые тесты", description: "Написание тестов с assert", duration: "45 мин" },
            { id: "2-3", title: "Именование тестов", description: "Конвенции test_should_..., test_when_...", duration: "20 мин" },
            { id: "2-4", title: "Фикстуры (fixtures)", description: "setup/teardown для тестов", duration: "60 мин" },
            { id: "2-5", title: "conftest.py", description: "Общие фикстуры и настройки", duration: "45 мин" },
            { id: "2-6", title: "Параметризация", description: "@pytest.mark.parametrize", duration: "45 мин" },
            { id: "2-7", title: "Маркеры", description: "Запуск отдельных групп тестов", duration: "30 мин" },
            { id: "2-8", title: "Soft assertions", description: "pytest-check — несколько проверок", duration: "30 мин" },
            { id: "2-9", title: "Отчёты", description: "pytest-html для красивых отчётов", duration: "30 мин" },
            { id: "2-10", title: "Отладка тестов", description: "traceback, флаги -v, -s, --tb, -x", duration: "45 мин" },
            { id: "2-11", title: "Практика: Тесты функций", description: "Тестируем код из Модуля 1", duration: "90 мин", isPractice: true }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "API тестирование",
      duration: "2 недели",
      icon: "🌐",
      description: "Тестирование REST API с библиотекой requests",
      weeks: [
        {
          title: "Основы HTTP и requests",
          lessons: [
            { id: "3-1", title: "Что такое API и REST", description: "Основные концепции", duration: "45 мин" },
            { id: "3-2", title: "HTTP методы", description: "GET, POST, PUT, DELETE", duration: "30 мин" },
            { id: "3-3", title: "HTTP статус-коды", description: "200, 201, 400, 401, 403, 404, 500", duration: "30 мин" },
            { id: "3-4", title: "Библиотека requests", description: "Установка и первые запросы", duration: "45 мин" },
            { id: "3-5", title: "Headers и Body", description: "Работа с заголовками и телом запроса", duration: "45 мин" },
            { id: "3-6", title: "Парсинг JSON-ответов", description: "Извлечение данных из ответа", duration: "30 мин" },
            { id: "3-7", title: "Практика: Тесты открытого API", description: "jsonplaceholder или reqres.in", duration: "90 мин", isPractice: true }
          ]
        },
        {
          title: "Продвинутое API тестирование",
          lessons: [
            { id: "3-8", title: "Авторизация", description: "Токены, basic auth", duration: "60 мин" },
            { id: "3-9", title: "Сессии и cookies", description: "Когда и зачем использовать", duration: "45 мин" },
            { id: "3-10", title: "Валидация схемы ответа", description: "jsonschema или pydantic", duration: "60 мин" },
            { id: "3-11", title: "Data-driven testing", description: "Работа с тестовыми данными", duration: "45 мин" },
            { id: "3-12", title: "Практика: Тест-сьют для REST API", description: "Полноценный набор тестов", duration: "120 мин", isPractice: true }
          ]
        }
      ]
    },
    {
      id: 4,
      title: "UI тестирование с Selenium",
      duration: "2 недели",
      icon: "🖥️",
      description: "Автоматизация браузера и паттерн Page Object",
      weeks: [
        {
          title: "Основы Selenium",
          lessons: [
            { id: "4-1", title: "Установка Selenium", description: "Selenium и WebDriver", duration: "30 мин" },
            { id: "4-2", title: "Поиск элементов", description: "id, class, xpath, css", duration: "60 мин" },
            { id: "4-3", title: "XPath vs CSS селекторы", description: "Когда что использовать", duration: "45 мин" },
            { id: "4-4", title: "Действия с элементами", description: "Клики, ввод текста", duration: "45 мин" },
            { id: "4-5", title: "Ожидания", description: "Явные и неявные (WebDriverWait)", duration: "60 мин" },
            { id: "4-6", title: "Работа с формами", description: "dropdown, checkbox, radio buttons", duration: "45 мин" },
            { id: "4-7", title: "Практика: Автотест логина", description: "Тестирование на демо-сайте", duration: "90 мин", isPractice: true }
          ]
        },
        {
          title: "Page Object Model",
          lessons: [
            { id: "4-8", title: "Проблема хрупких тестов", description: "Почему тесты ломаются", duration: "30 мин" },
            { id: "4-9", title: "Паттерн Page Object", description: "Зачем и как применять", duration: "60 мин" },
            { id: "4-10", title: "Организация проекта", description: "Структура с Page Object", duration: "45 мин" },
            { id: "4-11", title: "Сложные элементы", description: "alert, iframe, вкладки/окна", duration: "60 мин" },
            { id: "4-12", title: "Скриншоты при падении", description: "Автоматическое сохранение", duration: "30 мин" },
            { id: "4-13", title: "Headless режим", description: "Запуск без GUI для CI", duration: "30 мин" },
            { id: "4-14", title: "Flaky тесты", description: "Причины и решения", duration: "45 мин" },
            { id: "4-15", title: "Retry механизм", description: "pytest-rerunfailures", duration: "30 мин" },
            { id: "4-16", title: "Практика: Интернет-магазин", description: "Тестирование saucedemo.com", duration: "120 мин", isPractice: true }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Финальный проект",
      duration: "1 неделя",
      icon: "🚀",
      description: "Объединяем всё в реальный проект автотестов",
      weeks: [
        {
          title: "Сборка проекта",
          lessons: [
            { id: "5-1", title: "Структура проекта", description: "Организация реального проекта", duration: "45 мин" },
            { id: "5-2", title: "Конфигурация", description: "conftest.py и .env файлы", duration: "45 мин" },
            { id: "5-3", title: "pytest.ini / pyproject.toml", description: "Настройка проекта", duration: "30 мин" },
            { id: "5-4", title: "Генерация отчётов", description: "Запуск и отчёты", duration: "30 мин" },
            { id: "5-5", title: "Финальная практика", description: "Мини-проект: API + UI тесты", duration: "180 мин", isPractice: true }
          ]
        }
      ]
    }
  ],

  additionalTopics: [
    { title: "Allure отчёты", description: "Красивые интерактивные отчёты" },
    { title: "Основы Git", description: "Коммиты, ветки, .gitignore" },
    { title: "GitHub Actions", description: "Запуск тестов в CI" },
    { title: "Faker", description: "Генерация тестовых данных" },
    { title: "Playwright", description: "Современная альтернатива Selenium" }
  ],

  resources: [
    { type: "API", name: "reqres.in", url: "https://reqres.in" },
    { type: "API", name: "JSONPlaceholder", url: "https://jsonplaceholder.typicode.com" },
    { type: "UI", name: "Sauce Demo", url: "https://saucedemo.com" },
    { type: "UI", name: "The Internet", url: "https://the-internet.herokuapp.com" },
    { type: "Docs", name: "Pytest", url: "https://docs.pytest.org" },
    { type: "Docs", name: "Selenium Python", url: "https://selenium-python.readthedocs.io" }
  ]
};

export const getTotalLessons = () => {
  return courseData.modules.reduce((total, module) => {
    return total + module.weeks.reduce((weekTotal, week) => weekTotal + week.lessons.length, 0);
  }, 0);
};

export const getTotalDuration = () => {
  let totalMinutes = 0;
  courseData.modules.forEach(module => {
    module.weeks.forEach(week => {
      week.lessons.forEach(lesson => {
        const match = lesson.duration.match(/(\d+)/);
        if (match) totalMinutes += parseInt(match[1]);
      });
    });
  });
  const hours = Math.floor(totalMinutes / 60);
  return `~${hours} часов`;
};
