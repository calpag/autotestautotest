// Контент уроков курса
export const lessonContent = {
  // ===== МОДУЛЬ 1: Основы Python =====
  
  "1-1": {
    title: "Базовые команды терминала",
    sections: [
      {
        type: "text",
        title: "Зачем тестировщику терминал?",
        content: `Терминал (командная строка) — это текстовый интерфейс для управления компьютером. В автоматизации тестирования вы будете постоянно использовать терминал для:
        
• Запуска тестов
• Установки библиотек
• Работы с Git
• Навигации по проекту

Не бойтесь терминала — это просто текстовый способ делать то же, что вы делаете мышкой.`
      },
      {
        type: "code",
        title: "Основные команды навигации",
        language: "bash",
        code: `# Показать текущую директорию
pwd                    # Linux/Mac
cd                     # Windows (просто cd без аргументов)

# Перейти в папку
cd Documents           # Перейти в папку Documents
cd ..                  # Подняться на уровень выше
cd ~                   # Перейти в домашнюю папку (Linux/Mac)

# Показать содержимое папки
ls                     # Linux/Mac
dir                    # Windows

# Создать папку
mkdir my_project       # Создаёт папку my_project

# Создать файл
touch test.py          # Linux/Mac
echo. > test.py        # Windows`
      },
      {
        type: "text",
        title: "Абсолютные и относительные пути",
        content: `**Абсолютный путь** — полный путь от корня файловой системы:
• Windows: \`C:\\Users\\Name\\Projects\\test.py\`
• Linux/Mac: \`/home/name/projects/test.py\`

**Относительный путь** — путь от текущей директории:
• \`./test.py\` — файл в текущей папке
• \`../test.py\` — файл в родительской папке
• \`tests/test_login.py\` — файл в подпапке tests`
      },
      {
        type: "code",
        title: "Практические примеры",
        language: "bash",
        code: `# Создадим структуру проекта
mkdir autotest_project
cd autotest_project
mkdir tests
mkdir pages
touch requirements.txt

# Проверим структуру
ls -la                 # Linux/Mac: покажет все файлы включая скрытые
dir                    # Windows

# Результат:
# autotest_project/
# ├── tests/
# ├── pages/
# └── requirements.txt`
      }
    ],
    tips: [
      "Используйте Tab для автодополнения имён файлов и папок",
      "Стрелки вверх/вниз показывают историю команд",
      "Ctrl+C прерывает выполнение команды"
    ]
  },

  "1-2": {
    title: "Установка Python и IDE",
    sections: [
      {
        type: "text",
        title: "Какой Python устанавливать?",
        content: `Для автоматизации тестирования рекомендуется **Python 3.10+**. 

**Важно:** Не устанавливайте Python из Microsoft Store на Windows — используйте официальный установщик с python.org.

Проверить установленную версию: \`python --version\` или \`python3 --version\``
      },
      {
        type: "code",
        title: "Установка Python",
        language: "bash",
        code: `# Windows:
# 1. Скачайте установщик с https://www.python.org/downloads/
# 2. ВАЖНО: Поставьте галочку "Add Python to PATH"
# 3. Нажмите "Install Now"

# Проверка установки:
python --version       # Python 3.11.5

# Linux (Ubuntu/Debian):
sudo apt update
sudo apt install python3 python3-pip

# Mac:
brew install python3`
      },
      {
        type: "text",
        title: "Выбор IDE: VS Code vs PyCharm",
        content: `**VS Code** (рекомендуется для начала):
• Бесплатный и лёгкий
• Расширение Python от Microsoft
• Быстро запускается

**PyCharm Community** (для продвинутых):
• Мощные инструменты рефакторинга
• Встроенный дебаггер
• Лучшая интеграция с pytest

Для курса подойдёт любой вариант. VS Code проще для старта.`
      },
      {
        type: "code",
        title: "Настройка VS Code",
        language: "bash",
        code: `# Установите расширения:
# 1. Python (Microsoft)
# 2. Pylance (Microsoft)

# Создайте тестовый файл hello.py:
print("Hello, QA!")

# Запуск через терминал VS Code:
python hello.py

# Или нажмите F5 для запуска с отладкой`
      }
    ],
    tips: [
      "Всегда добавляйте Python в PATH при установке",
      "Используйте терминал внутри VS Code (Ctrl+`)",
      "Установите тему и настройте шрифт под себя — вы будете много работать в IDE"
    ]
  },

  "1-3": {
    title: "Виртуальные окружения (venv)",
    sections: [
      {
        type: "text",
        title: "Зачем нужны виртуальные окружения?",
        content: `Представьте: у вас два проекта. Первый использует selenium 4.0, второй — selenium 3.0. Без виртуальных окружений они будут конфликтовать.

**Виртуальное окружение (venv)** — это изолированная копия Python со своими библиотеками для каждого проекта.

Преимущества:
• Каждый проект имеет свои версии библиотек
• Нет конфликтов между проектами
• Легко воспроизвести окружение на другом компьютере`
      },
      {
        type: "code",
        title: "Создание и активация venv",
        language: "bash",
        code: `# Создание виртуального окружения
python -m venv venv

# Активация (Windows PowerShell)
.\\venv\\Scripts\\Activate.ps1

# Активация (Windows CMD)
venv\\Scripts\\activate.bat

# Активация (Linux/Mac)
source venv/bin/activate

# После активации в терминале появится (venv):
# (venv) PS C:\\Projects\\autotest>

# Деактивация
deactivate`
      },
      {
        type: "text",
        title: "Проблемы с PowerShell",
        content: `Если при активации venv получаете ошибку "execution of scripts is disabled", выполните в PowerShell от администратора:

\`\`\`
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
\`\`\`

Или используйте CMD вместо PowerShell.`
      },
      {
        type: "code",
        title: "Полный пример создания проекта",
        language: "bash",
        code: `# 1. Создаём папку проекта
mkdir my_autotest_project
cd my_autotest_project

# 2. Создаём виртуальное окружение
python -m venv venv

# 3. Активируем его
# Windows:
.\\venv\\Scripts\\Activate.ps1

# 4. Проверяем, что pip указывает на venv
pip --version
# pip 23.0 from ...\\venv\\lib\\site-packages\\pip

# 5. Теперь можно устанавливать библиотеки
pip install pytest`
      }
    ],
    tips: [
      "Всегда создавайте venv в корне проекта",
      "Добавьте папку venv в .gitignore",
      "Не забывайте активировать venv перед работой с проектом"
    ]
  },

  "1-4": {
    title: "pip и requirements.txt",
    sections: [
      {
        type: "text",
        title: "Что такое pip?",
        content: `**pip** — это менеджер пакетов Python. С его помощью вы устанавливаете библиотеки из PyPI (Python Package Index) — огромного хранилища Python-библиотек.

Основные команды:
• \`pip install package\` — установить пакет
• \`pip uninstall package\` — удалить пакет  
• \`pip list\` — показать установленные пакеты
• \`pip freeze\` — показать пакеты с версиями`
      },
      {
        type: "code",
        title: "Установка библиотек",
        language: "bash",
        code: `# Установка последней версии
pip install pytest

# Установка конкретной версии
pip install selenium==4.15.0

# Установка с минимальной версией
pip install requests>=2.28.0

# Обновление пакета
pip install --upgrade pytest

# Удаление пакета
pip uninstall selenium

# Показать информацию о пакете
pip show pytest`
      },
      {
        type: "text",
        title: "requirements.txt — список зависимостей",
        content: `**requirements.txt** — это файл со списком всех библиотек проекта. Он позволяет любому разработчику быстро установить все нужные зависимости одной командой.

Это критически важно для командной работы и CI/CD.`
      },
      {
        type: "code",
        title: "Работа с requirements.txt",
        language: "bash",
        code: `# Создать requirements.txt из текущего окружения
pip freeze > requirements.txt

# Содержимое файла:
# pytest==7.4.0
# selenium==4.15.0
# requests==2.31.0

# Установить все зависимости из файла
pip install -r requirements.txt

# Рекомендуемый requirements.txt для автотестов:
# pytest==7.4.0
# pytest-html==4.1.1
# selenium==4.15.0
# requests==2.31.0
# webdriver-manager==4.0.1`
      }
    ],
    tips: [
      "Всегда фиксируйте версии библиотек в requirements.txt",
      "Обновляйте requirements.txt после установки новых пакетов",
      "Создавайте отдельный requirements-dev.txt для инструментов разработки"
    ]
  },

  "1-5": {
    title: "Переменные и типы данных",
    sections: [
      {
        type: "text",
        title: "Что такое переменная?",
        content: `**Переменная** — это именованное место в памяти для хранения данных. В Python не нужно объявлять тип переменной — он определяется автоматически.

Правила именования:
• Используйте snake_case: \`user_name\`, \`test_result\`
• Имя должно описывать содержимое
• Нельзя начинать с цифры
• Нельзя использовать зарезервированные слова (if, for, class...)`
      },
      {
        type: "code",
        title: "Основные типы данных",
        language: "python",
        code: `# Строки (str) — текст
user_name = "Тестировщик"
email = 'test@example.com'
multiline = """Это
многострочный
текст"""

# Числа
age = 25                    # int — целое число
salary = 75000.50          # float — дробное число

# Булевы значения (bool) — True/False
is_active = True
has_bugs = False

# None — отсутствие значения
result = None

# Проверка типа
print(type(user_name))     # <class 'str'>
print(type(age))           # <class 'int'>
print(type(is_active))     # <class 'bool'>`
      },
      {
        type: "text",
        title: "Преобразование типов",
        content: `Иногда нужно преобразовать один тип в другой. Это называется **приведение типов** (type casting).`
      },
      {
        type: "code",
        title: "Примеры преобразования",
        language: "python",
        code: `# Строка в число
age_str = "25"
age_int = int(age_str)     # 25

# Число в строку
count = 42
count_str = str(count)     # "42"

# Строка в дробное число
price = float("99.99")     # 99.99

# Число в булево
bool(0)                    # False
bool(1)                    # True
bool(-5)                   # True

# Строка в булево
bool("")                   # False (пустая строка)
bool("hello")              # True (непустая строка)`
      }
    ],
    tips: [
      "Используйте осмысленные имена переменных",
      "В Python всё — объект, даже числа и строки",
      "None часто используется как значение по умолчанию"
    ]
  },

  "1-6": {
    title: "Строки и f-strings",
    sections: [
      {
        type: "text",
        title: "Работа со строками",
        content: `Строки в Python — неизменяемые последовательности символов. Вы можете создавать их с помощью одинарных или двойных кавычек.

Строки поддерживают множество полезных операций для работы с тестовыми данными.`
      },
      {
        type: "code",
        title: "Создание и базовые операции",
        language: "python",
        code: `# Создание строк
name = "Python"
message = 'Hello, World!'

# Конкатенация (сложение строк)
full_name = "John" + " " + "Doe"    # "John Doe"

# Повторение
line = "-" * 20                      # "--------------------"

# Длина строки
length = len("Python")               # 6

# Доступ по индексу (начинается с 0)
first_char = "Python"[0]             # "P"
last_char = "Python"[-1]             # "n"

# Срезы (slice)
text = "Hello, World!"
text[0:5]                            # "Hello"
text[7:]                             # "World!"
text[:5]                             # "Hello"`
      },
      {
        type: "text",
        title: "f-strings — современное форматирование",
        content: `**f-strings** (formatted string literals) — самый удобный способ вставлять переменные в строку. Появились в Python 3.6.`
      },
      {
        type: "code",
        title: "f-strings в действии",
        language: "python",
        code: `name = "Анна"
role = "QA Engineer"
years = 3

# f-string — просто добавьте f перед кавычками
intro = f"Меня зовут {name}, я {role}"
print(intro)   # "Меня зовут Анна, я QA Engineer"

# Выражения внутри {}
experience = f"Опыт: {years} {'год' if years == 1 else 'года'}"

# Форматирование чисел
price = 1234.5678
formatted = f"Цена: {price:.2f} руб."    # "Цена: 1234.57 руб."

# Ширина поля
for i in range(1, 4):
    print(f"Тест #{i:02d}")    # Тест #01, Тест #02, Тест #03`
      },
      {
        type: "code",
        title: "Полезные методы строк",
        language: "python",
        code: `text = "  Hello, World!  "

# Убрать пробелы
text.strip()           # "Hello, World!"
text.lstrip()          # "Hello, World!  "
text.rstrip()          # "  Hello, World!"

# Регистр
text.lower()           # "  hello, world!  "
text.upper()           # "  HELLO, WORLD!  "
text.title()           # "  Hello, World!  "

# Замена
text.replace("World", "Python")

# Поиск
text.find("World")     # 9 (индекс начала)
"World" in text        # True

# Разделение и объединение
data = "apple,banana,cherry"
fruits = data.split(",")           # ['apple', 'banana', 'cherry']
result = " - ".join(fruits)        # "apple - banana - cherry"

# Проверки
"123".isdigit()        # True
"abc".isalpha()        # True
"test@mail.com".endswith(".com")  # True`
      }
    ],
    tips: [
      "Используйте f-strings вместо конкатенации и .format()",
      "strip() незаменим при работе с пользовательским вводом",
      "split() и join() часто используются для парсинга данных"
    ]
  },

  "1-7": {
    title: "Условия (if/elif/else)",
    sections: [
      {
        type: "text",
        title: "Ветвление программы",
        content: `Условные операторы позволяют программе принимать решения. В зависимости от условия выполняется тот или иной блок кода.

Это основа логики тестов — проверка ожидаемых и фактических результатов.`
      },
      {
        type: "code",
        title: "Синтаксис if/elif/else",
        language: "python",
        code: `# Простое условие
status_code = 200

if status_code == 200:
    print("Успех!")

# if-else
age = 17

if age >= 18:
    print("Доступ разрешён")
else:
    print("Доступ запрещён")

# if-elif-else (множественный выбор)
score = 75

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Оценка: {grade}")  # Оценка: C`
      },
      {
        type: "code",
        title: "Операторы сравнения",
        language: "python",
        code: `# Сравнение
x == y      # Равно
x != y      # Не равно
x > y       # Больше
x < y       # Меньше
x >= y      # Больше или равно
x <= y      # Меньше или равно

# Логические операторы
x and y     # И — оба условия истинны
x or y      # ИЛИ — хотя бы одно истинно
not x       # НЕ — инверсия

# Примеры
age = 25
has_license = True

if age >= 18 and has_license:
    print("Можно водить")

# Проверка на вхождение
status = "active"
if status in ["active", "pending"]:
    print("Статус допустим")

# Проверка на None
result = None
if result is None:
    print("Результат отсутствует")`
      },
      {
        type: "code",
        title: "Практические примеры для тестов",
        language: "python",
        code: `# Проверка статус-кода API
def check_response(status_code):
    if status_code == 200:
        return "OK"
    elif status_code == 201:
        return "Created"
    elif status_code == 400:
        return "Bad Request"
    elif status_code == 401:
        return "Unauthorized"
    elif status_code == 404:
        return "Not Found"
    elif status_code >= 500:
        return "Server Error"
    else:
        return f"Unknown status: {status_code}"

# Проверка элемента на странице
def verify_element(element):
    if element is None:
        return "Element not found"
    elif not element.is_displayed():
        return "Element not visible"
    elif not element.is_enabled():
        return "Element disabled"
    else:
        return "Element ready"`
      }
    ],
    tips: [
      "Используйте is для сравнения с None (if x is None)",
      "Избегайте глубокой вложенности — выносите логику в функции",
      "В Python отступы определяют блоки кода — используйте 4 пробела"
    ]
  },

  "1-8": {
    title: "Циклы (for, while)",
    sections: [
      {
        type: "text",
        title: "Зачем нужны циклы?",
        content: `Циклы позволяют выполнять код многократно. В автотестах циклы используются для:

• Перебора тестовых данных
• Ожидания загрузки элементов
• Повторных попыток при сбоях
• Обработки списков результатов`
      },
      {
        type: "code",
        title: "Цикл for",
        language: "python",
        code: `# Перебор списка
browsers = ["chrome", "firefox", "edge"]

for browser in browsers:
    print(f"Тестирование в {browser}")

# Перебор с индексом
for i, browser in enumerate(browsers):
    print(f"{i + 1}. {browser}")
# 1. chrome
# 2. firefox
# 3. edge

# Цикл по диапазону чисел
for i in range(5):           # 0, 1, 2, 3, 4
    print(f"Итерация {i}")

for i in range(1, 6):        # 1, 2, 3, 4, 5
    print(f"Тест #{i}")

# Перебор словаря
config = {"timeout": 30, "retries": 3}

for key, value in config.items():
    print(f"{key}: {value}")`
      },
      {
        type: "code",
        title: "Цикл while",
        language: "python",
        code: `# Базовый while
count = 0
while count < 5:
    print(f"Count: {count}")
    count += 1

# Ожидание с таймаутом (паттерн для тестов)
import time

def wait_for_element(timeout=10):
    """Ждём появления элемента"""
    start_time = time.time()
    
    while time.time() - start_time < timeout:
        element = find_element()  # Ваша функция поиска
        if element:
            return element
        time.sleep(0.5)  # Пауза между попытками
    
    return None  # Таймаут истёк`
      },
      {
        type: "code",
        title: "break и continue",
        language: "python",
        code: `# break — выход из цикла
for i in range(100):
    if i == 5:
        break        # Выходим при i == 5
    print(i)         # Выведет 0, 1, 2, 3, 4

# continue — пропуск итерации
for i in range(5):
    if i == 2:
        continue     # Пропускаем i == 2
    print(i)         # Выведет 0, 1, 3, 4

# Практический пример: поиск первого валидного элемента
elements = ["invalid", "", "valid_data", "another"]

for element in elements:
    if not element:
        continue     # Пропускаем пустые
    if element.startswith("valid"):
        print(f"Найдено: {element}")
        break`
      },
      {
        type: "code",
        title: "List Comprehension",
        language: "python",
        code: `# Обычный способ
squares = []
for x in range(5):
    squares.append(x ** 2)

# List Comprehension — короче и быстрее
squares = [x ** 2 for x in range(5)]
# [0, 1, 4, 9, 16]

# С условием
even_squares = [x ** 2 for x in range(10) if x % 2 == 0]
# [0, 4, 16, 36, 64]

# Практический пример: извлечение данных
users = [
    {"name": "John", "active": True},
    {"name": "Jane", "active": False},
    {"name": "Bob", "active": True},
]

active_names = [u["name"] for u in users if u["active"]]
# ["John", "Bob"]`
      }
    ],
    tips: [
      "for используется чаще — когда знаем количество итераций",
      "while — когда не знаем заранее сколько итераций нужно",
      "List comprehension — питонический способ создания списков"
    ]
  },

  "1-9": {
    title: "Списки и словари",
    sections: [
      {
        type: "text",
        title: "Коллекции данных",
        content: `**Списки (list)** и **словари (dict)** — основные структуры данных в Python. Они используются повсюду в автотестах:

• Списки — для хранения однотипных данных (тестовые случаи, элементы страницы)
• Словари — для структурированных данных (конфиги, JSON-ответы API)`
      },
      {
        type: "code",
        title: "Списки (list)",
        language: "python",
        code: `# Создание списка
browsers = ["chrome", "firefox", "edge"]
empty_list = []
numbers = [1, 2, 3, 4, 5]

# Доступ по индексу
browsers[0]        # "chrome"
browsers[-1]       # "edge" (последний)

# Изменение элемента
browsers[0] = "Chrome"

# Добавление элементов
browsers.append("safari")              # В конец
browsers.insert(0, "opera")            # По индексу

# Удаление элементов
browsers.remove("firefox")             # По значению
deleted = browsers.pop()               # Удалить последний
del browsers[0]                        # По индексу

# Срезы
numbers = [0, 1, 2, 3, 4, 5]
numbers[1:4]       # [1, 2, 3]
numbers[:3]        # [0, 1, 2]
numbers[3:]        # [3, 4, 5]
numbers[::2]       # [0, 2, 4] — каждый второй

# Полезные методы
len(numbers)       # Длина: 6
numbers.sort()     # Сортировка на месте
sorted(numbers)    # Новый отсортированный список
numbers.reverse()  # Развернуть`
      },
      {
        type: "code",
        title: "Словари (dict)",
        language: "python",
        code: `# Создание словаря
user = {
    "name": "John",
    "email": "john@test.com",
    "age": 30,
    "roles": ["admin", "user"]
}

# Доступ к значениям
user["name"]              # "John"
user.get("name")          # "John"
user.get("phone", "N/A")  # "N/A" — значение по умолчанию

# Изменение и добавление
user["age"] = 31                    # Изменить
user["phone"] = "+7999123456"       # Добавить новый ключ

# Удаление
del user["phone"]
removed = user.pop("age")           # Удалить и вернуть значение

# Проверка наличия ключа
if "email" in user:
    print(user["email"])

# Перебор словаря
for key in user:
    print(f"{key}: {user[key]}")

for key, value in user.items():
    print(f"{key}: {value}")

# Только ключи или значения
user.keys()       # dict_keys(['name', 'email', 'roles'])
user.values()     # dict_values(['John', 'john@test.com', [...]])`
      },
      {
        type: "code",
        title: "Практические примеры",
        language: "python",
        code: `# Тестовые данные как список словарей
test_users = [
    {"username": "admin", "password": "admin123", "role": "admin"},
    {"username": "user1", "password": "user123", "role": "user"},
    {"username": "guest", "password": "guest123", "role": "guest"},
]

# Перебор тестовых данных
for user in test_users:
    print(f"Testing login for {user['username']}...")

# Конфигурация браузера
browser_config = {
    "browser": "chrome",
    "headless": True,
    "timeout": 30,
    "window_size": {"width": 1920, "height": 1080}
}

# Ответ API как вложенный словарь
api_response = {
    "status": "success",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe"
        }
    }
}

# Безопасный доступ к вложенным данным
user_name = api_response.get("data", {}).get("user", {}).get("name")
print(user_name)  # "John Doe"`
      }
    ],
    tips: [
      "Используйте .get() для безопасного доступа к ключам словаря",
      "Списки изменяемы — будьте осторожны с передачей в функции",
      "Для JSON-данных из API почти всегда используются словари"
    ]
  }
};

export default lessonContent;

