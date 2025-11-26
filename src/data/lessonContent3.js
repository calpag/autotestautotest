// Контент уроков — часть 3 (Модуль 2: Pytest)

export const lessonContent3 = {
  "2-1": {
    title: "Установка pytest",
    sections: [
      {
        type: "text",
        title: "Что такое pytest?",
        content: `**pytest** — это самый популярный фреймворк для тестирования в Python. Почему именно он:

• Простой синтаксис — используйте обычный assert
• Мощные фикстуры для подготовки тестов
• Огромная экосистема плагинов
• Подробные отчёты об ошибках
• Поддерживается всеми CI/CD системами`
      },
      {
        type: "code",
        title: "Установка и проверка",
        language: "bash",
        code: `# Установка
pip install pytest

# Проверка версии
pytest --version
# pytest 7.4.0

# Дополнительные плагины (установим позже)
pip install pytest-html      # HTML отчёты
pip install pytest-xdist     # Параллельный запуск
pip install pytest-rerunfailures  # Перезапуск упавших тестов`
      },
      {
        type: "code",
        title: "Структура тестового проекта",
        language: "python",
        code: `# Рекомендуемая структура
my_project/
├── src/                    # Код приложения (если есть)
│   └── calculator.py
├── tests/                  # Тесты
│   ├── __init__.py        # Пустой файл (делает tests пакетом)
│   ├── conftest.py        # Общие фикстуры
│   ├── test_calculator.py # Тесты калькулятора
│   └── test_api.py        # Тесты API
├── requirements.txt
└── pytest.ini             # Конфигурация pytest

# Для автотестов UI/API
autotest_project/
├── tests/
│   ├── api/
│   │   ├── conftest.py
│   │   └── test_users.py
│   ├── ui/
│   │   ├── conftest.py
│   │   └── test_login.py
│   └── conftest.py        # Общие фикстуры
├── pages/                  # Page Objects
├── data/                   # Тестовые данные
├── requirements.txt
└── pytest.ini`
      },
      {
        type: "code",
        title: "Первый тест",
        language: "python",
        code: `# tests/test_example.py

def test_addition():
    """Тест сложения."""
    assert 2 + 2 == 4

def test_string():
    """Тест строки."""
    assert "hello".upper() == "HELLO"

def test_list():
    """Тест списка."""
    numbers = [1, 2, 3]
    assert len(numbers) == 3
    assert 2 in numbers

# Запуск из терминала:
# pytest tests/test_example.py -v

# Результат:
# tests/test_example.py::test_addition PASSED
# tests/test_example.py::test_string PASSED
# tests/test_example.py::test_list PASSED`
      }
    ],
    tips: [
      "Имена тестовых файлов должны начинаться с test_",
      "Имена тестовых функций тоже начинаются с test_",
      "pytest автоматически находит все тесты в папке tests/"
    ]
  },

  "2-2": {
    title: "Первые тесты",
    sections: [
      {
        type: "text",
        title: "Анатомия теста",
        content: `Каждый тест следует паттерну **AAA**:

• **Arrange** — подготовка данных
• **Act** — выполнение действия
• **Assert** — проверка результата

Этот паттерн делает тесты читаемыми и понятными.`
      },
      {
        type: "code",
        title: "Паттерн AAA",
        language: "python",
        code: `def test_user_full_name():
    # Arrange — подготовка
    first_name = "John"
    last_name = "Doe"
    
    # Act — действие
    full_name = f"{first_name} {last_name}"
    
    # Assert — проверка
    assert full_name == "John Doe"

def test_calculate_discount():
    # Arrange
    price = 100
    discount_percent = 20
    
    # Act
    discount = price * discount_percent / 100
    final_price = price - discount
    
    # Assert
    assert final_price == 80`
      },
      {
        type: "code",
        title: "Разные виды assert",
        language: "python",
        code: `def test_assertions():
    # Равенство
    assert 1 + 1 == 2
    assert "hello" == "hello"
    
    # Неравенство
    assert 1 != 2
    
    # Сравнение
    assert 5 > 3
    assert 3 <= 5
    
    # Проверка на True/False
    assert True
    assert not False
    
    # Проверка на None
    assert None is None
    result = get_something()
    assert result is not None
    
    # Вхождение
    assert "world" in "hello world"
    assert 3 in [1, 2, 3, 4]
    
    # Проверка типа
    assert isinstance("hello", str)
    assert isinstance([1, 2], list)

def test_with_message():
    """Assert с сообщением об ошибке."""
    status_code = 404
    assert status_code == 200, f"Ожидали 200, получили {status_code}"`
      },
      {
        type: "code",
        title: "Тестирование исключений",
        language: "python",
        code: `import pytest

def divide(a, b):
    if b == 0:
        raise ValueError("Division by zero!")
    return a / b

def test_divide_by_zero():
    """Проверяем, что выбрасывается исключение."""
    with pytest.raises(ValueError):
        divide(10, 0)

def test_divide_by_zero_message():
    """Проверяем сообщение исключения."""
    with pytest.raises(ValueError) as exc_info:
        divide(10, 0)
    
    assert "zero" in str(exc_info.value)

def test_divide_success():
    """Проверяем успешное деление."""
    result = divide(10, 2)
    assert result == 5`
      },
      {
        type: "code",
        title: "Практический пример",
        language: "python",
        code: `# tests/test_user.py

class User:
    def __init__(self, name, email):
        self.name = name
        self.email = email
        self.is_active = True
    
    def deactivate(self):
        self.is_active = False

def test_user_creation():
    # Arrange & Act
    user = User("John", "john@test.com")
    
    # Assert
    assert user.name == "John"
    assert user.email == "john@test.com"
    assert user.is_active is True

def test_user_deactivation():
    # Arrange
    user = User("John", "john@test.com")
    
    # Act
    user.deactivate()
    
    # Assert
    assert user.is_active is False

def test_user_email_format():
    user = User("John", "john@test.com")
    assert "@" in user.email
    assert user.email.endswith(".com")`
      }
    ],
    tips: [
      "Один тест — одна проверка (или логически связанная группа)",
      "Используйте понятные имена тестов",
      "Сообщения в assert помогают понять причину падения"
    ]
  },

  "2-3": {
    title: "Именование тестов",
    sections: [
      {
        type: "text",
        title: "Почему именование важно?",
        content: `Хорошее имя теста объясняет:
• **Что** тестируется
• **При каких условиях**
• **Какой ожидается результат**

При падении теста его имя — первое, что вы видите. Оно должно сразу говорить, что пошло не так.`
      },
      {
        type: "code",
        title: "Конвенции именования",
        language: "python",
        code: `# ❌ Плохо — непонятно что тестируется
def test_1():
    pass

def test_login():
    pass

def test_api():
    pass

# ✅ Хорошо — описывает сценарий
def test_login_with_valid_credentials_succeeds():
    pass

def test_login_with_wrong_password_shows_error():
    pass

def test_login_with_empty_username_shows_validation():
    pass

# ✅ Паттерн: test_[что]_[условие]_[результат]
def test_user_creation_with_valid_data_returns_user():
    pass

def test_user_creation_with_duplicate_email_raises_error():
    pass

def test_order_total_with_discount_calculates_correctly():
    pass`
      },
      {
        type: "code",
        title: "Группировка в классы",
        language: "python",
        code: `# Группируем связанные тесты в классы

class TestUserLogin:
    """Тесты логина пользователя."""
    
    def test_with_valid_credentials_succeeds(self):
        pass
    
    def test_with_wrong_password_fails(self):
        pass
    
    def test_with_locked_account_shows_message(self):
        pass

class TestUserRegistration:
    """Тесты регистрации пользователя."""
    
    def test_with_valid_data_creates_user(self):
        pass
    
    def test_with_short_password_shows_error(self):
        pass
    
    def test_with_existing_email_shows_error(self):
        pass

# Запуск только тестов логина:
# pytest tests/test_user.py::TestUserLogin -v`
      },
      {
        type: "code",
        title: "Docstrings в тестах",
        language: "python",
        code: `def test_order_total_calculation():
    """
    Проверяет расчёт итоговой суммы заказа.
    
    Шаги:
    1. Создать заказ с 3 товарами
    2. Применить скидку 10%
    3. Проверить итоговую сумму
    
    Ожидаемый результат:
    Итоговая сумма = (100 + 200 + 300) * 0.9 = 540
    """
    # Arrange
    items = [100, 200, 300]
    discount = 0.1
    
    # Act
    total = sum(items)
    final = total * (1 - discount)
    
    # Assert
    assert final == 540

# Docstring появится в отчёте при падении теста`
      }
    ],
    tips: [
      "Имя теста должно быть самодокументирующимся",
      "Используйте классы для группировки связанных тестов",
      "Docstrings полезны для сложных тестов"
    ]
  },

  "2-4": {
    title: "Фикстуры (fixtures)",
    sections: [
      {
        type: "text",
        title: "Что такое фикстуры?",
        content: `**Фикстуры** — это функции, которые подготавливают данные или ресурсы для тестов. Аналог setup/teardown в других фреймворках.

Зачем нужны:
• Переиспользование кода подготовки
• Автоматическая очистка ресурсов
• Управление зависимостями между тестами
• Изоляция тестов друг от друга`
      },
      {
        type: "code",
        title: "Базовая фикстура",
        language: "python",
        code: `import pytest

@pytest.fixture
def user():
    """Создаёт тестового пользователя."""
    return {
        "name": "John Doe",
        "email": "john@test.com",
        "role": "user"
    }

# Фикстура передаётся как аргумент теста
def test_user_has_name(user):
    assert user["name"] == "John Doe"

def test_user_has_email(user):
    assert "@" in user["email"]

def test_user_role(user):
    assert user["role"] == "user"

# pytest сам вызовет фикстуру и передаст результат в тест`
      },
      {
        type: "code",
        title: "Фикстуры с очисткой (teardown)",
        language: "python",
        code: `import pytest

@pytest.fixture
def database_connection():
    """Создаёт подключение к БД и закрывает после теста."""
    print("\\n[Setup] Подключение к БД")
    connection = create_connection()
    
    yield connection  # Тест выполняется здесь
    
    print("\\n[Teardown] Закрытие подключения")
    connection.close()

def test_query_users(database_connection):
    users = database_connection.query("SELECT * FROM users")
    assert len(users) > 0

# Вывод:
# [Setup] Подключение к БД
# test_query_users PASSED
# [Teardown] Закрытие подключения`
      },
      {
        type: "code",
        title: "Scope фикстур",
        language: "python",
        code: `import pytest

# function (по умолчанию) — для каждого теста
@pytest.fixture(scope="function")
def user():
    return create_user()

# class — один раз для всех тестов класса
@pytest.fixture(scope="class")
def browser():
    driver = webdriver.Chrome()
    yield driver
    driver.quit()

# module — один раз для всего файла
@pytest.fixture(scope="module")
def api_client():
    client = APIClient()
    client.authenticate()
    yield client

# session — один раз на весь запуск pytest
@pytest.fixture(scope="session")
def database():
    db = Database()
    db.connect()
    yield db
    db.disconnect()`
      },
      {
        type: "code",
        title: "Практический пример: браузер",
        language: "python",
        code: `# conftest.py
import pytest
from selenium import webdriver

@pytest.fixture(scope="function")
def browser():
    """Создаёт браузер для каждого теста."""
    print("\\n[Setup] Запуск браузера")
    
    options = webdriver.ChromeOptions()
    options.add_argument("--start-maximized")
    
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    
    yield driver
    
    print("\\n[Teardown] Закрытие браузера")
    driver.quit()

# test_login.py
def test_login_page_title(browser):
    browser.get("https://example.com/login")
    assert "Login" in browser.title

def test_login_form_visible(browser):
    browser.get("https://example.com/login")
    form = browser.find_element("id", "login-form")
    assert form.is_displayed()`
      }
    ],
    tips: [
      "yield позволяет выполнить код после теста (teardown)",
      "Используйте scope='session' для дорогих операций",
      "Фикстуры в conftest.py доступны всем тестам"
    ]
  },

  "2-5": {
    title: "conftest.py",
    sections: [
      {
        type: "text",
        title: "Что такое conftest.py?",
        content: `**conftest.py** — специальный файл pytest для:

• Общих фикстур, доступных всем тестам
• Хуков pytest (настройка поведения)
• Плагинов и расширений

Pytest автоматически находит conftest.py и применяет его содержимое.`
      },
      {
        type: "code",
        title: "Структура с несколькими conftest.py",
        language: "python",
        code: `tests/
├── conftest.py           # Общие фикстуры для всех тестов
├── api/
│   ├── conftest.py       # Фикстуры только для API тестов
│   ├── test_users.py
│   └── test_orders.py
├── ui/
│   ├── conftest.py       # Фикстуры только для UI тестов
│   ├── test_login.py
│   └── test_cart.py

# tests/conftest.py — доступен везде
# tests/api/conftest.py — только для tests/api/
# tests/ui/conftest.py — только для tests/ui/`
      },
      {
        type: "code",
        title: "Типичный conftest.py",
        language: "python",
        code: `# tests/conftest.py
import pytest
from selenium import webdriver

# === Фикстуры ===

@pytest.fixture(scope="session")
def base_url():
    """Базовый URL приложения."""
    return "https://example.com"

@pytest.fixture(scope="function")
def browser():
    """Браузер для UI тестов."""
    driver = webdriver.Chrome()
    driver.maximize_window()
    yield driver
    driver.quit()

@pytest.fixture
def api_client(base_url):
    """Клиент для API тестов."""
    from api_client import APIClient
    client = APIClient(base_url)
    return client

@pytest.fixture
def logged_in_user(browser, base_url):
    """Залогиненный пользователь."""
    browser.get(f"{base_url}/login")
    # ... выполнить логин ...
    return browser`
      },
      {
        type: "code",
        title: "Хуки pytest",
        language: "python",
        code: `# conftest.py

def pytest_configure(config):
    """Вызывается при запуске pytest."""
    print("Запуск тестов...")

def pytest_runtest_setup(item):
    """Вызывается перед каждым тестом."""
    print(f"\\nЗапуск: {item.name}")

def pytest_runtest_teardown(item):
    """Вызывается после каждого теста."""
    print(f"Завершён: {item.name}")

# Добавление опций командной строки
def pytest_addoption(parser):
    parser.addoption(
        "--browser",
        action="store",
        default="chrome",
        help="Browser to run tests: chrome or firefox"
    )

@pytest.fixture
def browser_name(request):
    """Получает имя браузера из командной строки."""
    return request.config.getoption("--browser")

# Запуск: pytest --browser=firefox`
      },
      {
        type: "code",
        title: "Скриншот при падении теста",
        language: "python",
        code: `# conftest.py
import pytest
from datetime import datetime
from pathlib import Path

@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Делает скриншот при падении UI теста."""
    outcome = yield
    report = outcome.get_result()
    
    if report.when == "call" and report.failed:
        # Получаем браузер из фикстуры
        browser = item.funcargs.get("browser")
        if browser:
            # Создаём папку для скриншотов
            screenshots_dir = Path("screenshots")
            screenshots_dir.mkdir(exist_ok=True)
            
            # Генерируем имя файла
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"{item.name}_{timestamp}.png"
            filepath = screenshots_dir / filename
            
            # Сохраняем скриншот
            browser.save_screenshot(str(filepath))
            print(f"\\nСкриншот сохранён: {filepath}")`
      }
    ],
    tips: [
      "conftest.py не нужно импортировать — pytest находит его сам",
      "Используйте несколько conftest.py для разных групп тестов",
      "Хуки позволяют кастомизировать поведение pytest"
    ]
  },

  "2-6": {
    title: "Параметризация",
    sections: [
      {
        type: "text",
        title: "Зачем параметризовать тесты?",
        content: `**Параметризация** позволяет запустить один тест с разными данными. Вместо:

\`\`\`python
def test_login_user1(): ...
def test_login_user2(): ...
def test_login_user3(): ...
\`\`\`

Вы пишете один тест, который запускается многократно с разными параметрами.`
      },
      {
        type: "code",
        title: "Базовая параметризация",
        language: "python",
        code: `import pytest

# Один параметр
@pytest.mark.parametrize("number", [1, 2, 3, 4, 5])
def test_is_positive(number):
    assert number > 0

# Несколько параметров
@pytest.mark.parametrize("a, b, expected", [
    (1, 2, 3),
    (0, 0, 0),
    (-1, 1, 0),
    (100, 200, 300),
])
def test_addition(a, b, expected):
    assert a + b == expected

# Запуск: pytest -v
# test_math.py::test_addition[1-2-3] PASSED
# test_math.py::test_addition[0-0-0] PASSED
# test_math.py::test_addition[-1-1-0] PASSED
# test_math.py::test_addition[100-200-300] PASSED`
      },
      {
        type: "code",
        title: "Параметризация с ID",
        language: "python",
        code: `import pytest

# Добавляем понятные имена для тест-кейсов
@pytest.mark.parametrize("username, password, expected", [
    pytest.param("admin", "admin123", True, id="valid_admin"),
    pytest.param("user", "user123", True, id="valid_user"),
    pytest.param("admin", "wrong", False, id="wrong_password"),
    pytest.param("", "password", False, id="empty_username"),
    pytest.param("admin", "", False, id="empty_password"),
])
def test_login(username, password, expected):
    result = login(username, password)
    assert result == expected

# Вывод:
# test_auth.py::test_login[valid_admin] PASSED
# test_auth.py::test_login[valid_user] PASSED
# test_auth.py::test_login[wrong_password] PASSED
# test_auth.py::test_login[empty_username] PASSED
# test_auth.py::test_login[empty_password] PASSED`
      },
      {
        type: "code",
        title: "Параметризация фикстур",
        language: "python",
        code: `import pytest

# Фикстура с параметрами
@pytest.fixture(params=["chrome", "firefox", "edge"])
def browser(request):
    """Запускает тесты в разных браузерах."""
    browser_name = request.param
    
    if browser_name == "chrome":
        driver = webdriver.Chrome()
    elif browser_name == "firefox":
        driver = webdriver.Firefox()
    elif browser_name == "edge":
        driver = webdriver.Edge()
    
    yield driver
    driver.quit()

# Тест запустится 3 раза — для каждого браузера
def test_homepage_title(browser):
    browser.get("https://example.com")
    assert "Example" in browser.title

# Вывод:
# test_ui.py::test_homepage_title[chrome] PASSED
# test_ui.py::test_homepage_title[firefox] PASSED
# test_ui.py::test_homepage_title[edge] PASSED`
      },
      {
        type: "code",
        title: "Комбинирование параметров",
        language: "python",
        code: `import pytest

# Множественная параметризация создаёт все комбинации
@pytest.mark.parametrize("browser", ["chrome", "firefox"])
@pytest.mark.parametrize("resolution", ["1920x1080", "1366x768"])
def test_responsive(browser, resolution):
    print(f"Testing {browser} at {resolution}")

# Запустится 4 теста:
# chrome + 1920x1080
# chrome + 1366x768
# firefox + 1920x1080
# firefox + 1366x768

# Данные из файла
import json

def load_test_data():
    with open("test_data.json") as f:
        return json.load(f)

@pytest.mark.parametrize("test_case", load_test_data())
def test_from_file(test_case):
    assert process(test_case["input"]) == test_case["expected"]`
      }
    ],
    tips: [
      "Используйте id для понятных имён тест-кейсов",
      "Параметризация фикстур полезна для кросс-браузерного тестирования",
      "Храните тестовые данные в отдельных файлах"
    ]
  },

  "2-7": {
    title: "Маркеры",
    sections: [
      {
        type: "text",
        title: "Что такое маркеры?",
        content: `**Маркеры (markers)** — это метки для тестов, которые позволяют:

• Группировать тесты (smoke, regression, api, ui)
• Пропускать тесты (skip, skipif)
• Помечать ожидаемые падения (xfail)
• Запускать выборочно`
      },
      {
        type: "code",
        title: "Встроенные маркеры",
        language: "python",
        code: `import pytest
import sys

# skip — всегда пропускать
@pytest.mark.skip(reason="Функционал ещё не реализован")
def test_new_feature():
    pass

# skipif — пропускать по условию
@pytest.mark.skipif(sys.platform == "win32", reason="Не работает на Windows")
def test_unix_only():
    pass

# xfail — ожидаемое падение
@pytest.mark.xfail(reason="Известный баг #123")
def test_known_bug():
    assert False  # Тест помечается как XFAIL, не FAILED

# xfail с условием
@pytest.mark.xfail(
    condition=sys.version_info < (3, 10),
    reason="Требует Python 3.10+"
)
def test_new_syntax():
    pass`
      },
      {
        type: "code",
        title: "Кастомные маркеры",
        language: "python",
        code: `import pytest

# Определение маркеров в pytest.ini или conftest.py
# pytest.ini:
# [pytest]
# markers =
#     smoke: Smoke tests
#     regression: Regression tests
#     api: API tests
#     ui: UI tests
#     slow: Slow tests

@pytest.mark.smoke
def test_homepage_loads():
    """Критичный smoke-тест."""
    pass

@pytest.mark.regression
@pytest.mark.ui
def test_user_profile():
    """UI тест для регрессии."""
    pass

@pytest.mark.api
@pytest.mark.slow
def test_bulk_import():
    """Медленный API тест."""
    pass`
      },
      {
        type: "code",
        title: "Запуск по маркерам",
        language: "bash",
        code: `# Запуск только smoke тестов
pytest -m smoke

# Запуск API тестов
pytest -m api

# Комбинации с логическими операторами
pytest -m "smoke and api"
pytest -m "smoke or regression"
pytest -m "not slow"
pytest -m "ui and not slow"

# Показать все маркеры
pytest --markers`
      },
      {
        type: "code",
        title: "Регистрация маркеров",
        language: "python",
        code: `# pytest.ini
[pytest]
markers =
    smoke: Quick smoke tests to verify basic functionality
    regression: Full regression test suite
    api: API endpoint tests
    ui: UI/browser tests
    slow: Tests that take a long time
    wip: Work in progress, may fail

# Или в conftest.py
def pytest_configure(config):
    config.addinivalue_line("markers", "smoke: Smoke tests")
    config.addinivalue_line("markers", "api: API tests")
    config.addinivalue_line("markers", "ui: UI tests")`
      }
    ],
    tips: [
      "Регистрируйте маркеры в pytest.ini чтобы избежать warnings",
      "Используйте smoke маркер для быстрой проверки",
      "Комбинируйте маркеры для гибкого запуска"
    ]
  },

  "2-8": {
    title: "Soft assertions",
    sections: [
      {
        type: "text",
        title: "Проблема обычных assert",
        content: `Обычный assert останавливает тест при первом падении:

\`\`\`python
def test_user():
    assert user.name == "John"    # Если упадёт...
    assert user.email == "..."     # ...это не проверится
    assert user.role == "admin"    # ...и это тоже
\`\`\`

**Soft assertions** позволяют выполнить все проверки и собрать все ошибки.`
      },
      {
        type: "code",
        title: "pytest-check",
        language: "python",
        code: `# Установка
# pip install pytest-check

import pytest_check as check

def test_user_properties():
    user = {"name": "John", "email": "john@test.com", "role": "user"}
    
    # Все проверки выполнятся, даже если первая упадёт
    check.equal(user["name"], "Jane")           # FAIL
    check.equal(user["email"], "john@test.com") # PASS
    check.equal(user["role"], "admin")          # FAIL
    check.is_true("@" in user["email"])         # PASS

# Результат покажет ВСЕ упавшие проверки:
# FAILED - 2 failures:
#   check.equal(user["name"], "Jane")
#   check.equal(user["role"], "admin")`
      },
      {
        type: "code",
        title: "Методы pytest-check",
        language: "python",
        code: `import pytest_check as check

def test_soft_assertions():
    # Сравнение
    check.equal(1, 1)
    check.not_equal(1, 2)
    check.greater(5, 3)
    check.less(3, 5)
    check.greater_equal(5, 5)
    check.less_equal(3, 5)
    
    # Булевы проверки
    check.is_true(True)
    check.is_false(False)
    check.is_none(None)
    check.is_not_none("value")
    
    # Вхождение
    check.is_in("a", ["a", "b", "c"])
    check.is_not_in("d", ["a", "b", "c"])
    
    # Типы
    check.is_instance("hello", str)
    
    # Строки
    check.equal("hello".upper(), "HELLO")`
      },
      {
        type: "code",
        title: "Когда использовать soft assertions",
        language: "python",
        code: `import pytest_check as check

def test_api_response():
    """Проверка ответа API — хотим видеть все ошибки сразу."""
    response = api.get_user(1)
    data = response.json()
    
    check.equal(response.status_code, 200)
    check.equal(data["id"], 1)
    check.equal(data["name"], "John Doe")
    check.equal(data["email"], "john@test.com")
    check.is_true(data["active"])

def test_form_validation():
    """Проверка формы — много полей для проверки."""
    errors = validate_form(form_data)
    
    check.is_in("name", errors)
    check.is_in("email", errors)
    check.is_in("password", errors)
    check.equal(len(errors), 3)

# НЕ используйте soft assertions когда:
# - Следующие шаги зависят от предыдущих
# - Нужно прервать тест при критической ошибке`
      }
    ],
    tips: [
      "Soft assertions полезны для проверки объектов с множеством полей",
      "Не используйте их для зависимых проверок",
      "Удобно для API-тестов где нужно проверить весь response"
    ]
  },

  "2-9": {
    title: "Отчёты",
    sections: [
      {
        type: "text",
        title: "Зачем нужны отчёты?",
        content: `Отчёты нужны для:
• Документирования результатов тестирования
• Анализа падений
• Отслеживания прогресса
• Демонстрации стейкхолдерам

pytest поддерживает разные форматы отчётов через плагины.`
      },
      {
        type: "code",
        title: "pytest-html",
        language: "bash",
        code: `# Установка
pip install pytest-html

# Генерация отчёта
pytest --html=report.html

# Отчёт с встроенными ассетами (CSS/JS внутри файла)
pytest --html=report.html --self-contained-html

# Открыть в браузере
start report.html  # Windows
open report.html   # Mac`
      },
      {
        type: "code",
        title: "Кастомизация отчёта",
        language: "python",
        code: `# conftest.py
import pytest
from datetime import datetime

def pytest_html_report_title(report):
    """Заголовок отчёта."""
    report.title = "Автотесты - Отчёт"

def pytest_configure(config):
    """Добавляем метаданные в отчёт."""
    config._metadata["Проект"] = "My Project"
    config._metadata["Тестер"] = "QA Team"
    config._metadata["Окружение"] = "Production"

@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Добавляем скриншот при падении."""
    outcome = yield
    report = outcome.get_result()
    
    if report.when == "call" and report.failed:
        # Добавляем extra информацию
        extra = getattr(report, "extra", [])
        
        # Добавляем скриншот (если есть)
        browser = item.funcargs.get("browser")
        if browser:
            screenshot = browser.get_screenshot_as_base64()
            extra.append(pytest_html.extras.image(screenshot, "Screenshot"))
        
        report.extra = extra`
      },
      {
        type: "code",
        title: "JUnit XML для CI/CD",
        language: "bash",
        code: `# JUnit XML — стандартный формат для CI/CD
pytest --junitxml=results.xml

# Используется в:
# - Jenkins
# - GitLab CI
# - GitHub Actions
# - Azure DevOps

# Пример GitHub Actions:
# - name: Run tests
#   run: pytest --junitxml=results.xml
# 
# - name: Publish Test Results
#   uses: EnricoMi/publish-unit-test-result-action@v2
#   with:
#     files: results.xml`
      },
      {
        type: "code",
        title: "Allure отчёты",
        language: "bash",
        code: `# Установка
pip install allure-pytest

# Генерация результатов
pytest --alluredir=allure-results

# Просмотр отчёта (нужен Allure CLI)
allure serve allure-results

# Генерация статического отчёта
allure generate allure-results -o allure-report

# Allure — самые красивые отчёты с:
# - Графиками и статистикой
# - Скриншотами и логами
# - Историей запусков
# - Интеграцией с TMS`
      }
    ],
    tips: [
      "pytest-html — просто и достаточно для большинства случаев",
      "JUnit XML обязателен для CI/CD интеграции",
      "Allure — для красивых отчётов и интеграции с TMS"
    ]
  },

  "2-10": {
    title: "Отладка тестов",
    sections: [
      {
        type: "text",
        title: "Когда тест падает",
        content: `Тест упал — что делать?

1. Прочитать сообщение об ошибке
2. Посмотреть traceback (стек вызовов)
3. Запустить тест с подробным выводом
4. Использовать отладчик`
      },
      {
        type: "code",
        title: "Полезные флаги pytest",
        language: "bash",
        code: `# -v, --verbose — подробный вывод
pytest -v

# -vv — ещё подробнее (показывает diff)
pytest -vv

# -s — показывать print() в консоли
pytest -s

# --tb — формат traceback
pytest --tb=short    # Короткий
pytest --tb=long     # Полный
pytest --tb=line     # Одна строка
pytest --tb=no       # Без traceback

# -x — остановиться на первом падении
pytest -x

# --lf — запустить только упавшие тесты
pytest --lf

# --ff — сначала упавшие, потом остальные
pytest --ff

# Комбинация для отладки
pytest -vvs --tb=short -x`
      },
      {
        type: "code",
        title: "Отладчик pdb",
        language: "python",
        code: `# Запуск pytest с отладчиком при падении
# pytest --pdb

def test_something():
    data = get_data()
    
    # Вручную вызвать отладчик
    breakpoint()  # Python 3.7+
    # или
    import pdb; pdb.set_trace()
    
    assert data["status"] == "ok"

# Команды pdb:
# n (next) — следующая строка
# s (step) — войти в функцию
# c (continue) — продолжить выполнение
# p variable — напечатать переменную
# l (list) — показать код вокруг
# q (quit) — выйти`
      },
      {
        type: "code",
        title: "Отладка в IDE",
        language: "python",
        code: `# VS Code:
# 1. Поставьте breakpoint (клик слева от номера строки)
# 2. Нажмите "Debug Test" над тестом
# 3. Используйте панель Debug

# PyCharm:
# 1. Поставьте breakpoint
# 2. Правый клик на тесте > Debug
# 3. Используйте панель Debug

# launch.json для VS Code
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "pytest",
            "type": "python",
            "request": "launch",
            "module": "pytest",
            "args": ["-v", "-s"],
            "console": "integratedTerminal"
        }
    ]
}`
      },
      {
        type: "code",
        title: "Логирование для отладки",
        language: "python",
        code: `import logging

# Настройка логирования
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

def test_with_logging():
    logger.info("Начало теста")
    
    data = api.get_data()
    logger.debug(f"Получены данные: {data}")
    
    result = process(data)
    logger.debug(f"Результат обработки: {result}")
    
    logger.info("Проверка результата")
    assert result["status"] == "ok"

# Запуск с выводом логов
# pytest -v -s --log-cli-level=DEBUG`
      }
    ],
    tips: [
      "pytest --pdb — запустит отладчик при падении теста",
      "pytest --lf — перезапустит только упавшие тесты",
      "Логирование помогает понять что происходило до падения"
    ]
  },

  "2-11": {
    title: "Практика: Тесты функций",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Напишите тесты для функций из Модуля 1:
1. Калькулятор (сложение, вычитание, умножение, деление)
2. Валидатор email
3. Функция работы с JSON-данными`
      },
      {
        type: "code",
        title: "Код для тестирования",
        language: "python",
        code: `# src/calculator.py
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        raise ValueError("Division by zero")
    return a / b

# src/validator.py
def validate_email(email):
    if not email or not isinstance(email, str):
        return False, "Email must be a non-empty string"
    
    email = email.strip()
    
    if "@" not in email:
        return False, "Email must contain @"
    
    if email.count("@") != 1:
        return False, "Email must contain exactly one @"
    
    local, domain = email.split("@")
    
    if not local or not domain:
        return False, "Invalid email format"
    
    if "." not in domain:
        return False, "Domain must contain a dot"
    
    return True, "Valid email"`
      },
      {
        type: "code",
        title: "Тесты калькулятора",
        language: "python",
        code: `# tests/test_calculator.py
import pytest
from src.calculator import add, subtract, multiply, divide

class TestAddition:
    def test_positive_numbers(self):
        assert add(2, 3) == 5
    
    def test_negative_numbers(self):
        assert add(-1, -1) == -2
    
    def test_zero(self):
        assert add(5, 0) == 5

class TestDivision:
    def test_normal_division(self):
        assert divide(10, 2) == 5
    
    def test_float_result(self):
        assert divide(7, 2) == 3.5
    
    def test_division_by_zero_raises_error(self):
        with pytest.raises(ValueError) as exc_info:
            divide(10, 0)
        assert "zero" in str(exc_info.value).lower()

@pytest.mark.parametrize("a, b, expected", [
    (1, 2, 3),
    (0, 0, 0),
    (-1, 1, 0),
    (100, 200, 300),
    (1.5, 2.5, 4.0),
])
def test_addition_parametrized(a, b, expected):
    assert add(a, b) == expected`
      },
      {
        type: "code",
        title: "Тесты валидатора",
        language: "python",
        code: `# tests/test_validator.py
import pytest
from src.validator import validate_email

class TestValidEmail:
    @pytest.mark.parametrize("email", [
        "user@example.com",
        "test.user@domain.org",
        "admin@company.co.uk",
    ])
    def test_valid_emails(self, email):
        is_valid, _ = validate_email(email)
        assert is_valid is True

class TestInvalidEmail:
    @pytest.mark.parametrize("email, error_contains", [
        ("invalid", "@"),
        ("user@@domain.com", "exactly one"),
        ("@domain.com", "Invalid"),
        ("user@", "Invalid"),
        ("user@domain", "dot"),
        ("", "non-empty"),
        (None, "non-empty"),
    ])
    def test_invalid_emails(self, email, error_contains):
        is_valid, message = validate_email(email)
        assert is_valid is False
        assert error_contains.lower() in message.lower()`
      }
    ],
    tips: [
      "Тестируйте граничные случаи (0, пустые значения, None)",
      "Группируйте тесты в классы по функциональности",
      "Используйте параметризацию для однотипных тестов"
    ]
  }
};

export default lessonContent3;

