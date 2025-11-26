// Контент уроков — Модуль 4 (UI тестирование с Selenium)

export const lessonContent5 = {
  "4-1": {
    title: "Установка Selenium",
    sections: [
      {
        type: "text",
        title: "Что такое Selenium?",
        content: `**Selenium WebDriver** — это инструмент для автоматизации браузера. Он позволяет программно управлять браузером: открывать страницы, кликать на элементы, заполнять формы.

**Компоненты Selenium:**
• **Selenium WebDriver** — библиотека для управления браузером
• **WebDriver** — драйвер конкретного браузера (ChromeDriver, GeckoDriver)
• **Браузер** — Chrome, Firefox, Edge, Safari

**Selenium подходит для:**
• Функционального тестирования UI
• End-to-end тестирования
• Тестирования кроссбраузерности
• Скрейпинга веб-страниц`
      },
      {
        type: "code",
        title: "Установка",
        language: "bash",
        code: `# Установка Selenium
pip install selenium

# Для автоматического управления драйверами (рекомендуется!)
pip install webdriver-manager

# Проверка версии
python -c "import selenium; print(selenium.__version__)"
# 4.15.0`
      },
      {
        type: "code",
        title: "Первый скрипт",
        language: "python",
        code: `from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

# Автоматическая установка драйвера
service = Service(ChromeDriverManager().install())
driver = webdriver.Chrome(service=service)

# Открываем страницу
driver.get("https://www.google.com")

# Получаем заголовок
print(driver.title)  # "Google"

# Закрываем браузер
driver.quit()`
      },
      {
        type: "code",
        title: "Настройка ChromeOptions",
        language: "python",
        code: `from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

# Настройки браузера
options = Options()
options.add_argument("--start-maximized")      # Открыть на весь экран
# options.add_argument("--headless")           # Без GUI (для CI)
options.add_argument("--disable-notifications") # Отключить уведомления
options.add_argument("--disable-gpu")          # Для стабильности
options.add_argument("--no-sandbox")           # Для Docker

# Создание драйвера
service = Service(ChromeDriverManager().install())
driver = webdriver.Chrome(service=service, options=options)

# Неявное ожидание (для всех элементов)
driver.implicitly_wait(10)  # секунд

# Работа с браузером
driver.get("https://example.com")
print(driver.current_url)
print(driver.title)

# Всегда закрывайте браузер!
driver.quit()`
      },
      {
        type: "code",
        title: "Базовая структура теста",
        language: "python",
        code: `# test_example.py
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

@pytest.fixture
def browser():
    """Фикстура для браузера."""
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service)
    driver.implicitly_wait(10)
    driver.maximize_window()
    
    yield driver
    
    driver.quit()

def test_google_title(browser):
    """Проверяем заголовок Google."""
    browser.get("https://www.google.com")
    assert "Google" in browser.title

def test_example_page(browser):
    """Проверяем example.com."""
    browser.get("https://example.com")
    assert "Example Domain" in browser.title`
      }
    ],
    tips: [
      "webdriver-manager автоматически скачивает нужный драйвер",
      "Всегда закрывайте браузер через driver.quit()",
      "implicitly_wait задаёт ожидание по умолчанию"
    ]
  },

  "4-2": {
    title: "Поиск элементов",
    sections: [
      {
        type: "text",
        title: "Локаторы в Selenium",
        content: `**Локатор** — это способ найти элемент на странице. Selenium поддерживает несколько типов локаторов:

• **ID** — самый надёжный, если есть уникальный ID
• **Name** — атрибут name
• **Class Name** — CSS-класс
• **Tag Name** — HTML-тег
• **Link Text** — текст ссылки
• **Partial Link Text** — часть текста ссылки
• **CSS Selector** — CSS-селектор
• **XPath** — язык запросов к XML/HTML

**Приоритет выбора локатора:**
1. ID (если уникальный)
2. Name (если уникальный)
3. CSS Selector (для сложных случаев)
4. XPath (когда CSS не справляется)`
      },
      {
        type: "code",
        title: "Методы поиска",
        language: "python",
        code: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("https://example.com")

# По ID
element = driver.find_element(By.ID, "login-button")

# По Name
element = driver.find_element(By.NAME, "username")

# По Class Name (один класс!)
element = driver.find_element(By.CLASS_NAME, "submit-btn")

# По Tag Name
elements = driver.find_elements(By.TAG_NAME, "input")

# По тексту ссылки
link = driver.find_element(By.LINK_TEXT, "More information...")
link = driver.find_element(By.PARTIAL_LINK_TEXT, "More info")

# По CSS селектору
element = driver.find_element(By.CSS_SELECTOR, "input[type='email']")
element = driver.find_element(By.CSS_SELECTOR, ".login-form #submit")

# По XPath
element = driver.find_element(By.XPATH, "//button[@type='submit']")
element = driver.find_element(By.XPATH, "//div[@class='container']//input")`
      },
      {
        type: "code",
        title: "find_element vs find_elements",
        language: "python",
        code: `from selenium.webdriver.common.by import By
from selenium.common.exceptions import NoSuchElementException

# find_element — возвращает ОДИН элемент
# Если не найден — выбрасывает NoSuchElementException
try:
    element = driver.find_element(By.ID, "login")
except NoSuchElementException:
    print("Элемент не найден!")

# find_elements — возвращает СПИСОК элементов
# Если не найдены — возвращает пустой список []
elements = driver.find_elements(By.CLASS_NAME, "item")
print(f"Найдено {len(elements)} элементов")

for element in elements:
    print(element.text)

# Проверка существования элемента
def element_exists(driver, locator):
    elements = driver.find_elements(*locator)
    return len(elements) > 0

LOGIN_BUTTON = (By.ID, "login")
if element_exists(driver, LOGIN_BUTTON):
    driver.find_element(*LOGIN_BUTTON).click()`
      },
      {
        type: "code",
        title: "CSS селекторы",
        language: "python",
        code: `# По тегу
driver.find_element(By.CSS_SELECTOR, "button")

# По классу
driver.find_element(By.CSS_SELECTOR, ".login-btn")

# По ID
driver.find_element(By.CSS_SELECTOR, "#submit-form")

# По атрибуту
driver.find_element(By.CSS_SELECTOR, "input[type='email']")
driver.find_element(By.CSS_SELECTOR, "a[href='/login']")
driver.find_element(By.CSS_SELECTOR, "[data-testid='submit']")

# Комбинации
driver.find_element(By.CSS_SELECTOR, "form.login input[name='email']")
driver.find_element(By.CSS_SELECTOR, "div.container > button.primary")

# Псевдоклассы
driver.find_element(By.CSS_SELECTOR, "li:first-child")
driver.find_element(By.CSS_SELECTOR, "tr:nth-child(2)")
driver.find_element(By.CSS_SELECTOR, "input:not([disabled])")

# Частичное совпадение атрибута
driver.find_element(By.CSS_SELECTOR, "[class*='btn']")    # Содержит
driver.find_element(By.CSS_SELECTOR, "[class^='nav']")    # Начинается
driver.find_element(By.CSS_SELECTOR, "[class$='active']") # Заканчивается`
      },
      {
        type: "code",
        title: "XPath",
        language: "python",
        code: `# Абсолютный путь (не рекомендуется!)
driver.find_element(By.XPATH, "/html/body/div/form/input")

# Относительный путь (рекомендуется)
driver.find_element(By.XPATH, "//input[@id='email']")
driver.find_element(By.XPATH, "//button[@type='submit']")

# По тексту
driver.find_element(By.XPATH, "//button[text()='Submit']")
driver.find_element(By.XPATH, "//a[text()='Login']")

# Частичное совпадение текста
driver.find_element(By.XPATH, "//button[contains(text(), 'Submit')]")
driver.find_element(By.XPATH, "//*[contains(@class, 'btn-primary')]")

# Родитель/потомок
driver.find_element(By.XPATH, "//div[@class='form']//input")  # Любой потомок
driver.find_element(By.XPATH, "//div[@class='form']/input")   # Прямой потомок
driver.find_element(By.XPATH, "//input/parent::div")          # Родитель

# Соседние элементы
driver.find_element(By.XPATH, "//label[text()='Email']/following-sibling::input")

# AND/OR условия
driver.find_element(By.XPATH, "//input[@type='text' and @name='email']")
driver.find_element(By.XPATH, "//button[@class='btn' or @class='button']")

# Индекс (начинается с 1!)
driver.find_element(By.XPATH, "(//button)[1]")  # Первый
driver.find_element(By.XPATH, "(//button)[last()]")  # Последний`
      }
    ],
    tips: [
      "Используйте data-testid атрибуты для стабильных локаторов",
      "CSS селекторы обычно быстрее XPath",
      "Избегайте абсолютных XPath путей"
    ]
  },

  "4-3": {
    title: "XPath vs CSS селекторы",
    sections: [
      {
        type: "text",
        title: "Когда что использовать?",
        content: `**CSS селекторы** — быстрее, проще, читаемее.
Используйте для:
• Поиска по атрибутам
• Поиска по классам и ID
• Большинства задач

**XPath** — мощнее, гибче, но медленнее.
Используйте когда нужно:
• Искать по тексту элемента
• Двигаться вверх по DOM (к родителю)
• Сложная логика (AND/OR)
• Искать соседние элементы`
      },
      {
        type: "code",
        title: "Сравнение синтаксиса",
        language: "python",
        code: `# ===== CSS =====
# Проще и читаемее

# По классу
"div.container"
".login-form"

# По ID
"#submit-button"

# По атрибуту
"input[type='email']"
"[data-testid='login']"

# Потомки
"div.form input"       # Любой потомок
"div.form > input"     # Прямой потомок

# Несколько классов
".btn.primary"

# ===== XPath =====
# Мощнее, но сложнее

# По классу
"//div[@class='container']"
"//*[contains(@class, 'login-form')]"

# По ID
"//*[@id='submit-button']"

# По атрибуту
"//input[@type='email']"
"//*[@data-testid='login']"

# Потомки
"//div[@class='form']//input"  # Любой потомок
"//div[@class='form']/input"   # Прямой потомок

# Несколько классов
"//*[contains(@class, 'btn') and contains(@class, 'primary')]"`
      },
      {
        type: "code",
        title: "XPath: уникальные возможности",
        language: "python",
        code: `# ===== Только XPath может: =====

# 1. Поиск по тексту
driver.find_element(By.XPATH, "//button[text()='Войти']")
driver.find_element(By.XPATH, "//span[contains(text(), 'Добро пожаловать')]")

# 2. Движение вверх к родителю
driver.find_element(By.XPATH, "//input[@id='email']/parent::div")
driver.find_element(By.XPATH, "//input[@id='email']/ancestor::form")

# 3. Соседние элементы
# Найти input после label "Email"
driver.find_element(By.XPATH, "//label[text()='Email']/following-sibling::input")
# Найти элемент перед кнопкой
driver.find_element(By.XPATH, "//button/preceding-sibling::*[1]")

# 4. Сложные условия
driver.find_element(By.XPATH, 
    "//div[@class='form' and not(contains(@class, 'disabled'))]//button"
)

# 5. Позиция в списке
driver.find_element(By.XPATH, "(//tr)[2]")        # Второй tr
driver.find_element(By.XPATH, "(//td)[last()]")   # Последний td`
      },
      {
        type: "code",
        title: "Практические примеры",
        language: "python",
        code: `from selenium.webdriver.common.by import By

# Локаторы для страницы логина
class LoginPageLocators:
    # Предпочитаем CSS где возможно
    EMAIL_INPUT = (By.CSS_SELECTOR, "input[type='email']")
    PASSWORD_INPUT = (By.CSS_SELECTOR, "input[type='password']")
    LOGIN_BUTTON = (By.CSS_SELECTOR, "button[type='submit']")
    
    # XPath для текста
    ERROR_MESSAGE = (By.XPATH, "//div[contains(@class, 'error')]")
    
    # XPath для сложных случаев
    REMEMBER_ME_CHECKBOX = (By.XPATH, 
        "//label[contains(text(), 'Запомнить меня')]/preceding-sibling::input"
    )

# Локаторы для таблицы
class TableLocators:
    # Все строки таблицы
    ALL_ROWS = (By.CSS_SELECTOR, "table tbody tr")
    
    # Конкретная ячейка (XPath с индексами)
    def cell(row, col):
        return (By.XPATH, f"//table//tr[{row}]/td[{col}]")
    
    # Строка с конкретным текстом
    def row_with_text(text):
        return (By.XPATH, f"//tr[td[contains(text(), '{text}')]]")`
      }
    ],
    tips: [
      "Начинайте с CSS, переходите на XPath при необходимости",
      "XPath индексы начинаются с 1, не с 0",
      "Для поиска по тексту — только XPath"
    ]
  },

  "4-4": {
    title: "Действия с элементами",
    sections: [
      {
        type: "text",
        title: "Основные действия",
        content: `После нахождения элемента можно выполнять различные действия:

• **click()** — клик по элементу
• **send_keys()** — ввод текста
• **clear()** — очистка поля
• **submit()** — отправка формы
• **get_attribute()** — получение атрибута
• **text** — получение текста
• **is_displayed()** — видим ли элемент
• **is_enabled()** — активен ли элемент`
      },
      {
        type: "code",
        title: "Клики и ввод текста",
        language: "python",
        code: `from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

# Найти элемент
email_input = driver.find_element(By.ID, "email")

# Очистить поле
email_input.clear()

# Ввести текст
email_input.send_keys("user@example.com")

# Ввод с клавишами
password_input = driver.find_element(By.ID, "password")
password_input.send_keys("secret123")
password_input.send_keys(Keys.TAB)  # Нажать Tab

# Enter для отправки
password_input.send_keys(Keys.ENTER)

# Или клик по кнопке
login_button = driver.find_element(By.ID, "login")
login_button.click()

# Submit формы
form = driver.find_element(By.TAG_NAME, "form")
form.submit()

# Комбинации клавиш
from selenium.webdriver.common.action_chains import ActionChains
actions = ActionChains(driver)
actions.key_down(Keys.CONTROL).send_keys('a').key_up(Keys.CONTROL).perform()`
      },
      {
        type: "code",
        title: "Получение информации об элементе",
        language: "python",
        code: `element = driver.find_element(By.ID, "username")

# Текст элемента
text = element.text
print(f"Text: {text}")

# Значение атрибута
value = element.get_attribute("value")       # Значение input
href = element.get_attribute("href")         # Ссылка
classes = element.get_attribute("class")     # CSS классы
data_id = element.get_attribute("data-id")   # data-атрибут

# Свойства элемента
tag = element.tag_name                       # "input", "div", etc.
size = element.size                          # {'width': 100, 'height': 30}
location = element.location                  # {'x': 10, 'y': 20}

# Проверки состояния
is_visible = element.is_displayed()  # Виден ли на странице
is_enabled = element.is_enabled()    # Активен ли (не disabled)
is_selected = element.is_selected()  # Выбран ли (для checkbox/radio)

# Пример проверки в тесте
def test_login_button_enabled():
    button = driver.find_element(By.ID, "login")
    assert button.is_enabled(), "Кнопка должна быть активна"
    assert button.is_displayed(), "Кнопка должна быть видима"`
      },
      {
        type: "code",
        title: "ActionChains для сложных действий",
        language: "python",
        code: `from selenium.webdriver.common.action_chains import ActionChains

actions = ActionChains(driver)

# Наведение мыши (hover)
menu = driver.find_element(By.CLASS_NAME, "dropdown-menu")
actions.move_to_element(menu).perform()

# Двойной клик
element = driver.find_element(By.ID, "editable")
actions.double_click(element).perform()

# Правый клик (контекстное меню)
actions.context_click(element).perform()

# Drag and Drop
source = driver.find_element(By.ID, "draggable")
target = driver.find_element(By.ID, "droppable")
actions.drag_and_drop(source, target).perform()

# Цепочка действий
actions.move_to_element(menu)\\
       .click()\\
       .send_keys("search text")\\
       .send_keys(Keys.ENTER)\\
       .perform()

# Удержание клавиши
actions.key_down(Keys.SHIFT)\\
       .click(element1)\\
       .click(element2)\\
       .key_up(Keys.SHIFT)\\
       .perform()`
      }
    ],
    tips: [
      "clear() перед send_keys() для очистки поля",
      "ActionChains нужен для hover, drag-drop, правого клика",
      "is_displayed() проверяет видимость, не наличие в DOM"
    ]
  },

  "4-5": {
    title: "Ожидания",
    sections: [
      {
        type: "text",
        title: "Зачем нужны ожидания?",
        content: `Веб-страницы загружаются не мгновенно. Без ожиданий тесты будут падать из-за того, что элемент ещё не появился.

**Типы ожиданий:**

• **Неявные (Implicit Wait)** — глобальное ожидание для всех элементов
• **Явные (Explicit Wait)** — ожидание конкретного условия
• **time.sleep()** — жёсткая пауза (НЕ рекомендуется!)

**Рекомендация:** Используйте явные ожидания — они точнее и быстрее.`
      },
      {
        type: "code",
        title: "Неявные ожидания",
        language: "python",
        code: `from selenium import webdriver

driver = webdriver.Chrome()

# Установка неявного ожидания (один раз)
driver.implicitly_wait(10)  # секунд

# Теперь ВСЕ find_element будут ждать до 10 секунд
element = driver.find_element(By.ID, "dynamic-element")

# Проблемы неявных ожиданий:
# 1. Применяется ко всем элементам одинаково
# 2. Ждёт только появления, не состояния
# 3. Может замедлить тесты

# Лучше использовать явные ожидания!`
      },
      {
        type: "code",
        title: "Явные ожидания (WebDriverWait)",
        language: "python",
        code: `from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)  # Максимум 10 секунд

# Ждать появления элемента
element = wait.until(
    EC.presence_of_element_located((By.ID, "my-element"))
)

# Ждать видимости элемента
element = wait.until(
    EC.visibility_of_element_located((By.ID, "my-element"))
)

# Ждать кликабельности
element = wait.until(
    EC.element_to_be_clickable((By.ID, "submit-button"))
)

# Ждать исчезновения элемента
wait.until(
    EC.invisibility_of_element_located((By.CLASS_NAME, "loading"))
)

# Ждать текст в элементе
wait.until(
    EC.text_to_be_present_in_element((By.ID, "status"), "Completed")
)`
      },
      {
        type: "code",
        title: "Все условия Expected Conditions",
        language: "python",
        code: `from selenium.webdriver.support import expected_conditions as EC

# === Элементы ===
EC.presence_of_element_located(locator)     # Элемент в DOM
EC.visibility_of_element_located(locator)   # Элемент видим
EC.element_to_be_clickable(locator)         # Можно кликнуть
EC.invisibility_of_element_located(locator) # Элемент скрыт
EC.presence_of_all_elements_located(locator) # Все элементы в DOM

# === Текст ===
EC.text_to_be_present_in_element(locator, text)
EC.text_to_be_present_in_element_value(locator, text)

# === Страница ===
EC.title_is(title)                          # Точный заголовок
EC.title_contains(text)                     # Часть заголовка
EC.url_contains(text)                       # URL содержит
EC.url_to_be(url)                          # Точный URL

# === Фреймы и алерты ===
EC.frame_to_be_available_and_switch_to_it(locator)
EC.alert_is_present()

# === Состояние ===
EC.element_to_be_selected(element)
EC.element_selection_state_to_be(element, is_selected)
EC.staleness_of(element)                   # Элемент удалён из DOM`
      },
      {
        type: "code",
        title: "Кастомные условия",
        language: "python",
        code: `from selenium.webdriver.support.ui import WebDriverWait

# Кастомное условие как лямбда
wait = WebDriverWait(driver, 10)

# Ждать когда элементов станет больше 5
wait.until(
    lambda d: len(d.find_elements(By.CLASS_NAME, "item")) > 5
)

# Ждать когда атрибут изменится
def attribute_to_be(locator, attribute, value):
    def _check(driver):
        element = driver.find_element(*locator)
        return element.get_attribute(attribute) == value
    return _check

wait.until(attribute_to_be((By.ID, "status"), "data-loaded", "true"))

# Ждать загрузки страницы
def page_has_loaded(driver):
    return driver.execute_script("return document.readyState") == "complete"

wait.until(page_has_loaded)

# Ждать исчезновения спиннера
def spinner_gone(driver):
    spinners = driver.find_elements(By.CLASS_NAME, "spinner")
    return len(spinners) == 0 or not spinners[0].is_displayed()

wait.until(spinner_gone)`
      }
    ],
    tips: [
      "Всегда используйте явные ожидания вместо time.sleep()",
      "element_to_be_clickable проверяет видимость И активность",
      "Создавайте переиспользуемые функции ожидания"
    ]
  },

  "4-6": {
    title: "Работа с формами",
    sections: [
      {
        type: "text",
        title: "Типы элементов форм",
        content: `Формы содержат различные элементы:

• **Input** — текстовые поля, email, password
• **Textarea** — многострочный текст
• **Select** — выпадающий список
• **Checkbox** — флажок
• **Radio** — переключатель
• **Button** — кнопка

Для каждого типа есть свои способы взаимодействия.`
      },
      {
        type: "code",
        title: "Работа с Select (dropdown)",
        language: "python",
        code: `from selenium.webdriver.support.ui import Select
from selenium.webdriver.common.by import By

# Находим элемент <select>
select_element = driver.find_element(By.ID, "country")

# Создаём объект Select
select = Select(select_element)

# Выбор по видимому тексту
select.select_by_visible_text("Russia")

# Выбор по значению атрибута value
select.select_by_value("ru")

# Выбор по индексу (начиная с 0)
select.select_by_index(2)

# Получить выбранный option
selected = select.first_selected_option
print(selected.text)

# Получить все options
all_options = select.options
for option in all_options:
    print(option.text)

# Для мульти-select
select.deselect_all()  # Снять все выборы
select.deselect_by_value("ru")  # Снять конкретный`
      },
      {
        type: "code",
        title: "Checkbox и Radio buttons",
        language: "python",
        code: `# ===== Checkbox =====
checkbox = driver.find_element(By.ID, "agree-terms")

# Проверить состояние
if not checkbox.is_selected():
    checkbox.click()  # Отметить

# Снять отметку
if checkbox.is_selected():
    checkbox.click()

# Универсальная функция
def set_checkbox(element, checked):
    if element.is_selected() != checked:
        element.click()

set_checkbox(checkbox, True)   # Отметить
set_checkbox(checkbox, False)  # Снять

# ===== Radio buttons =====
# Найти все radio с одним name
radios = driver.find_elements(By.NAME, "payment_method")

# Выбрать по значению
for radio in radios:
    if radio.get_attribute("value") == "credit_card":
        radio.click()
        break

# Или через CSS/XPath
driver.find_element(
    By.CSS_SELECTOR, "input[name='payment'][value='credit_card']"
).click()`
      },
      {
        type: "code",
        title: "Загрузка файлов",
        language: "python",
        code: `import os

# Найти input type="file"
file_input = driver.find_element(By.CSS_SELECTOR, "input[type='file']")

# Отправить путь к файлу (НЕ кликать!)
file_path = os.path.abspath("test_files/document.pdf")
file_input.send_keys(file_path)

# Для множественной загрузки
files = [
    os.path.abspath("file1.pdf"),
    os.path.abspath("file2.pdf")
]
file_input.send_keys("\\n".join(files))

# Проверка загрузки
uploaded = driver.find_element(By.CLASS_NAME, "uploaded-file")
assert "document.pdf" in uploaded.text`
      },
      {
        type: "code",
        title: "Комплексный пример: заполнение формы",
        language: "python",
        code: `from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def fill_registration_form(driver, user_data):
    """Заполняет форму регистрации."""
    wait = WebDriverWait(driver, 10)
    
    # Имя
    name_input = wait.until(
        EC.presence_of_element_located((By.ID, "name"))
    )
    name_input.clear()
    name_input.send_keys(user_data["name"])
    
    # Email
    email_input = driver.find_element(By.ID, "email")
    email_input.clear()
    email_input.send_keys(user_data["email"])
    
    # Пароль
    password_input = driver.find_element(By.ID, "password")
    password_input.send_keys(user_data["password"])
    
    # Страна (select)
    country_select = Select(driver.find_element(By.ID, "country"))
    country_select.select_by_value(user_data["country"])
    
    # Согласие (checkbox)
    agree_checkbox = driver.find_element(By.ID, "agree")
    if not agree_checkbox.is_selected():
        agree_checkbox.click()
    
    # Отправка
    submit_btn = wait.until(
        EC.element_to_be_clickable((By.ID, "submit"))
    )
    submit_btn.click()

# Использование
user = {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secret123",
    "country": "ru"
}
fill_registration_form(driver, user)`
      }
    ],
    tips: [
      "Для Select используйте класс Select из selenium",
      "Для file input используйте send_keys с путём, не click()",
      "Проверяйте is_selected() перед кликом на checkbox"
    ]
  },

  "4-7": {
    title: "Практика: Автотест логина",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Напишите автотесты для страницы логина на **saucedemo.com**.

Учётные данные:
• standard_user / secret_sauce
• locked_out_user / secret_sauce
• problem_user / secret_sauce

Реализуйте:
• Успешный логин
• Логин с неверным паролем
• Логин заблокированного пользователя`
      },
      {
        type: "code",
        title: "Решение: conftest.py",
        language: "python",
        code: `# tests/conftest.py
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager

@pytest.fixture(scope="function")
def browser():
    """Фикстура для браузера."""
    options = Options()
    options.add_argument("--start-maximized")
    
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)
    driver.implicitly_wait(10)
    
    yield driver
    
    driver.quit()

@pytest.fixture
def base_url():
    return "https://www.saucedemo.com"`
      },
      {
        type: "code",
        title: "Решение: тесты логина",
        language: "python",
        code: `# tests/test_login.py
import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class TestLogin:
    """Тесты страницы логина."""
    
    # Локаторы
    USERNAME_INPUT = (By.ID, "user-name")
    PASSWORD_INPUT = (By.ID, "password")
    LOGIN_BUTTON = (By.ID, "login-button")
    ERROR_MESSAGE = (By.CSS_SELECTOR, "[data-test='error']")
    INVENTORY_CONTAINER = (By.ID, "inventory_container")
    
    def login(self, browser, username, password):
        """Выполняет логин."""
        browser.find_element(*self.USERNAME_INPUT).send_keys(username)
        browser.find_element(*self.PASSWORD_INPUT).send_keys(password)
        browser.find_element(*self.LOGIN_BUTTON).click()
    
    def test_successful_login(self, browser, base_url):
        """Успешный логин стандартным пользователем."""
        browser.get(base_url)
        self.login(browser, "standard_user", "secret_sauce")
        
        # Проверяем редирект на inventory
        wait = WebDriverWait(browser, 10)
        inventory = wait.until(
            EC.presence_of_element_located(self.INVENTORY_CONTAINER)
        )
        assert inventory.is_displayed()
        assert "inventory" in browser.current_url
    
    def test_login_with_wrong_password(self, browser, base_url):
        """Логин с неверным паролем."""
        browser.get(base_url)
        self.login(browser, "standard_user", "wrong_password")
        
        error = browser.find_element(*self.ERROR_MESSAGE)
        assert "Username and password do not match" in error.text
    
    def test_locked_out_user(self, browser, base_url):
        """Логин заблокированным пользователем."""
        browser.get(base_url)
        self.login(browser, "locked_out_user", "secret_sauce")
        
        error = browser.find_element(*self.ERROR_MESSAGE)
        assert "locked out" in error.text.lower()`
      }
    ],
    tips: [
      "saucedemo.com — отличный сайт для практики",
      "Группируйте локаторы в начале класса",
      "Создавайте вспомогательные методы для частых действий"
    ]
  },

  "4-8": {
    title: "Проблема хрупких тестов",
    sections: [
      {
        type: "text",
        title: "Почему тесты ломаются?",
        content: `**Хрупкие тесты (flaky tests)** — тесты, которые падают без изменений в коде.

**Причины хрупкости:**

• **Жёсткие локаторы** — изменился класс или структура HTML
• **Отсутствие ожиданий** — элемент не успел загрузиться
• **Зависимость от данных** — данные изменились или удалены
• **Жёсткие паузы** — time.sleep() не гарантирует результат
• **Состояние окружения** — тест зависит от предыдущих тестов

**Признаки хрупкого теста:**
• Падает "иногда"
• Работает локально, падает в CI
• Падает при параллельном запуске`
      },
      {
        type: "code",
        title: "Примеры плохого кода",
        language: "python",
        code: `# ❌ ПЛОХО: Хрупкие локаторы
element = driver.find_element(By.XPATH, 
    "/html/body/div[1]/div[2]/form/div[3]/button")  # Абсолютный путь!

element = driver.find_element(By.CLASS_NAME, 
    "btn-primary-lg-submit-form")  # Сгенерированный класс

# ❌ ПЛОХО: Жёсткие паузы
import time
time.sleep(5)  # Всегда ждём 5 секунд, даже если элемент появился
element = driver.find_element(By.ID, "submit")

# ❌ ПЛОХО: Нет обработки ошибок
def click_submit():
    driver.find_element(By.ID, "submit").click()  # Упадёт если нет элемента

# ❌ ПЛОХО: Дублирование локаторов
def test_1():
    driver.find_element(By.ID, "login").click()

def test_2():
    driver.find_element(By.ID, "login").click()  # Тот же локатор

# ❌ ПЛОХО: Зависимость от состояния
def test_delete_user():
    # Предполагаем, что пользователь уже создан
    driver.find_element(By.XPATH, "//tr[1]//button[@class='delete']").click()`
      },
      {
        type: "code",
        title: "Как сделать лучше",
        language: "python",
        code: `# ✅ ХОРОШО: Стабильные локаторы
element = driver.find_element(By.CSS_SELECTOR, "[data-testid='submit-btn']")
element = driver.find_element(By.ID, "login-button")

# ✅ ХОРОШО: Явные ожидания
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)
element = wait.until(EC.element_to_be_clickable((By.ID, "submit")))

# ✅ ХОРОШО: Безопасные методы
def safe_click(driver, locator, timeout=10):
    wait = WebDriverWait(driver, timeout)
    element = wait.until(EC.element_to_be_clickable(locator))
    element.click()

# ✅ ХОРОШО: Централизованные локаторы (Page Object)
class LoginPage:
    LOGIN_BUTTON = (By.ID, "login")
    
    def click_login(self):
        safe_click(self.driver, self.LOGIN_BUTTON)

# ✅ ХОРОШО: Изоляция тестов
@pytest.fixture
def test_user(api_client):
    user = api_client.create_user({"name": "Test"})
    yield user
    api_client.delete_user(user["id"])

def test_delete_user(browser, test_user):
    # Используем созданного пользователя
    pass`
      }
    ],
    tips: [
      "Используйте data-testid атрибуты для стабильных локаторов",
      "Каждый тест должен быть независимым",
      "Создавайте тестовые данные в фикстурах"
    ]
  },

  "4-9": {
    title: "Паттерн Page Object",
    sections: [
      {
        type: "text",
        title: "Что такое Page Object?",
        content: `**Page Object Model (POM)** — паттерн проектирования для автотестов. Каждая страница приложения представлена отдельным классом.

**Принципы:**
• **Одна страница = один класс**
• **Локаторы внутри класса** (не в тестах)
• **Методы описывают действия** (login, add_to_cart)
• **Тесты читаются как сценарии** (не знают про локаторы)

**Преимущества:**
• Изменился UI — правим один класс
• Переиспользование кода
• Читаемые тесты
• Легче поддерживать`
      },
      {
        type: "code",
        title: "Базовый Page Object",
        language: "python",
        code: `# pages/login_page.py
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class LoginPage:
    """Page Object для страницы логина."""
    
    URL = "https://example.com/login"
    
    # Локаторы
    USERNAME_INPUT = (By.ID, "username")
    PASSWORD_INPUT = (By.ID, "password")
    LOGIN_BUTTON = (By.CSS_SELECTOR, "button[type='submit']")
    ERROR_MESSAGE = (By.CLASS_NAME, "error-message")
    
    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, 10)
    
    def open(self):
        """Открывает страницу логина."""
        self.driver.get(self.URL)
        return self
    
    def enter_username(self, username):
        """Вводит имя пользователя."""
        field = self.wait.until(
            EC.presence_of_element_located(self.USERNAME_INPUT)
        )
        field.clear()
        field.send_keys(username)
        return self
    
    def enter_password(self, password):
        """Вводит пароль."""
        field = self.driver.find_element(*self.PASSWORD_INPUT)
        field.send_keys(password)
        return self
    
    def click_login(self):
        """Нажимает кнопку входа."""
        button = self.wait.until(
            EC.element_to_be_clickable(self.LOGIN_BUTTON)
        )
        button.click()
        return self
    
    def login(self, username, password):
        """Выполняет полный логин."""
        self.enter_username(username)
        self.enter_password(password)
        self.click_login()
        return self
    
    def get_error_message(self):
        """Возвращает текст ошибки."""
        error = self.wait.until(
            EC.visibility_of_element_located(self.ERROR_MESSAGE)
        )
        return error.text`
      },
      {
        type: "code",
        title: "Использование в тестах",
        language: "python",
        code: `# tests/test_login.py
import pytest
from pages.login_page import LoginPage

class TestLogin:
    
    def test_successful_login(self, browser):
        """Успешный логин."""
        login_page = LoginPage(browser)
        
        login_page.open()
        login_page.login("standard_user", "secret_sauce")
        
        assert "inventory" in browser.current_url
    
    def test_login_with_wrong_password(self, browser):
        """Логин с неверным паролем."""
        login_page = LoginPage(browser)
        
        login_page.open()
        login_page.login("user", "wrong_password")
        
        error = login_page.get_error_message()
        assert "Username and password do not match" in error
    
    def test_empty_credentials(self, browser):
        """Логин с пустыми полями."""
        login_page = LoginPage(browser)
        
        login_page.open()
        login_page.click_login()
        
        error = login_page.get_error_message()
        assert "Username is required" in error`
      },
      {
        type: "code",
        title: "Базовый класс страницы",
        language: "python",
        code: `# pages/base_page.py
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class BasePage:
    """Базовый класс для всех страниц."""
    
    def __init__(self, driver, timeout=10):
        self.driver = driver
        self.wait = WebDriverWait(driver, timeout)
    
    def open(self, url):
        """Открывает URL."""
        self.driver.get(url)
    
    def find(self, locator):
        """Находит элемент."""
        return self.driver.find_element(*locator)
    
    def find_all(self, locator):
        """Находит все элементы."""
        return self.driver.find_elements(*locator)
    
    def click(self, locator):
        """Кликает по элементу с ожиданием."""
        element = self.wait.until(EC.element_to_be_clickable(locator))
        element.click()
    
    def type_text(self, locator, text):
        """Вводит текст с очисткой поля."""
        element = self.wait.until(EC.presence_of_element_located(locator))
        element.clear()
        element.send_keys(text)
    
    def get_text(self, locator):
        """Возвращает текст элемента."""
        element = self.wait.until(EC.visibility_of_element_located(locator))
        return element.text
    
    def is_displayed(self, locator, timeout=5):
        """Проверяет видимость элемента."""
        try:
            wait = WebDriverWait(self.driver, timeout)
            wait.until(EC.visibility_of_element_located(locator))
            return True
        except:
            return False

# Наследование
class LoginPage(BasePage):
    USERNAME = (By.ID, "username")
    
    def enter_username(self, username):
        self.type_text(self.USERNAME, username)
        return self`
      }
    ],
    tips: [
      "Методы Page Object возвращают self для цепочки вызовов",
      "Создайте BasePage с общими методами",
      "Локаторы — константы класса, не магические строки в методах"
    ]
  },

  "4-10": {
    title: "Организация проекта",
    sections: [
      {
        type: "text",
        title: "Структура проекта автотестов",
        content: `Правильная структура — залог поддерживаемого проекта.

**Рекомендуемая структура:**
• **pages/** — Page Object классы
• **tests/** — тесты
• **conftest.py** — фикстуры pytest
• **data/** — тестовые данные
• **utils/** — вспомогательные функции`
      },
      {
        type: "code",
        title: "Полная структура проекта",
        language: "text",
        code: `autotest_project/
├── pages/                      # Page Objects
│   ├── __init__.py
│   ├── base_page.py           # Базовый класс
│   ├── login_page.py
│   ├── home_page.py
│   └── cart_page.py
│
├── tests/                      # Тесты
│   ├── __init__.py
│   ├── conftest.py            # Фикстуры
│   ├── test_login.py
│   ├── test_cart.py
│   └── test_checkout.py
│
├── data/                       # Тестовые данные
│   ├── users.json
│   └── products.json
│
├── utils/                      # Утилиты
│   ├── __init__.py
│   └── helpers.py
│
├── screenshots/                # Скриншоты падений (gitignore)
├── reports/                    # Отчёты (gitignore)
│
├── requirements.txt            # Зависимости
├── pytest.ini                  # Конфигурация pytest
├── .env                        # Переменные окружения (gitignore)
└── README.md`
      },
      {
        type: "code",
        title: "conftest.py",
        language: "python",
        code: `# tests/conftest.py
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import os
from dotenv import load_dotenv

load_dotenv()

@pytest.fixture(scope="session")
def base_url():
    """Базовый URL из переменных окружения."""
    return os.getenv("BASE_URL", "https://www.saucedemo.com")

@pytest.fixture(scope="function")
def browser(request):
    """Браузер с настройками."""
    options = Options()
    
    if os.getenv("HEADLESS", "false").lower() == "true":
        options.add_argument("--headless")
    
    options.add_argument("--start-maximized")
    options.add_argument("--disable-notifications")
    
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)
    driver.implicitly_wait(10)
    
    yield driver
    
    # Скриншот при падении
    if request.node.rep_call.failed:
        screenshot_dir = "screenshots"
        os.makedirs(screenshot_dir, exist_ok=True)
        driver.save_screenshot(f"{screenshot_dir}/{request.node.name}.png")
    
    driver.quit()

@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Сохраняет результат теста для фикстуры."""
    outcome = yield
    rep = outcome.get_result()
    setattr(item, f"rep_{rep.when}", rep)`
      },
      {
        type: "code",
        title: "pytest.ini",
        language: "ini",
        code: `[pytest]
# Папка с тестами
testpaths = tests

# Паттерн файлов
python_files = test_*.py

# Паттерн функций
python_functions = test_*

# Маркеры
markers =
    smoke: Quick smoke tests
    regression: Full regression suite
    login: Login functionality tests
    cart: Shopping cart tests

# Опции по умолчанию
addopts = 
    -v
    --tb=short
    --strict-markers
    -p no:warnings

# Игнорировать
norecursedirs = 
    .git
    __pycache__
    venv`
      }
    ],
    tips: [
      "Используйте .env для конфигурации (URL, credentials)",
      "Добавьте screenshots/ и reports/ в .gitignore",
      "pytest.ini хранит настройки по умолчанию"
    ]
  },

  "4-11": {
    title: "Сложные элементы",
    sections: [
      {
        type: "text",
        title: "Работа с alert, iframe, окнами",
        content: `Не все элементы страницы доступны напрямую. Некоторые требуют переключения контекста:

• **Alert/Confirm/Prompt** — всплывающие диалоги браузера
• **iframe** — встроенные страницы
• **Новые окна/вкладки** — отдельные window handles

Без переключения контекста Selenium не найдёт элементы!`
      },
      {
        type: "code",
        title: "Alert диалоги",
        language: "python",
        code: `from selenium.webdriver.common.alert import Alert
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Ждём появления alert
wait = WebDriverWait(driver, 10)
wait.until(EC.alert_is_present())

# Переключаемся на alert
alert = driver.switch_to.alert
# или
alert = Alert(driver)

# Alert (только OK)
print(alert.text)  # Текст алерта
alert.accept()     # Нажать OK

# Confirm (OK / Cancel)
alert.accept()     # Нажать OK
alert.dismiss()    # Нажать Cancel

# Prompt (с вводом текста)
alert.send_keys("My input")
alert.accept()

# Пример в тесте
def test_delete_confirmation(browser):
    browser.find_element(By.ID, "delete-btn").click()
    
    alert = WebDriverWait(browser, 10).until(EC.alert_is_present())
    assert "Are you sure?" in alert.text
    
    alert.accept()  # Подтвердить удаление`
      },
      {
        type: "code",
        title: "iframe",
        language: "python",
        code: `# Переключение на iframe по элементу
iframe = driver.find_element(By.ID, "my-iframe")
driver.switch_to.frame(iframe)

# По индексу (не рекомендуется)
driver.switch_to.frame(0)

# По name/id
driver.switch_to.frame("iframe-name")

# Теперь можем работать с элементами внутри iframe
button = driver.find_element(By.ID, "button-inside-iframe")
button.click()

# Вернуться на основную страницу
driver.switch_to.default_content()

# Для вложенных iframe — вернуться на уровень выше
driver.switch_to.parent_frame()

# Пример: работа с WYSIWYG редактором
def type_in_editor(driver, text):
    # Переключаемся на iframe редактора
    editor_frame = driver.find_element(By.CSS_SELECTOR, "iframe.editor")
    driver.switch_to.frame(editor_frame)
    
    # Вводим текст
    body = driver.find_element(By.TAG_NAME, "body")
    body.send_keys(text)
    
    # Возвращаемся
    driver.switch_to.default_content()`
      },
      {
        type: "code",
        title: "Окна и вкладки",
        language: "python",
        code: `# Текущее окно
main_window = driver.current_window_handle

# Все открытые окна
all_windows = driver.window_handles

# Открыть ссылку в новой вкладке
link = driver.find_element(By.LINK_TEXT, "Open in new tab")
link.click()

# Переключиться на новое окно
for window in driver.window_handles:
    if window != main_window:
        driver.switch_to.window(window)
        break

# Работаем в новом окне
print(driver.title)

# Закрыть текущее окно и вернуться
driver.close()
driver.switch_to.window(main_window)

# Пример: обработка popup
def handle_popup(driver, main_window):
    # Ждём появления нового окна
    WebDriverWait(driver, 10).until(
        lambda d: len(d.window_handles) > 1
    )
    
    # Переключаемся на popup
    for handle in driver.window_handles:
        if handle != main_window:
            driver.switch_to.window(handle)
            break
    
    # Работаем с popup
    # ...
    
    # Закрываем и возвращаемся
    driver.close()
    driver.switch_to.window(main_window)`
      }
    ],
    tips: [
      "Всегда возвращайтесь из iframe через switch_to.default_content()",
      "Сохраняйте main_window перед открытием новых окон",
      "Для alert обязательно нужен accept() или dismiss()"
    ]
  },

  "4-12": {
    title: "Скриншоты при падении",
    sections: [
      {
        type: "text",
        title: "Зачем нужны скриншоты?",
        content: `Скриншот при падении теста — это **доказательство** и **инструмент отладки**.

Без скриншота вы увидите только:
"Element not found: By.ID: submit-button"

Со скриншотом вы увидите **реальное состояние страницы**:
• Появился ли нужный элемент?
• Есть ли ошибки на странице?
• Загрузилась ли страница вообще?`
      },
      {
        type: "code",
        title: "Ручное сохранение скриншота",
        language: "python",
        code: `from datetime import datetime
from pathlib import Path

def save_screenshot(driver, name):
    """Сохраняет скриншот с уникальным именем."""
    # Создаём папку
    screenshot_dir = Path("screenshots")
    screenshot_dir.mkdir(exist_ok=True)
    
    # Генерируем имя файла
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{name}_{timestamp}.png"
    filepath = screenshot_dir / filename
    
    # Сохраняем
    driver.save_screenshot(str(filepath))
    print(f"Screenshot saved: {filepath}")
    
    return filepath

# Использование
def test_login(browser):
    try:
        browser.get("https://example.com/login")
        browser.find_element(By.ID, "nonexistent").click()
    except Exception as e:
        save_screenshot(browser, "test_login_failed")
        raise`
      },
      {
        type: "code",
        title: "Автоматический скриншот через pytest hook",
        language: "python",
        code: `# conftest.py
import pytest
from datetime import datetime
from pathlib import Path

@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Делает скриншот при падении теста."""
    outcome = yield
    report = outcome.get_result()
    
    # Сохраняем результат для использования в фикстуре
    setattr(item, f"rep_{report.when}", report)

@pytest.fixture(scope="function")
def browser(request):
    """Браузер со скриншотом при падении."""
    driver = webdriver.Chrome()
    driver.implicitly_wait(10)
    
    yield driver
    
    # Проверяем, упал ли тест
    if hasattr(request.node, "rep_call") and request.node.rep_call.failed:
        # Создаём папку
        screenshot_dir = Path("screenshots")
        screenshot_dir.mkdir(exist_ok=True)
        
        # Сохраняем скриншот
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        test_name = request.node.name
        filepath = screenshot_dir / f"{test_name}_{timestamp}.png"
        
        driver.save_screenshot(str(filepath))
        print(f"\\nScreenshot saved: {filepath}")
    
    driver.quit()`
      },
      {
        type: "code",
        title: "Скриншот для Allure отчёта",
        language: "python",
        code: `# conftest.py
import pytest
import allure
from datetime import datetime

@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()
    
    if report.when == "call" and report.failed:
        # Получаем driver из фикстуры
        driver = item.funcargs.get("browser")
        if driver:
            # Делаем скриншот и прикрепляем к Allure
            allure.attach(
                driver.get_screenshot_as_png(),
                name="screenshot",
                attachment_type=allure.attachment_type.PNG
            )
            
            # Также сохраняем HTML страницы
            allure.attach(
                driver.page_source,
                name="page_source",
                attachment_type=allure.attachment_type.HTML
            )`
      }
    ],
    tips: [
      "Всегда сохраняйте скриншот при падении теста",
      "Добавляйте timestamp в имя файла для уникальности",
      "Для Allure используйте allure.attach() с PNG"
    ]
  },

  "4-13": {
    title: "Headless режим",
    sections: [
      {
        type: "text",
        title: "Что такое Headless?",
        content: `**Headless режим** — запуск браузера без графического интерфейса. Браузер работает в фоне, без окна.

**Зачем нужен:**
• **CI/CD** — на серверах нет монитора
• **Скорость** — быстрее без отрисовки UI
• **Ресурсы** — меньше памяти и CPU
• **Параллельный запуск** — легче запустить много браузеров

**Когда НЕ использовать:**
• Отладка тестов — не видно что происходит
• Тестирование визуальных багов`
      },
      {
        type: "code",
        title: "Настройка Headless режима",
        language: "python",
        code: `from selenium import webdriver
from selenium.webdriver.chrome.options import Options

options = Options()

# Включить headless
options.add_argument("--headless")

# Рекомендуемые опции для headless
options.add_argument("--disable-gpu")          # Для стабильности
options.add_argument("--no-sandbox")           # Для Docker
options.add_argument("--disable-dev-shm-usage") # Для Docker
options.add_argument("--window-size=1920,1080") # Размер окна!

driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
print(driver.title)
driver.quit()`
      },
      {
        type: "code",
        title: "Переключение через переменные окружения",
        language: "python",
        code: `# conftest.py
import os
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

@pytest.fixture
def browser():
    options = Options()
    
    # Читаем из переменной окружения
    headless = os.getenv("HEADLESS", "false").lower() == "true"
    
    if headless:
        options.add_argument("--headless")
        options.add_argument("--disable-gpu")
        options.add_argument("--no-sandbox")
        options.add_argument("--window-size=1920,1080")
    else:
        options.add_argument("--start-maximized")
    
    driver = webdriver.Chrome(options=options)
    yield driver
    driver.quit()

# Запуск:
# Обычный: pytest
# Headless: HEADLESS=true pytest

# Или в .env файле:
# HEADLESS=true`
      },
      {
        type: "code",
        title: "GitHub Actions с Headless",
        language: "yaml",
        code: `# .github/workflows/tests.yml
name: UI Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.10'
      
      - name: Install dependencies
        run: |
          pip install -r requirements.txt
      
      - name: Install Chrome
        uses: browser-actions/setup-chrome@latest
      
      - name: Run tests
        env:
          HEADLESS: "true"
        run: |
          pytest tests/ -v --html=report.html
      
      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: test-report
          path: report.html`
      }
    ],
    tips: [
      "Всегда указывайте window-size в headless режиме",
      "Используйте переменные окружения для переключения режимов",
      "В headless скриншоты работают так же"
    ]
  },

  "4-14": {
    title: "Flaky тесты",
    sections: [
      {
        type: "text",
        title: "Причины нестабильности",
        content: `**Flaky test** — тест, который падает случайно, без изменений в коде.

**Основные причины:**

1. **Гонка состояний (race condition)** — элемент не успел загрузиться
2. **Анимации** — элемент двигается во время клика
3. **Сетевые задержки** — API отвечает медленно
4. **Зависимость от данных** — данные изменились
5. **Порядок выполнения** — тест зависит от другого теста
6. **Ресурсы** — нехватка памяти, CPU`
      },
      {
        type: "code",
        title: "Решение: правильные ожидания",
        language: "python",
        code: `from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# ❌ ПЛОХО: жёсткая пауза
import time
time.sleep(3)
driver.find_element(By.ID, "btn").click()

# ✅ ХОРОШО: ждём кликабельности
wait = WebDriverWait(driver, 10)
button = wait.until(EC.element_to_be_clickable((By.ID, "btn")))
button.click()

# ✅ ХОРОШО: ждём исчезновения лоадера
wait.until(EC.invisibility_of_element_located((By.CLASS_NAME, "loading")))

# ✅ ХОРОШО: ждём стабилизации (элемент не двигается)
def element_is_stable(locator):
    def check(driver):
        element = driver.find_element(*locator)
        location1 = element.location
        time.sleep(0.1)
        location2 = element.location
        return location1 == location2
    return check

wait.until(element_is_stable((By.ID, "animated-element")))`
      },
      {
        type: "code",
        title: "Решение: повторные попытки",
        language: "python",
        code: `from selenium.common.exceptions import (
    StaleElementReferenceException,
    ElementClickInterceptedException
)

def retry_click(driver, locator, max_attempts=3):
    """Клик с повторными попытками."""
    for attempt in range(max_attempts):
        try:
            element = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable(locator)
            )
            element.click()
            return True
        except (StaleElementReferenceException, 
                ElementClickInterceptedException) as e:
            if attempt == max_attempts - 1:
                raise
            time.sleep(0.5)
    return False

# Использование
retry_click(driver, (By.ID, "submit-btn"))

# Или через JavaScript (обходит перекрытие)
def js_click(driver, element):
    driver.execute_script("arguments[0].click();", element)

element = driver.find_element(By.ID, "btn")
js_click(driver, element)`
      },
      {
        type: "code",
        title: "Изоляция тестов",
        language: "python",
        code: `import pytest

# ❌ ПЛОХО: тесты зависят друг от друга
class TestBad:
    user_id = None
    
    def test_create_user(self):
        self.user_id = create_user()
    
    def test_delete_user(self):
        delete_user(self.user_id)  # Упадёт если первый не запустился

# ✅ ХОРОШО: каждый тест независим
class TestGood:
    
    @pytest.fixture
    def user(self):
        """Создаём пользователя для теста."""
        user_id = create_user()
        yield user_id
        delete_user(user_id)  # Cleanup
    
    def test_update_user(self, user):
        update_user(user, {"name": "New Name"})
        assert get_user(user)["name"] == "New Name"
    
    def test_delete_user(self, user):
        delete_user(user)
        assert get_user(user) is None`
      }
    ],
    tips: [
      "Логируйте всё — это поможет понять причину flaky теста",
      "Запускайте тесты многократно для выявления flaky",
      "Используйте pytest-rerunfailures для автоматического перезапуска"
    ]
  },

  "4-15": {
    title: "Retry механизм",
    sections: [
      {
        type: "text",
        title: "pytest-rerunfailures",
        content: `**pytest-rerunfailures** — плагин для автоматического перезапуска упавших тестов.

Это не решает проблему flaky тестов, но помогает:
• Получить зелёный билд в CI
• Собрать статистику о нестабильных тестах
• Дать время на исправление`
      },
      {
        type: "code",
        title: "Установка и использование",
        language: "bash",
        code: `# Установка
pip install pytest-rerunfailures

# Запуск с перезапуском
pytest --reruns 3                    # 3 попытки
pytest --reruns 3 --reruns-delay 2   # 3 попытки с паузой 2 сек

# Только для конкретных ошибок
pytest --reruns 3 --only-rerun AssertionError
pytest --reruns 3 --only-rerun TimeoutException`
      },
      {
        type: "code",
        title: "Маркер для отдельных тестов",
        language: "python",
        code: `import pytest

# Перезапуск конкретного теста
@pytest.mark.flaky(reruns=3, reruns_delay=1)
def test_unstable_feature():
    """Этот тест иногда падает из-за внешнего API."""
    response = call_external_api()
    assert response.status_code == 200

# Комбинация с другими маркерами
@pytest.mark.flaky(reruns=2)
@pytest.mark.slow
def test_slow_and_flaky():
    pass

# В conftest.py для всех UI тестов
def pytest_collection_modifyitems(items):
    for item in items:
        if "ui" in item.keywords:
            item.add_marker(pytest.mark.flaky(reruns=2))`
      },
      {
        type: "code",
        title: "Кастомный retry декоратор",
        language: "python",
        code: `import functools
import time

def retry(max_attempts=3, delay=1, exceptions=(Exception,)):
    """Декоратор для повторных попыток."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    if attempt < max_attempts - 1:
                        print(f"Attempt {attempt + 1} failed: {e}")
                        time.sleep(delay)
            
            raise last_exception
        return wrapper
    return decorator

# Использование
@retry(max_attempts=3, delay=2, exceptions=(TimeoutError,))
def fetch_data():
    response = requests.get(url, timeout=5)
    return response.json()

# В тестах
class TestAPI:
    @retry(max_attempts=2)
    def test_external_api(self):
        data = fetch_data()
        assert data["status"] == "ok"`
      }
    ],
    tips: [
      "Rerun — временное решение, не замена исправлению теста",
      "Отслеживайте тесты, которые часто перезапускаются",
      "Логируйте каждую попытку для анализа"
    ]
  },

  "4-16": {
    title: "Практика: Интернет-магазин",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Создайте полноценный тест-сьют для интернет-магазина **saucedemo.com**.

**Сценарии для тестирования:**
• Логин разными пользователями
• Просмотр каталога товаров
• Добавление товаров в корзину
• Оформление заказа (checkout)

Используйте Page Object Model!`
      },
      {
        type: "code",
        title: "Структура проекта",
        language: "text",
        code: `saucedemo_tests/
├── pages/
│   ├── __init__.py
│   ├── base_page.py
│   ├── login_page.py
│   ├── inventory_page.py
│   ├── cart_page.py
│   └── checkout_page.py
├── tests/
│   ├── conftest.py
│   ├── test_login.py
│   ├── test_inventory.py
│   └── test_checkout.py
├── requirements.txt
└── pytest.ini`
      },
      {
        type: "code",
        title: "Page Objects",
        language: "python",
        code: `# pages/inventory_page.py
from selenium.webdriver.common.by import By
from pages.base_page import BasePage

class InventoryPage(BasePage):
    """Страница каталога товаров."""
    
    # Локаторы
    INVENTORY_ITEM = (By.CLASS_NAME, "inventory_item")
    ADD_TO_CART_BTN = (By.CSS_SELECTOR, "[data-test^='add-to-cart']")
    CART_BADGE = (By.CLASS_NAME, "shopping_cart_badge")
    CART_LINK = (By.CLASS_NAME, "shopping_cart_link")
    SORT_DROPDOWN = (By.CLASS_NAME, "product_sort_container")
    
    def get_products_count(self):
        """Возвращает количество товаров."""
        return len(self.find_all(self.INVENTORY_ITEM))
    
    def add_product_to_cart(self, index=0):
        """Добавляет товар в корзину."""
        buttons = self.find_all(self.ADD_TO_CART_BTN)
        if index < len(buttons):
            buttons[index].click()
        return self
    
    def get_cart_count(self):
        """Возвращает количество товаров в корзине."""
        badges = self.find_all(self.CART_BADGE)
        if badges:
            return int(badges[0].text)
        return 0
    
    def go_to_cart(self):
        """Переходит в корзину."""
        self.click(self.CART_LINK)
        from pages.cart_page import CartPage
        return CartPage(self.driver)`
      },
      {
        type: "code",
        title: "Тесты",
        language: "python",
        code: `# tests/test_shopping.py
import pytest
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

class TestShopping:
    
    @pytest.fixture
    def logged_in_page(self, browser, base_url):
        """Залогиненный пользователь на странице каталога."""
        login_page = LoginPage(browser)
        login_page.open(base_url)
        login_page.login("standard_user", "secret_sauce")
        return InventoryPage(browser)
    
    def test_products_displayed(self, logged_in_page):
        """Проверяем отображение товаров."""
        count = logged_in_page.get_products_count()
        assert count == 6
    
    def test_add_to_cart(self, logged_in_page):
        """Проверяем добавление в корзину."""
        logged_in_page.add_product_to_cart(0)
        
        cart_count = logged_in_page.get_cart_count()
        assert cart_count == 1
    
    def test_complete_purchase(self, logged_in_page):
        """E2E: полный цикл покупки."""
        # Добавляем товар
        inventory = logged_in_page
        inventory.add_product_to_cart(0)
        
        # Переходим в корзину
        cart = inventory.go_to_cart()
        cart.proceed_to_checkout()
        
        # Заполняем данные
        checkout = cart.fill_info("John", "Doe", "12345")
        
        # Завершаем
        checkout.finish()
        
        assert "Thank you" in checkout.get_confirmation_text()`
      }
    ],
    tips: [
      "Page Object методы должны возвращать self или новый Page Object",
      "E2E тесты проверяют полный пользовательский сценарий",
      "Используйте фикстуры для подготовки состояния"
    ]
  }
};

export default lessonContent5;

