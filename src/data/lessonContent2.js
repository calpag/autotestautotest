// Контент уроков — часть 2 (продолжение модуля 1 и модуль 2)

export const lessonContent2 = {
  "1-10": {
    title: "Практика: Простые скрипты",
    sections: [
      {
        type: "text",
        title: "Задание 1: Калькулятор",
        content: `Создайте простой калькулятор, который выполняет основные операции. Это закрепит работу с функциями, условиями и вводом данных.`
      },
      {
        type: "code",
        title: "Решение: Калькулятор",
        language: "python",
        code: `def calculator():
    """Простой калькулятор"""
    
    print("=== Калькулятор ===")
    
    try:
        num1 = float(input("Введите первое число: "))
        operator = input("Введите операцию (+, -, *, /): ")
        num2 = float(input("Введите второе число: "))
        
        if operator == "+":
            result = num1 + num2
        elif operator == "-":
            result = num1 - num2
        elif operator == "*":
            result = num1 * num2
        elif operator == "/":
            if num2 == 0:
                return "Ошибка: деление на ноль!"
            result = num1 / num2
        else:
            return f"Неизвестная операция: {operator}"
        
        return f"{num1} {operator} {num2} = {result}"
        
    except ValueError:
        return "Ошибка: введите корректное число!"

# Запуск
print(calculator())`
      },
      {
        type: "text",
        title: "Задание 2: Валидатор email",
        content: `Напишите функцию проверки email-адреса. Используйте методы строк для валидации.`
      },
      {
        type: "code",
        title: "Решение: Валидатор email",
        language: "python",
        code: `def validate_email(email):
    """
    Проверяет валидность email-адреса.
    Возвращает (bool, str) — результат и сообщение.
    """
    
    # Убираем пробелы
    email = email.strip()
    
    # Проверка на пустоту
    if not email:
        return False, "Email не может быть пустым"
    
    # Проверка на @
    if "@" not in email:
        return False, "Email должен содержать @"
    
    # Проверка на количество @
    if email.count("@") != 1:
        return False, "Email должен содержать только один @"
    
    # Разбиваем на части
    local, domain = email.split("@")
    
    # Проверка локальной части
    if not local:
        return False, "Отсутствует имя пользователя"
    
    # Проверка домена
    if not domain:
        return False, "Отсутствует домен"
    
    if "." not in domain:
        return False, "Домен должен содержать точку"
    
    if domain.startswith(".") or domain.endswith("."):
        return False, "Некорректный домен"
    
    return True, "Email валиден"

# Тестирование
test_emails = [
    "user@example.com",
    "invalid.email",
    "user@@example.com",
    "@example.com",
    "user@",
    "user@example",
    "  user@example.com  "
]

for email in test_emails:
    is_valid, message = validate_email(email)
    status = "✓" if is_valid else "✗"
    print(f"{status} '{email}' — {message}")`
      }
    ],
    tips: [
      "Разбивайте задачу на маленькие шаги",
      "Сначала напишите простую версию, потом улучшайте",
      "Тестируйте код на разных входных данных"
    ]
  },

  "1-11": {
    title: "Функции",
    sections: [
      {
        type: "text",
        title: "Зачем нужны функции?",
        content: `Функции — это переиспользуемые блоки кода. Они помогают:

• Избежать повторения кода (DRY — Don't Repeat Yourself)
• Разбить сложную задачу на простые части
• Сделать код читаемым и тестируемым

В автотестах функции используются повсюду — это основа Page Object паттерна.`
      },
      {
        type: "code",
        title: "Создание функций",
        language: "python",
        code: `# Простая функция
def greet():
    print("Привет!")

greet()  # Вызов функции

# Функция с параметрами
def greet_user(name):
    print(f"Привет, {name}!")

greet_user("Анна")  # Привет, Анна!

# Функция с возвратом значения
def add(a, b):
    return a + b

result = add(5, 3)  # 8

# Значения по умолчанию
def greet(name, greeting="Привет"):
    return f"{greeting}, {name}!"

greet("Анна")                    # "Привет, Анна!"
greet("Анна", "Добрый день")     # "Добрый день, Анна!"`
      },
      {
        type: "code",
        title: "Аргументы функций",
        language: "python",
        code: `# Позиционные и именованные аргументы
def create_user(name, email, role="user"):
    return {
        "name": name,
        "email": email,
        "role": role
    }

# Позиционные аргументы
create_user("John", "john@test.com")

# Именованные аргументы (keyword arguments)
create_user(name="John", email="john@test.com", role="admin")

# Смешанный вызов
create_user("John", email="john@test.com")

# *args — произвольное количество позиционных аргументов
def sum_all(*numbers):
    return sum(numbers)

sum_all(1, 2, 3, 4)  # 10

# **kwargs — произвольное количество именованных аргументов
def print_config(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_config(browser="chrome", timeout=30, headless=True)`
      },
      {
        type: "code",
        title: "Функции для автотестов",
        language: "python",
        code: `def login(username, password, remember_me=False):
    """
    Выполняет вход пользователя.
    
    Args:
        username: Имя пользователя
        password: Пароль
        remember_me: Запомнить меня (по умолчанию False)
    
    Returns:
        dict: Результат авторизации
    """
    # Здесь была бы логика входа
    return {
        "success": True,
        "username": username,
        "session_id": "abc123"
    }

def check_element_visible(driver, locator, timeout=10):
    """Проверяет видимость элемента с ожиданием."""
    try:
        element = WebDriverWait(driver, timeout).until(
            EC.visibility_of_element_located(locator)
        )
        return element
    except TimeoutException:
        return None

def generate_test_email(prefix="test"):
    """Генерирует уникальный email для тестов."""
    import time
    timestamp = int(time.time())
    return f"{prefix}_{timestamp}@test.com"`
      }
    ],
    tips: [
      "Одна функция — одна задача",
      "Используйте docstrings для документации",
      "Давайте функциям глагольные имена: get_user, create_order, validate_email"
    ]
  },

  "1-12": {
    title: "Обработка исключений",
    sections: [
      {
        type: "text",
        title: "Что такое исключения?",
        content: `**Исключение** — это ошибка, возникающая во время выполнения программы. Без обработки исключений программа аварийно завершится.

В автотестах исключения возникают постоянно:
• Элемент не найден на странице
• Сервер вернул ошибку
• Таймаут ожидания
• Неверные данные

Правильная обработка исключений делает тесты стабильными.`
      },
      {
        type: "code",
        title: "try/except/finally",
        language: "python",
        code: `# Базовый синтаксис
try:
    # Код, который может вызвать ошибку
    result = 10 / 0
except ZeroDivisionError:
    # Обработка конкретной ошибки
    print("Ошибка: деление на ноль!")

# Несколько типов исключений
try:
    number = int("not a number")
except ValueError:
    print("Ошибка преобразования!")
except TypeError:
    print("Ошибка типа!")

# Общий обработчик (ловит всё)
try:
    risky_operation()
except Exception as e:
    print(f"Произошла ошибка: {e}")

# finally — выполняется всегда
try:
    file = open("data.txt")
    data = file.read()
except FileNotFoundError:
    print("Файл не найден")
finally:
    file.close()  # Закрыть файл в любом случае`
      },
      {
        type: "code",
        title: "Частые исключения в тестах",
        language: "python",
        code: `from selenium.common.exceptions import (
    NoSuchElementException,
    TimeoutException,
    ElementClickInterceptedException
)

def safe_click(driver, locator):
    """Безопасный клик с обработкой ошибок."""
    try:
        element = driver.find_element(*locator)
        element.click()
        return True
    except NoSuchElementException:
        print(f"Элемент не найден: {locator}")
        return False
    except ElementClickInterceptedException:
        print(f"Клик перехвачен другим элементом: {locator}")
        return False
    except Exception as e:
        print(f"Неожиданная ошибка: {e}")
        return False

# Использование в тесте
def test_login():
    if not safe_click(driver, LOGIN_BUTTON):
        pytest.fail("Не удалось нажать кнопку входа")`
      },
      {
        type: "code",
        title: "else и raise",
        language: "python",
        code: `# else — выполняется если исключения не было
try:
    result = calculate_something()
except CalculationError:
    print("Ошибка расчёта")
else:
    print(f"Расчёт успешен: {result}")
finally:
    print("Завершено")

# raise — выбросить исключение
def validate_age(age):
    if age < 0:
        raise ValueError("Возраст не может быть отрицательным")
    if age > 150:
        raise ValueError("Возраст слишком большой")
    return True

# Создание своего исключения
class TestDataError(Exception):
    """Ошибка тестовых данных."""
    pass

def load_test_data(filename):
    if not filename.endswith('.json'):
        raise TestDataError("Файл должен быть в формате JSON")`
      }
    ],
    tips: [
      "Ловите конкретные исключения, а не все подряд",
      "Используйте finally для освобождения ресурсов",
      "Логируйте ошибки для отладки"
    ]
  },

  "1-13": {
    title: "Работа с файлами",
    sections: [
      {
        type: "text",
        title: "Файлы в автотестах",
        content: `Работа с файлами важна для:
• Чтения тестовых данных (CSV, JSON, Excel)
• Сохранения скриншотов и логов
• Работы с конфигурационными файлами
• Загрузки файлов в формы`
      },
      {
        type: "code",
        title: "Чтение и запись файлов",
        language: "python",
        code: `# Чтение файла целиком
with open("data.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)

# Чтение построчно
with open("data.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())

# Чтение в список строк
with open("data.txt", "r", encoding="utf-8") as file:
    lines = file.readlines()

# Запись в файл
with open("output.txt", "w", encoding="utf-8") as file:
    file.write("Hello, World!\\n")
    file.write("Second line\\n")

# Добавление в конец файла
with open("log.txt", "a", encoding="utf-8") as file:
    file.write("New log entry\\n")`
      },
      {
        type: "code",
        title: "Работа с путями (pathlib)",
        language: "python",
        code: `from pathlib import Path

# Текущая директория
current_dir = Path.cwd()

# Путь к файлу
file_path = Path("tests/data/users.json")

# Проверка существования
if file_path.exists():
    print("Файл существует")

# Создание директории
Path("screenshots").mkdir(exist_ok=True)

# Получение частей пути
path = Path("/home/user/tests/test_login.py")
path.name           # "test_login.py"
path.stem           # "test_login"
path.suffix         # ".py"
path.parent         # Path("/home/user/tests")

# Объединение путей
data_dir = Path("tests") / "data"
file_path = data_dir / "config.json"

# Поиск файлов
for py_file in Path("tests").glob("*.py"):
    print(py_file)

# Рекурсивный поиск
for py_file in Path(".").rglob("test_*.py"):
    print(py_file)`
      },
      {
        type: "code",
        title: "Практический пример: сохранение скриншота",
        language: "python",
        code: `from pathlib import Path
from datetime import datetime

def save_screenshot(driver, test_name):
    """Сохраняет скриншот с уникальным именем."""
    
    # Создаём папку для скриншотов
    screenshots_dir = Path("screenshots")
    screenshots_dir.mkdir(exist_ok=True)
    
    # Генерируем имя файла
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{test_name}_{timestamp}.png"
    filepath = screenshots_dir / filename
    
    # Сохраняем скриншот
    driver.save_screenshot(str(filepath))
    print(f"Скриншот сохранён: {filepath}")
    
    return filepath

# Использование
save_screenshot(driver, "test_login_failed")`
      }
    ],
    tips: [
      "Всегда используйте encoding='utf-8'",
      "with автоматически закрывает файл",
      "pathlib удобнее чем os.path для работы с путями"
    ]
  },

  "1-14": {
    title: "Работа с JSON",
    sections: [
      {
        type: "text",
        title: "JSON в автотестах",
        content: `JSON (JavaScript Object Notation) — стандартный формат обмена данными. Используется:

• В ответах REST API
• Для хранения тестовых данных
• В конфигурационных файлах
• При логировании результатов`
      },
      {
        type: "code",
        title: "Парсинг и создание JSON",
        language: "python",
        code: `import json

# JSON строка → Python объект
json_string = '{"name": "John", "age": 30, "active": true}'
data = json.loads(json_string)
print(data["name"])      # "John"
print(type(data))        # <class 'dict'>

# Python объект → JSON строка
user = {
    "name": "John",
    "age": 30,
    "roles": ["admin", "user"],
    "active": True
}
json_string = json.dumps(user)
print(json_string)

# Красивый вывод (форматирование)
json_pretty = json.dumps(user, indent=2, ensure_ascii=False)
print(json_pretty)`
      },
      {
        type: "code",
        title: "Чтение и запись JSON-файлов",
        language: "python",
        code: `import json

# Чтение JSON из файла
with open("config.json", "r", encoding="utf-8") as file:
    config = json.load(file)

print(config["browser"])

# Запись JSON в файл
test_results = {
    "total": 10,
    "passed": 8,
    "failed": 2,
    "tests": [
        {"name": "test_login", "status": "passed"},
        {"name": "test_logout", "status": "failed"}
    ]
}

with open("results.json", "w", encoding="utf-8") as file:
    json.dump(test_results, file, indent=2, ensure_ascii=False)`
      },
      {
        type: "code",
        title: "Работа с API-ответами",
        language: "python",
        code: `import requests

# GET запрос — ответ автоматически парсится
response = requests.get("https://api.example.com/users/1")
user = response.json()  # Уже dict, не нужен json.loads()

print(user["name"])
print(user["email"])

# POST запрос — данные автоматически сериализуются
new_user = {
    "name": "Test User",
    "email": "test@example.com"
}
response = requests.post(
    "https://api.example.com/users",
    json=new_user  # Автоматическая сериализация
)

# Безопасный доступ к вложенным данным
api_response = {
    "status": "success",
    "data": {
        "user": {"id": 1, "name": "John"}
    }
}

# Плохо — упадёт если ключа нет
# name = api_response["data"]["user"]["name"]

# Хорошо — безопасный доступ
name = api_response.get("data", {}).get("user", {}).get("name", "Unknown")
print(name)  # "John"`
      }
    ],
    tips: [
      "json.load() для файлов, json.loads() для строк",
      "Используйте ensure_ascii=False для кириллицы",
      "response.json() в requests уже возвращает dict"
    ]
  },

  "1-15": {
    title: "Основы ООП",
    sections: [
      {
        type: "text",
        title: "Зачем ООП в автотестах?",
        content: `**ООП (объектно-ориентированное программирование)** — это способ организации кода через классы и объекты.

В автотестах ООП критически важно для:
• Page Object паттерна (страница = класс)
• Наследования базовых классов тестов
• Организации тестовых данных
• Создания переиспользуемых компонентов`
      },
      {
        type: "code",
        title: "Классы и объекты",
        language: "python",
        code: `class User:
    """Класс пользователя."""
    
    def __init__(self, name, email):
        """Конструктор — вызывается при создании объекта."""
        self.name = name
        self.email = email
        self.is_active = True
    
    def greet(self):
        """Метод объекта."""
        return f"Привет, я {self.name}!"
    
    def deactivate(self):
        """Деактивировать пользователя."""
        self.is_active = False

# Создание объекта
user1 = User("Анна", "anna@test.com")
user2 = User("Иван", "ivan@test.com")

# Использование
print(user1.name)           # "Анна"
print(user1.greet())        # "Привет, я Анна!"
user1.deactivate()
print(user1.is_active)      # False`
      },
      {
        type: "code",
        title: "Наследование",
        language: "python",
        code: `class BasePage:
    """Базовый класс для всех страниц."""
    
    def __init__(self, driver):
        self.driver = driver
    
    def open(self, url):
        self.driver.get(url)
    
    def find_element(self, locator):
        return self.driver.find_element(*locator)
    
    def click(self, locator):
        self.find_element(locator).click()

class LoginPage(BasePage):
    """Страница логина — наследует BasePage."""
    
    URL = "https://example.com/login"
    USERNAME_INPUT = ("id", "username")
    PASSWORD_INPUT = ("id", "password")
    LOGIN_BUTTON = ("css selector", "button[type='submit']")
    
    def open(self):
        super().open(self.URL)  # Вызов метода родителя
    
    def login(self, username, password):
        self.find_element(self.USERNAME_INPUT).send_keys(username)
        self.find_element(self.PASSWORD_INPUT).send_keys(password)
        self.click(self.LOGIN_BUTTON)

# Использование
login_page = LoginPage(driver)
login_page.open()
login_page.login("admin", "password123")`
      },
      {
        type: "code",
        title: "Статические методы и атрибуты класса",
        language: "python",
        code: `class TestConfig:
    """Конфигурация тестов."""
    
    # Атрибуты класса (общие для всех объектов)
    BASE_URL = "https://example.com"
    TIMEOUT = 30
    
    @staticmethod
    def get_browser():
        """Статический метод — не требует self."""
        import os
        return os.getenv("BROWSER", "chrome")
    
    @classmethod
    def get_full_url(cls, path):
        """Метод класса — имеет доступ к cls."""
        return f"{cls.BASE_URL}{path}"

# Использование без создания объекта
print(TestConfig.BASE_URL)              # "https://example.com"
print(TestConfig.get_browser())         # "chrome"
print(TestConfig.get_full_url("/login")) # "https://example.com/login"`
      }
    ],
    tips: [
      "self — ссылка на текущий объект, передаётся автоматически",
      "__init__ — конструктор, вызывается при создании объекта",
      "Наследование позволяет переиспользовать код родителя"
    ]
  },

  "1-16": {
    title: "Логирование",
    sections: [
      {
        type: "text",
        title: "Зачем логировать?",
        content: `**Логирование** — это запись информации о выполнении программы. В отличие от print(), логи:

• Имеют уровни важности (DEBUG, INFO, WARNING, ERROR)
• Могут записываться в файл
• Содержат время и контекст
• Легко отключаются для production

Без логов отладка упавших тестов превращается в кошмар.`
      },
      {
        type: "code",
        title: "Модуль logging",
        language: "python",
        code: `import logging

# Базовая настройка
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)

# Уровни логирования
logger.debug("Детальная информация для отладки")     # Не покажется при level=INFO
logger.info("Информационное сообщение")              # Покажется
logger.warning("Предупреждение")                      # Покажется
logger.error("Ошибка!")                               # Покажется
logger.critical("Критическая ошибка!")               # Покажется

# Вывод:
# 2024-01-15 10:30:45,123 - INFO - Информационное сообщение
# 2024-01-15 10:30:45,124 - WARNING - Предупреждение`
      },
      {
        type: "code",
        title: "Настройка для тестов",
        language: "python",
        code: `import logging
from pathlib import Path

def setup_logging(log_file="tests.log"):
    """Настройка логирования для тестового проекта."""
    
    # Создаём папку для логов
    log_dir = Path("logs")
    log_dir.mkdir(exist_ok=True)
    
    # Формат сообщений
    log_format = '%(asctime)s | %(levelname)-8s | %(name)s | %(message)s'
    
    # Настройка
    logging.basicConfig(
        level=logging.DEBUG,
        format=log_format,
        handlers=[
            # В файл
            logging.FileHandler(log_dir / log_file, encoding='utf-8'),
            # В консоль
            logging.StreamHandler()
        ]
    )
    
    return logging.getLogger("tests")

# Использование
logger = setup_logging()

def test_login():
    logger.info("Начало теста логина")
    logger.debug(f"URL: {LOGIN_URL}")
    
    try:
        # ... код теста ...
        logger.info("Логин выполнен успешно")
    except Exception as e:
        logger.error(f"Ошибка логина: {e}")
        raise`
      },
      {
        type: "code",
        title: "Логирование с контекстом",
        language: "python",
        code: `import logging

logger = logging.getLogger(__name__)

def api_request(method, url, data=None):
    """Выполняет API-запрос с логированием."""
    
    logger.info(f"API Request: {method} {url}")
    logger.debug(f"Request data: {data}")
    
    response = requests.request(method, url, json=data)
    
    logger.info(f"Response: {response.status_code}")
    logger.debug(f"Response body: {response.text[:200]}...")
    
    if response.status_code >= 400:
        logger.error(f"API Error: {response.status_code} - {response.text}")
    
    return response

# В тесте
def test_create_user():
    logger.info("=== Test: Create User ===")
    
    user_data = {"name": "Test", "email": "test@example.com"}
    response = api_request("POST", "/api/users", user_data)
    
    assert response.status_code == 201
    logger.info("Test passed!")`
      }
    ],
    tips: [
      "Используйте DEBUG для деталей, INFO для важных шагов",
      "Логируйте начало и конец каждого теста",
      "Включайте контекст: URL, данные, время выполнения"
    ]
  },

  "1-17": {
    title: "Отладчик в IDE",
    sections: [
      {
        type: "text",
        title: "Отладка vs print()",
        content: `**Отладчик (debugger)** позволяет:

• Остановить выполнение в любом месте (breakpoint)
• Посмотреть значения всех переменных
• Выполнять код пошагово
• Изучить стек вызовов

Это намного мощнее, чем расставлять print() по коду!`
      },
      {
        type: "code",
        title: "Breakpoints в VS Code",
        language: "python",
        code: `# Кликните слева от номера строки, чтобы поставить breakpoint
# Появится красная точка

def calculate_discount(price, discount_percent):
    # Поставьте breakpoint здесь
    discount = price * discount_percent / 100
    final_price = price - discount
    return final_price

# Запустите отладку: F5 или Run > Start Debugging
result = calculate_discount(1000, 15)
print(result)

# При остановке на breakpoint вы увидите:
# - Значения переменных: price=1000, discount_percent=15
# - Можете выполнять код построчно (F10)
# - Можете войти внутрь функции (F11)
# - Можете продолжить до следующего breakpoint (F5)`
      },
      {
        type: "text",
        title: "Горячие клавиши отладки",
        content: `**VS Code:**
• F5 — Запустить/продолжить отладку
• F10 — Шаг с обходом (не входить в функции)
• F11 — Шаг с заходом (войти в функцию)
• Shift+F11 — Выйти из функции
• Shift+F5 — Остановить отладку

**PyCharm:**
• Shift+F9 — Запустить отладку
• F8 — Шаг с обходом
• F7 — Шаг с заходом
• Shift+F8 — Выйти из функции`
      },
      {
        type: "code",
        title: "Условные breakpoints",
        language: "python",
        code: `# Правый клик на breakpoint > Edit Breakpoint
# Можно задать условие

users = [
    {"id": 1, "name": "John", "active": True},
    {"id": 2, "name": "Jane", "active": False},
    {"id": 3, "name": "Bob", "active": True},
]

for user in users:
    # Условный breakpoint: user["active"] == False
    # Остановится только на Jane
    process_user(user)

# Также можно использовать breakpoint() в коде
def debug_function(data):
    # Это вызовет отладчик в этом месте
    breakpoint()
    result = process(data)
    return result`
      },
      {
        type: "code",
        title: "Отладка тестов pytest",
        language: "python",
        code: `# В VS Code: 
# 1. Откройте тестовый файл
# 2. Поставьте breakpoint
# 3. Нажмите "Debug Test" над тестом (появится после установки Python extension)

def test_user_creation():
    # Breakpoint здесь
    user_data = {"name": "Test", "email": "test@example.com"}
    
    response = api.create_user(user_data)
    
    # Breakpoint здесь — посмотреть response
    assert response.status_code == 201
    assert response.json()["name"] == "Test"

# Или из терминала с отладкой:
# python -m pytest tests/test_user.py::test_user_creation -v --pdb
# --pdb запустит отладчик при ошибке`
      }
    ],
    tips: [
      "Используйте Watch для отслеживания выражений",
      "--pdb в pytest запустит отладчик при падении теста",
      "Условные breakpoints экономят время при отладке циклов"
    ]
  },

  "1-18": {
    title: "Практика: Парсинг JSON",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Создайте программу, которая:
1. Читает JSON-файл с тестовыми пользователями
2. Фильтрует активных пользователей
3. Генерирует отчёт
4. Сохраняет результат в новый JSON-файл`
      },
      {
        type: "code",
        title: "Тестовые данные (users.json)",
        language: "json",
        code: `{
  "users": [
    {"id": 1, "name": "John Doe", "email": "john@test.com", "role": "admin", "active": true},
    {"id": 2, "name": "Jane Smith", "email": "jane@test.com", "role": "user", "active": true},
    {"id": 3, "name": "Bob Wilson", "email": "bob@test.com", "role": "user", "active": false},
    {"id": 4, "name": "Alice Brown", "email": "alice@test.com", "role": "moderator", "active": true},
    {"id": 5, "name": "Charlie Davis", "email": "charlie@test.com", "role": "user", "active": false}
  ]
}`
      },
      {
        type: "code",
        title: "Решение",
        language: "python",
        code: `import json
from pathlib import Path
from datetime import datetime

def load_users(filepath):
    """Загружает пользователей из JSON-файла."""
    with open(filepath, 'r', encoding='utf-8') as file:
        data = json.load(file)
    return data.get('users', [])

def filter_active_users(users):
    """Возвращает только активных пользователей."""
    return [user for user in users if user.get('active', False)]

def group_by_role(users):
    """Группирует пользователей по ролям."""
    roles = {}
    for user in users:
        role = user.get('role', 'unknown')
        if role not in roles:
            roles[role] = []
        roles[role].append(user['name'])
    return roles

def generate_report(users):
    """Генерирует отчёт по пользователям."""
    active_users = filter_active_users(users)
    roles = group_by_role(active_users)
    
    report = {
        'generated_at': datetime.now().isoformat(),
        'total_users': len(users),
        'active_users': len(active_users),
        'inactive_users': len(users) - len(active_users),
        'users_by_role': roles,
        'active_emails': [u['email'] for u in active_users]
    }
    
    return report

def save_report(report, filepath):
    """Сохраняет отчёт в JSON-файл."""
    with open(filepath, 'w', encoding='utf-8') as file:
        json.dump(report, file, indent=2, ensure_ascii=False)
    print(f"Отчёт сохранён: {filepath}")

# Основная программа
if __name__ == '__main__':
    # Загружаем данные
    users = load_users('users.json')
    print(f"Загружено пользователей: {len(users)}")
    
    # Генерируем отчёт
    report = generate_report(users)
    
    # Выводим в консоль
    print(f"\\nАктивных: {report['active_users']}")
    print(f"Неактивных: {report['inactive_users']}")
    print(f"\\nПо ролям: {report['users_by_role']}")
    
    # Сохраняем
    save_report(report, 'report.json')`
      }
    ],
    tips: [
      "Разбивайте код на маленькие функции",
      "Используйте .get() для безопасного доступа к ключам",
      "Добавляйте docstrings к функциям"
    ]
  }
};

export default lessonContent2;

