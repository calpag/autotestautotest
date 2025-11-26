// Контент уроков — Модуль 3 (API тестирование) и Модуль 4 (Selenium)

export const lessonContent4 = {
  // ===== МОДУЛЬ 3: API тестирование =====
  
  "3-1": {
    title: "Что такое API и REST",
    sections: [
      {
        type: "text",
        title: "Что такое API?",
        content: `**API (Application Programming Interface)** — это интерфейс, через который программы общаются друг с другом. Если пользователь взаимодействует с приложением через UI (кнопки, формы), то программы взаимодействуют через API.

Представьте ресторан: вы (клиент) делаете заказ официанту (API), который передаёт его на кухню (сервер) и приносит вам еду (ответ). Вам не нужно знать, как готовится блюдо — вы просто используете интерфейс.

**Зачем тестировать API?**

• **Скорость** — API-тесты в 10-100 раз быстрее UI-тестов
• **Стабильность** — нет проблем с загрузкой страниц, JS, CSS
• **Раннее тестирование** — можно тестировать до готовности UI
• **Покрытие** — легко проверить граничные случаи и ошибки
• **Интеграция** — проверка взаимодействия между сервисами`
      },
      {
        type: "text",
        title: "Что такое REST?",
        content: `**REST (Representational State Transfer)** — это архитектурный стиль для построения API. REST API использует стандартные HTTP-методы и работает с ресурсами.

**Ресурс** — это любая сущность: пользователь, заказ, товар. Каждый ресурс имеет уникальный URL (endpoint).

**Принципы REST:**

• **Клиент-сервер** — клиент и сервер независимы друг от друга
• **Без состояния** — каждый запрос содержит всю необходимую информацию
• **Единообразный интерфейс** — стандартные методы для всех ресурсов
• **Кэширование** — ответы могут кэшироваться для производительности`
      },
      {
        type: "code",
        title: "Примеры REST endpoints",
        language: "text",
        code: `# Ресурс: Пользователи (users)
GET    /api/users          # Получить список пользователей
GET    /api/users/123      # Получить пользователя с ID 123
POST   /api/users          # Создать нового пользователя
PUT    /api/users/123      # Обновить пользователя полностью
PATCH  /api/users/123      # Обновить часть данных пользователя
DELETE /api/users/123      # Удалить пользователя

# Вложенные ресурсы
GET    /api/users/123/orders      # Заказы пользователя 123
POST   /api/users/123/orders      # Создать заказ для пользователя

# Фильтрация и пагинация
GET    /api/users?role=admin           # Фильтр по роли
GET    /api/users?page=2&limit=10      # Пагинация
GET    /api/users?sort=name&order=asc  # Сортировка`
      },
      {
        type: "text",
        title: "Структура HTTP-запроса",
        content: `Каждый HTTP-запрос состоит из:

**1. Метод** — что делать (GET, POST, PUT, DELETE)
**2. URL** — адрес ресурса
**3. Headers** — метаданные (тип контента, авторизация)
**4. Body** — данные (для POST, PUT, PATCH)

**Структура HTTP-ответа:**

**1. Status Code** — код результата (200, 404, 500)
**2. Headers** — метаданные ответа
**3. Body** — данные (обычно JSON)`
      },
      {
        type: "code",
        title: "Пример запроса и ответа",
        language: "text",
        code: `# === ЗАПРОС ===
POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
}

# === ОТВЕТ ===
HTTP/1.1 201 Created
Content-Type: application/json

{
    "id": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2024-01-15T10:30:00Z"
}`
      }
    ],
    tips: [
      "REST — не стандарт, а набор рекомендаций. Реальные API могут отличаться",
      "Всегда читайте документацию API перед тестированием",
      "Swagger/OpenAPI — стандарт документирования REST API"
    ]
  },

  "3-2": {
    title: "HTTP методы",
    sections: [
      {
        type: "text",
        title: "Основные HTTP-методы",
        content: `HTTP-методы определяют, какое действие выполнить с ресурсом. Основные методы соответствуют CRUD-операциям:

**GET** — получение данных (Read)
**POST** — создание ресурса (Create)
**PUT** — полное обновление ресурса (Update)
**PATCH** — частичное обновление ресурса (Update)
**DELETE** — удаление ресурса (Delete)

Дополнительные методы:
**HEAD** — как GET, но без тела ответа (проверка существования)
**OPTIONS** — получить доступные методы для ресурса`
      },
      {
        type: "code",
        title: "GET — получение данных",
        language: "python",
        code: `import requests

# Получить список пользователей
response = requests.get("https://api.example.com/users")
print(response.status_code)  # 200
users = response.json()      # Список пользователей

# Получить конкретного пользователя
response = requests.get("https://api.example.com/users/123")
user = response.json()
print(user["name"])

# GET с параметрами запроса
response = requests.get(
    "https://api.example.com/users",
    params={
        "role": "admin",
        "page": 1,
        "limit": 10
    }
)
# URL: https://api.example.com/users?role=admin&page=1&limit=10

# Особенности GET:
# - Не имеет тела запроса
# - Безопасный (не изменяет данные)
# - Идемпотентный (повторный вызов даёт тот же результат)
# - Может кэшироваться`
      },
      {
        type: "code",
        title: "POST — создание ресурса",
        language: "python",
        code: `import requests

# Создать пользователя
new_user = {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secret123"
}

response = requests.post(
    "https://api.example.com/users",
    json=new_user  # Автоматически сериализует в JSON
)

print(response.status_code)  # 201 Created
created_user = response.json()
print(created_user["id"])    # ID созданного пользователя

# POST с заголовками
response = requests.post(
    "https://api.example.com/users",
    json=new_user,
    headers={
        "Authorization": "Bearer token123",
        "X-Request-ID": "abc-123"
    }
)

# Особенности POST:
# - Имеет тело запроса
# - НЕ идемпотентный (каждый вызов создаёт новый ресурс)
# - Обычно возвращает 201 Created`
      },
      {
        type: "code",
        title: "PUT и PATCH — обновление",
        language: "python",
        code: `import requests

# PUT — полное обновление (нужно передать ВСЕ поля)
updated_user = {
    "name": "John Smith",        # Изменили
    "email": "john@example.com", # Оставили
    "role": "admin"              # Оставили
}

response = requests.put(
    "https://api.example.com/users/123",
    json=updated_user
)
print(response.status_code)  # 200 OK

# PATCH — частичное обновление (только изменённые поля)
partial_update = {
    "name": "John Smith"  # Только имя
}

response = requests.patch(
    "https://api.example.com/users/123",
    json=partial_update
)
print(response.status_code)  # 200 OK

# Разница PUT vs PATCH:
# PUT: Если не передать поле — оно станет null/default
# PATCH: Не переданные поля остаются без изменений`
      },
      {
        type: "code",
        title: "DELETE — удаление",
        language: "python",
        code: `import requests

# Удалить пользователя
response = requests.delete("https://api.example.com/users/123")
print(response.status_code)  # 204 No Content (успешно, без тела)
# или 200 OK с телом (удалённый объект)

# DELETE с подтверждением
response = requests.delete(
    "https://api.example.com/users/123",
    headers={"Authorization": "Bearer admin_token"}
)

# Особенности DELETE:
# - Идемпотентный (повторное удаление = та же ошибка 404)
# - Обычно возвращает 204 No Content или 200 OK`
      }
    ],
    tips: [
      "GET и DELETE не должны иметь тела запроса",
      "PUT идемпотентный — повторный вызов не создаёт дубликаты",
      "Используйте PATCH для частичных обновлений — это эффективнее"
    ]
  },

  "3-3": {
    title: "HTTP статус-коды",
    sections: [
      {
        type: "text",
        title: "Категории статус-кодов",
        content: `HTTP статус-коды — трёхзначные числа, сообщающие результат запроса:

**1xx — Информационные** (редко используются)
**2xx — Успех** — запрос выполнен успешно
**3xx — Перенаправление** — ресурс переехал
**4xx — Ошибка клиента** — проблема в запросе
**5xx — Ошибка сервера** — проблема на сервере

В тестировании чаще всего проверяем 2xx, 4xx и 5xx.`
      },
      {
        type: "code",
        title: "Коды успеха (2xx)",
        language: "python",
        code: `# 200 OK — универсальный успех
# Используется для GET, PUT, PATCH, DELETE
response = requests.get("/users/123")
assert response.status_code == 200

# 201 Created — ресурс создан
# Используется для POST
response = requests.post("/users", json={"name": "John"})
assert response.status_code == 201
assert "id" in response.json()  # Должен вернуть ID

# 204 No Content — успех без тела ответа
# Используется для DELETE
response = requests.delete("/users/123")
assert response.status_code == 204
assert response.text == ""  # Тело пустое

# 202 Accepted — запрос принят, но ещё не выполнен
# Для асинхронных операций
response = requests.post("/reports/generate")
assert response.status_code == 202
# Нужно позже проверить статус задачи`
      },
      {
        type: "code",
        title: "Ошибки клиента (4xx)",
        language: "python",
        code: `# 400 Bad Request — неверный формат запроса
response = requests.post("/users", json={"invalid": "data"})
assert response.status_code == 400
# Тело содержит описание ошибки

# 401 Unauthorized — требуется аутентификация
response = requests.get("/users", headers={})  # Без токена
assert response.status_code == 401

# 403 Forbidden — доступ запрещён (даже с аутентификацией)
response = requests.delete("/admin/settings", 
    headers={"Authorization": "Bearer user_token"})
assert response.status_code == 403

# 404 Not Found — ресурс не найден
response = requests.get("/users/99999")  # Несуществующий ID
assert response.status_code == 404

# 405 Method Not Allowed — метод не поддерживается
response = requests.delete("/users")  # DELETE для коллекции
assert response.status_code == 405

# 409 Conflict — конфликт (например, дубликат email)
response = requests.post("/users", json={"email": "existing@test.com"})
assert response.status_code == 409

# 422 Unprocessable Entity — валидация не пройдена
response = requests.post("/users", json={"email": "not-an-email"})
assert response.status_code == 422`
      },
      {
        type: "code",
        title: "Ошибки сервера (5xx)",
        language: "python",
        code: `# 500 Internal Server Error — ошибка на сервере
# Если видите 500 — это баг на бэкенде!
response = requests.get("/broken-endpoint")
if response.status_code == 500:
    print("BUG: Серверная ошибка!")
    print(response.text)  # Может содержать stack trace

# 502 Bad Gateway — ошибка прокси/балансировщика
# Бэкенд не отвечает

# 503 Service Unavailable — сервис недоступен
# Сервер перегружен или на обслуживании

# 504 Gateway Timeout — таймаут прокси
# Бэкенд слишком долго отвечает

# В тестах 5xx — это всегда баг!
def test_api_should_not_return_5xx():
    response = requests.get("/api/users")
    assert response.status_code < 500, \\
        f"Server error: {response.status_code}"`
      },
      {
        type: "code",
        title: "Тестирование статус-кодов",
        language: "python",
        code: `import pytest
import requests

BASE_URL = "https://api.example.com"

class TestUserAPI:
    
    def test_get_users_returns_200(self):
        response = requests.get(f"{BASE_URL}/users")
        assert response.status_code == 200
    
    def test_create_user_returns_201(self):
        response = requests.post(
            f"{BASE_URL}/users",
            json={"name": "Test", "email": "test@test.com"}
        )
        assert response.status_code == 201
    
    def test_get_nonexistent_user_returns_404(self):
        response = requests.get(f"{BASE_URL}/users/99999")
        assert response.status_code == 404
    
    def test_create_user_without_email_returns_400(self):
        response = requests.post(
            f"{BASE_URL}/users",
            json={"name": "Test"}  # Нет email
        )
        assert response.status_code in [400, 422]
    
    def test_unauthorized_access_returns_401(self):
        response = requests.get(f"{BASE_URL}/admin/settings")
        assert response.status_code == 401`
      }
    ],
    tips: [
      "Всегда проверяйте статус-код перед работой с телом ответа",
      "4xx — ошибка клиента, 5xx — баг на сервере",
      "Документируйте ожидаемые коды для каждого endpoint"
    ]
  },

  "3-4": {
    title: "Библиотека requests",
    sections: [
      {
        type: "text",
        title: "Почему requests?",
        content: `**requests** — самая популярная библиотека для HTTP-запросов в Python. Она проста в использовании и покрывает 99% случаев.

**Преимущества:**
• Простой и понятный API
• Автоматическая сериализация JSON
• Поддержка сессий и cookies
• Работа с заголовками и параметрами
• Обработка редиректов
• Поддержка SSL/TLS`
      },
      {
        type: "code",
        title: "Установка и базовое использование",
        language: "python",
        code: `# Установка
# pip install requests

import requests

# Базовый GET-запрос
response = requests.get("https://api.example.com/users")

# Атрибуты ответа
response.status_code     # 200
response.text            # Тело как строка
response.json()          # Тело как dict (если JSON)
response.content         # Тело как bytes
response.headers         # Заголовки ответа
response.url             # Финальный URL (после редиректов)
response.elapsed         # Время выполнения запроса
response.ok              # True если status_code < 400

# Проверка успешности
if response.ok:
    data = response.json()
else:
    print(f"Error: {response.status_code}")`
      },
      {
        type: "code",
        title: "Параметры запроса",
        language: "python",
        code: `import requests

# Query-параметры (добавляются к URL)
response = requests.get(
    "https://api.example.com/users",
    params={
        "role": "admin",
        "status": "active",
        "page": 1,
        "limit": 10
    }
)
# URL: /users?role=admin&status=active&page=1&limit=10

# Заголовки
response = requests.get(
    "https://api.example.com/users",
    headers={
        "Authorization": "Bearer your_token_here",
        "Accept": "application/json",
        "X-Request-ID": "unique-id-123"
    }
)

# Тело запроса (JSON)
response = requests.post(
    "https://api.example.com/users",
    json={
        "name": "John",
        "email": "john@example.com"
    }
)
# Content-Type: application/json устанавливается автоматически

# Тело запроса (form data)
response = requests.post(
    "https://api.example.com/login",
    data={
        "username": "john",
        "password": "secret"
    }
)
# Content-Type: application/x-www-form-urlencoded`
      },
      {
        type: "code",
        title: "Таймауты и обработка ошибок",
        language: "python",
        code: `import requests
from requests.exceptions import (
    Timeout, 
    ConnectionError, 
    HTTPError,
    RequestException
)

# Таймауты (ВСЕГДА указывайте в тестах!)
response = requests.get(
    "https://api.example.com/users",
    timeout=10  # Секунд
)

# Раздельные таймауты
response = requests.get(
    "https://api.example.com/users",
    timeout=(3, 10)  # (connect timeout, read timeout)
)

# Обработка ошибок
def safe_request(url):
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()  # Выбросит исключение для 4xx/5xx
        return response.json()
    
    except Timeout:
        print("Запрос превысил таймаут")
        return None
    
    except ConnectionError:
        print("Ошибка подключения к серверу")
        return None
    
    except HTTPError as e:
        print(f"HTTP ошибка: {e.response.status_code}")
        return None
    
    except RequestException as e:
        print(f"Ошибка запроса: {e}")
        return None`
      },
      {
        type: "code",
        title: "Практический пример: API клиент",
        language: "python",
        code: `import requests

class APIClient:
    """Клиент для работы с API."""
    
    def __init__(self, base_url, token=None):
        self.base_url = base_url.rstrip("/")
        self.session = requests.Session()
        self.session.timeout = 30
        
        if token:
            self.session.headers["Authorization"] = f"Bearer {token}"
        
        self.session.headers["Content-Type"] = "application/json"
    
    def get(self, endpoint, params=None):
        url = f"{self.base_url}/{endpoint}"
        response = self.session.get(url, params=params)
        return response
    
    def post(self, endpoint, data=None):
        url = f"{self.base_url}/{endpoint}"
        response = self.session.post(url, json=data)
        return response
    
    def put(self, endpoint, data=None):
        url = f"{self.base_url}/{endpoint}"
        response = self.session.put(url, json=data)
        return response
    
    def delete(self, endpoint):
        url = f"{self.base_url}/{endpoint}"
        response = self.session.delete(url)
        return response

# Использование
client = APIClient("https://api.example.com", token="your_token")
users = client.get("users").json()
new_user = client.post("users", {"name": "John"}).json()`
      }
    ],
    tips: [
      "Всегда указывайте timeout — без него запрос может висеть вечно",
      "Используйте Session для переиспользования соединений и cookies",
      "json= автоматически сериализует dict и ставит Content-Type"
    ]
  },

  "3-5": {
    title: "Headers и Body",
    sections: [
      {
        type: "text",
        title: "HTTP заголовки",
        content: `**Headers (заголовки)** — это метаданные HTTP-запроса и ответа. Они содержат информацию о формате данных, авторизации, кэшировании и многом другом.

**Важные заголовки запроса:**
• **Content-Type** — формат тела запроса
• **Accept** — какой формат ответа хотим получить
• **Authorization** — данные для аутентификации
• **User-Agent** — информация о клиенте

**Важные заголовки ответа:**
• **Content-Type** — формат тела ответа
• **Content-Length** — размер тела в байтах
• **Set-Cookie** — установка cookies
• **Cache-Control** — правила кэширования`
      },
      {
        type: "code",
        title: "Работа с заголовками",
        language: "python",
        code: `import requests

# Отправка заголовков
response = requests.get(
    "https://api.example.com/users",
    headers={
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "Accept": "application/json",
        "Accept-Language": "ru-RU,ru;q=0.9,en;q=0.8",
        "X-Request-ID": "unique-request-id",
        "User-Agent": "MyTestClient/1.0"
    }
)

# Чтение заголовков ответа
print(response.headers)
# {'Content-Type': 'application/json', 'Content-Length': '1234', ...}

print(response.headers["Content-Type"])
# application/json

# Безопасное получение заголовка
content_type = response.headers.get("Content-Type", "unknown")

# Проверка заголовков в тестах
def test_response_content_type():
    response = requests.get("/api/users")
    assert "application/json" in response.headers["Content-Type"]`
      },
      {
        type: "text",
        title: "Content-Type: форматы данных",
        content: `**Content-Type** определяет формат тела запроса/ответа:

• **application/json** — JSON (самый частый в API)
• **application/x-www-form-urlencoded** — данные формы
• **multipart/form-data** — формы с файлами
• **text/plain** — простой текст
• **text/html** — HTML
• **application/xml** — XML`
      },
      {
        type: "code",
        title: "Разные форматы тела запроса",
        language: "python",
        code: `import requests

# JSON (самый частый случай)
response = requests.post(
    "https://api.example.com/users",
    json={"name": "John", "email": "john@test.com"}
)
# Content-Type: application/json — устанавливается автоматически

# Form data (как HTML-форма)
response = requests.post(
    "https://api.example.com/login",
    data={"username": "john", "password": "secret"}
)
# Content-Type: application/x-www-form-urlencoded

# Загрузка файла
with open("document.pdf", "rb") as f:
    response = requests.post(
        "https://api.example.com/upload",
        files={"file": ("document.pdf", f, "application/pdf")}
    )
# Content-Type: multipart/form-data

# Сырые данные
response = requests.post(
    "https://api.example.com/data",
    data="raw text data",
    headers={"Content-Type": "text/plain"}
)`
      },
      {
        type: "code",
        title: "Парсинг тела ответа",
        language: "python",
        code: `import requests

response = requests.get("https://api.example.com/users")

# JSON ответ (самый частый случай)
if "application/json" in response.headers.get("Content-Type", ""):
    data = response.json()
    print(data["users"])

# Текстовый ответ
text = response.text
print(text)

# Бинарные данные (файлы, изображения)
content = response.content
with open("downloaded_file.pdf", "wb") as f:
    f.write(content)

# Потоковое скачивание больших файлов
response = requests.get(
    "https://example.com/large_file.zip",
    stream=True
)
with open("large_file.zip", "wb") as f:
    for chunk in response.iter_content(chunk_size=8192):
        f.write(chunk)`
      }
    ],
    tips: [
      "Используйте json= параметр вместо ручной сериализации",
      "Проверяйте Content-Type ответа перед парсингом",
      "Для загрузки файлов используйте files= параметр"
    ]
  },

  "3-6": {
    title: "Парсинг JSON-ответов",
    sections: [
      {
        type: "text",
        title: "Работа с JSON в API-тестах",
        content: `JSON — стандартный формат данных в REST API. При тестировании вам нужно:

1. **Отправлять** JSON в теле запроса
2. **Парсить** JSON из ответа
3. **Проверять** структуру и значения
4. **Извлекать** нужные данные для следующих запросов`
      },
      {
        type: "code",
        title: "Базовый парсинг",
        language: "python",
        code: `import requests

response = requests.get("https://jsonplaceholder.typicode.com/users/1")

# Получаем JSON как Python dict
user = response.json()

# Доступ к полям
print(user["id"])           # 1
print(user["name"])         # "Leanne Graham"
print(user["email"])        # "Sincere@april.biz"

# Вложенные объекты
print(user["address"]["city"])     # "Gwenborough"
print(user["company"]["name"])     # "Romaguera-Crona"

# Безопасный доступ (если ключа может не быть)
phone = user.get("phone", "N/A")
website = user.get("website", "N/A")`
      },
      {
        type: "code",
        title: "Работа со списками",
        language: "python",
        code: `import requests

# Получаем список пользователей
response = requests.get("https://jsonplaceholder.typicode.com/users")
users = response.json()

# users — это список
print(len(users))           # 10
print(users[0]["name"])     # "Leanne Graham"

# Перебор списка
for user in users:
    print(f"{user['id']}: {user['name']}")

# Фильтрация с list comprehension
# Найти пользователей с gmail
gmail_users = [u for u in users if "gmail" in u["email"].lower()]

# Извлечь только имена
names = [u["name"] for u in users]

# Найти пользователя по условию
admin = next((u for u in users if u["username"] == "Bret"), None)
if admin:
    print(f"Found: {admin['name']}")`
      },
      {
        type: "code",
        title: "Проверки JSON в тестах",
        language: "python",
        code: `import requests
import pytest

def test_user_response_structure():
    """Проверяем структуру ответа."""
    response = requests.get("https://api.example.com/users/1")
    user = response.json()
    
    # Проверка наличия обязательных полей
    assert "id" in user
    assert "name" in user
    assert "email" in user
    
    # Проверка типов
    assert isinstance(user["id"], int)
    assert isinstance(user["name"], str)
    assert isinstance(user["email"], str)
    
    # Проверка значений
    assert user["id"] > 0
    assert "@" in user["email"]
    assert len(user["name"]) > 0

def test_users_list():
    """Проверяем список пользователей."""
    response = requests.get("https://api.example.com/users")
    users = response.json()
    
    # Проверка что это список
    assert isinstance(users, list)
    
    # Проверка что не пустой
    assert len(users) > 0
    
    # Проверка каждого элемента
    for user in users:
        assert "id" in user
        assert "name" in user`
      },
      {
        type: "code",
        title: "Извлечение данных для цепочки запросов",
        language: "python",
        code: `import requests

BASE_URL = "https://api.example.com"

def test_create_and_get_user():
    """Создаём пользователя и проверяем его."""
    
    # 1. Создаём пользователя
    new_user = {
        "name": "Test User",
        "email": "test@example.com"
    }
    
    create_response = requests.post(
        f"{BASE_URL}/users",
        json=new_user
    )
    assert create_response.status_code == 201
    
    # 2. Извлекаем ID созданного пользователя
    created = create_response.json()
    user_id = created["id"]
    
    # 3. Получаем пользователя по ID
    get_response = requests.get(f"{BASE_URL}/users/{user_id}")
    assert get_response.status_code == 200
    
    # 4. Проверяем данные
    fetched = get_response.json()
    assert fetched["name"] == new_user["name"]
    assert fetched["email"] == new_user["email"]
    
    # 5. Удаляем тестового пользователя
    delete_response = requests.delete(f"{BASE_URL}/users/{user_id}")
    assert delete_response.status_code == 204`
      }
    ],
    tips: [
      "Всегда проверяйте status_code перед вызовом .json()",
      "Используйте .get() для безопасного доступа к полям",
      "Сохраняйте ID созданных ресурсов для последующих операций"
    ]
  },

  "3-7": {
    title: "Практика: Тесты открытого API",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Напишите тесты для открытого API **JSONPlaceholder** (https://jsonplaceholder.typicode.com).

Этот API имитирует типичный REST API с ресурсами:
• /posts — посты
• /users — пользователи
• /comments — комментарии

Создайте тесты для основных операций CRUD.`
      },
      {
        type: "code",
        title: "Решение: conftest.py",
        language: "python",
        code: `# tests/api/conftest.py
import pytest
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"

@pytest.fixture(scope="session")
def api_url():
    """Базовый URL API."""
    return BASE_URL

@pytest.fixture
def session():
    """Сессия requests с настройками."""
    s = requests.Session()
    s.headers.update({
        "Content-Type": "application/json"
    })
    return s

@pytest.fixture
def sample_post():
    """Тестовые данные для поста."""
    return {
        "title": "Test Post",
        "body": "This is a test post content",
        "userId": 1
    }`
      },
      {
        type: "code",
        title: "Решение: Тесты GET",
        language: "python",
        code: `# tests/api/test_posts_get.py
import pytest
import requests

class TestGetPosts:
    """Тесты получения постов."""
    
    def test_get_all_posts_returns_200(self, api_url):
        response = requests.get(f"{api_url}/posts")
        assert response.status_code == 200
    
    def test_get_all_posts_returns_list(self, api_url):
        response = requests.get(f"{api_url}/posts")
        posts = response.json()
        
        assert isinstance(posts, list)
        assert len(posts) == 100  # JSONPlaceholder возвращает 100 постов
    
    def test_post_has_required_fields(self, api_url):
        response = requests.get(f"{api_url}/posts/1")
        post = response.json()
        
        assert "id" in post
        assert "title" in post
        assert "body" in post
        assert "userId" in post
    
    def test_get_nonexistent_post_returns_404(self, api_url):
        response = requests.get(f"{api_url}/posts/99999")
        assert response.status_code == 404
    
    def test_filter_posts_by_user(self, api_url):
        response = requests.get(f"{api_url}/posts", params={"userId": 1})
        posts = response.json()
        
        assert len(posts) > 0
        for post in posts:
            assert post["userId"] == 1`
      },
      {
        type: "code",
        title: "Решение: Тесты POST, PUT, DELETE",
        language: "python",
        code: `# tests/api/test_posts_crud.py
import pytest
import requests

class TestCreatePost:
    """Тесты создания постов."""
    
    def test_create_post_returns_201(self, api_url, sample_post):
        response = requests.post(f"{api_url}/posts", json=sample_post)
        assert response.status_code == 201
    
    def test_create_post_returns_id(self, api_url, sample_post):
        response = requests.post(f"{api_url}/posts", json=sample_post)
        created = response.json()
        
        assert "id" in created
        assert created["title"] == sample_post["title"]

class TestUpdatePost:
    """Тесты обновления постов."""
    
    def test_update_post_returns_200(self, api_url):
        updated_data = {"title": "Updated Title"}
        response = requests.patch(f"{api_url}/posts/1", json=updated_data)
        assert response.status_code == 200
    
    def test_update_post_changes_data(self, api_url):
        updated_data = {"title": "New Title"}
        response = requests.patch(f"{api_url}/posts/1", json=updated_data)
        result = response.json()
        
        assert result["title"] == "New Title"

class TestDeletePost:
    """Тесты удаления постов."""
    
    def test_delete_post_returns_200(self, api_url):
        response = requests.delete(f"{api_url}/posts/1")
        assert response.status_code == 200`
      }
    ],
    tips: [
      "JSONPlaceholder не сохраняет изменения — это mock API",
      "Группируйте тесты по операциям (GET, POST, PUT, DELETE)",
      "Используйте фикстуры для тестовых данных"
    ]
  },

  "3-8": {
    title: "Авторизация",
    sections: [
      {
        type: "text",
        title: "Типы аутентификации в API",
        content: `**Аутентификация** — проверка личности пользователя.
**Авторизация** — проверка прав доступа.

Основные методы аутентификации в API:

**1. API Key** — простой ключ в заголовке или параметрах
**2. Basic Auth** — логин:пароль в заголовке Authorization
**3. Bearer Token (JWT)** — токен в заголовке Authorization
**4. OAuth 2.0** — протокол для делегированной авторизации

В корпоративных API чаще всего используют JWT (JSON Web Token).`
      },
      {
        type: "code",
        title: "API Key",
        language: "python",
        code: `import requests

# API Key в заголовке
response = requests.get(
    "https://api.example.com/data",
    headers={"X-API-Key": "your_api_key_here"}
)

# API Key в параметрах запроса
response = requests.get(
    "https://api.example.com/data",
    params={"api_key": "your_api_key_here"}
)

# Пример: OpenWeatherMap API
API_KEY = "your_openweather_key"
response = requests.get(
    "https://api.openweathermap.org/data/2.5/weather",
    params={
        "q": "Moscow",
        "appid": API_KEY,
        "units": "metric"
    }
)`
      },
      {
        type: "code",
        title: "Basic Auth",
        language: "python",
        code: `import requests
from requests.auth import HTTPBasicAuth
import base64

# Способ 1: HTTPBasicAuth (рекомендуется)
response = requests.get(
    "https://api.example.com/users",
    auth=HTTPBasicAuth("username", "password")
)

# Способ 2: Кортеж (сокращённая форма)
response = requests.get(
    "https://api.example.com/users",
    auth=("username", "password")
)

# Способ 3: Ручное формирование заголовка
credentials = base64.b64encode(b"username:password").decode()
response = requests.get(
    "https://api.example.com/users",
    headers={"Authorization": f"Basic {credentials}"}
)

# Basic Auth используется для:
# - Простых API без сложной авторизации
# - Доступа к Git репозиториям
# - Админских панелей`
      },
      {
        type: "code",
        title: "Bearer Token (JWT)",
        language: "python",
        code: `import requests

# Получение токена (логин)
login_response = requests.post(
    "https://api.example.com/auth/login",
    json={
        "email": "user@example.com",
        "password": "secret123"
    }
)

token = login_response.json()["access_token"]
# eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Использование токена в запросах
response = requests.get(
    "https://api.example.com/users/me",
    headers={"Authorization": f"Bearer {token}"}
)

# Токен в Session (для множества запросов)
session = requests.Session()
session.headers["Authorization"] = f"Bearer {token}"

# Все запросы через session будут с токеном
users = session.get("https://api.example.com/users").json()
profile = session.get("https://api.example.com/profile").json()`
      },
      {
        type: "code",
        title: "Пример: API клиент с авторизацией",
        language: "python",
        code: `import requests

class AuthenticatedAPIClient:
    """API клиент с авторизацией."""
    
    def __init__(self, base_url):
        self.base_url = base_url
        self.session = requests.Session()
        self.token = None
    
    def login(self, email, password):
        """Выполняет логин и сохраняет токен."""
        response = self.session.post(
            f"{self.base_url}/auth/login",
            json={"email": email, "password": password}
        )
        
        if response.status_code == 200:
            self.token = response.json()["access_token"]
            self.session.headers["Authorization"] = f"Bearer {self.token}"
            return True
        return False
    
    def logout(self):
        """Выход из системы."""
        self.session.post(f"{self.base_url}/auth/logout")
        self.token = None
        self.session.headers.pop("Authorization", None)
    
    def get(self, endpoint):
        return self.session.get(f"{self.base_url}/{endpoint}")
    
    def post(self, endpoint, data):
        return self.session.post(f"{self.base_url}/{endpoint}", json=data)

# Использование
client = AuthenticatedAPIClient("https://api.example.com")
client.login("admin@example.com", "admin123")

users = client.get("users").json()
client.logout()`
      }
    ],
    tips: [
      "Храните токены в переменных окружения, не в коде",
      "JWT токены имеют срок действия — обновляйте их",
      "Используйте Session для автоматической передачи токена"
    ]
  },

  "3-9": {
    title: "Сессии и cookies",
    sections: [
      {
        type: "text",
        title: "Зачем нужны сессии?",
        content: `**requests.Session()** позволяет:

• **Сохранять cookies** между запросами
• **Переиспользовать соединения** (быстрее)
• **Хранить общие заголовки** (авторизация)
• **Сохранять параметры** (base_url, timeout)

Сессии критически важны для:
• Тестирования с авторизацией
• Работы с CSRF-токенами
• Имитации поведения браузера`
      },
      {
        type: "code",
        title: "Базовая работа с Session",
        language: "python",
        code: `import requests

# Создание сессии
session = requests.Session()

# Установка общих заголовков
session.headers.update({
    "User-Agent": "MyTestClient/1.0",
    "Accept": "application/json"
})

# Все запросы через session будут иметь эти заголовки
response1 = session.get("https://api.example.com/users")
response2 = session.get("https://api.example.com/products")

# Cookies сохраняются автоматически
login_response = session.post(
    "https://example.com/login",
    data={"username": "john", "password": "secret"}
)
# Если сервер установит cookie — оно сохранится в session

# Последующие запросы автоматически отправят cookies
profile = session.get("https://example.com/profile")

# Закрытие сессии
session.close()`
      },
      {
        type: "code",
        title: "Работа с cookies",
        language: "python",
        code: `import requests

session = requests.Session()

# Просмотр cookies после запроса
response = session.get("https://example.com")
print(session.cookies.get_dict())
# {'session_id': 'abc123', 'csrftoken': 'xyz789'}

# Ручная установка cookies
session.cookies.set("my_cookie", "my_value")

# Или через headers
response = requests.get(
    "https://example.com",
    cookies={"session_id": "abc123"}
)

# Получить конкретный cookie
csrf_token = session.cookies.get("csrftoken")

# Очистить cookies
session.cookies.clear()

# Сохранить cookies в файл
import pickle
with open("cookies.pkl", "wb") as f:
    pickle.dump(session.cookies, f)

# Загрузить cookies
with open("cookies.pkl", "rb") as f:
    session.cookies.update(pickle.load(f))`
      },
      {
        type: "code",
        title: "Пример: логин через форму с CSRF",
        language: "python",
        code: `import requests
from bs4 import BeautifulSoup

def login_with_csrf(base_url, username, password):
    """Логин на сайт с CSRF-защитой."""
    
    session = requests.Session()
    
    # 1. Получаем страницу логина и CSRF-токен
    login_page = session.get(f"{base_url}/login")
    
    # Парсим CSRF токен из HTML
    soup = BeautifulSoup(login_page.text, "html.parser")
    csrf_input = soup.find("input", {"name": "csrf_token"})
    csrf_token = csrf_input["value"] if csrf_input else None
    
    # 2. Отправляем форму логина
    login_data = {
        "username": username,
        "password": password,
        "csrf_token": csrf_token
    }
    
    response = session.post(
        f"{base_url}/login",
        data=login_data
    )
    
    # 3. Проверяем успешность
    if response.status_code == 200 and "dashboard" in response.url:
        print("Login successful!")
        return session
    else:
        print("Login failed!")
        return None

# Использование
session = login_with_csrf("https://example.com", "user", "pass")
if session:
    # Используем session для авторизованных запросов
    profile = session.get("https://example.com/profile")
    session.close()`
      }
    ],
    tips: [
      "Всегда используйте Session для последовательных запросов",
      "Session автоматически обрабатывает cookies и редиректы",
      "Закрывайте Session после использования"
    ]
  },

  "3-10": {
    title: "Валидация схемы ответа",
    sections: [
      {
        type: "text",
        title: "Зачем валидировать схему?",
        content: `**Валидация схемы** проверяет структуру JSON-ответа:
• Все ли обязательные поля присутствуют?
• Правильные ли типы данных?
• Соответствует ли формат ожиданиям?

Это защищает от:
• Изменений в API без уведомления
• Неожиданных типов данных
• Отсутствующих полей

Популярные библиотеки:
• **jsonschema** — валидация по JSON Schema
• **pydantic** — валидация с Python-моделями`
      },
      {
        type: "code",
        title: "jsonschema",
        language: "python",
        code: `# pip install jsonschema
from jsonschema import validate, ValidationError

# Определяем схему
user_schema = {
    "type": "object",
    "required": ["id", "name", "email"],
    "properties": {
        "id": {"type": "integer"},
        "name": {"type": "string", "minLength": 1},
        "email": {"type": "string", "format": "email"},
        "age": {"type": "integer", "minimum": 0, "maximum": 150},
        "roles": {
            "type": "array",
            "items": {"type": "string"}
        }
    }
}

# Валидация
user_data = {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "roles": ["admin", "user"]
}

try:
    validate(instance=user_data, schema=user_schema)
    print("Validation passed!")
except ValidationError as e:
    print(f"Validation failed: {e.message}")`
      },
      {
        type: "code",
        title: "pydantic (рекомендуется)",
        language: "python",
        code: `# pip install pydantic
from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional

# Определяем модели
class User(BaseModel):
    id: int
    name: str = Field(min_length=1)
    email: EmailStr
    age: Optional[int] = Field(None, ge=0, le=150)
    roles: List[str] = []

# Валидация
user_data = {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "roles": ["admin"]
}

try:
    user = User(**user_data)  # Создаёт объект и валидирует
    print(f"Valid user: {user.name}")
    print(f"Email: {user.email}")
except ValueError as e:
    print(f"Validation error: {e}")

# Использование в тестах
def test_user_response():
    response = requests.get("/api/users/1")
    user = User(**response.json())  # Валидация автоматически
    
    assert user.id == 1
    assert user.name == "John Doe"`
      },
      {
        type: "code",
        title: "Практический пример валидации",
        language: "python",
        code: `from pydantic import BaseModel
from typing import List
import requests
import pytest

# Модели для API
class Address(BaseModel):
    city: str
    street: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    address: Address

class UsersListResponse(BaseModel):
    users: List[UserResponse]
    total: int
    page: int

# Тесты с валидацией
class TestUserAPI:
    
    def test_get_user_schema(self):
        """Проверяем схему ответа GET /users/{id}"""
        response = requests.get("https://api.example.com/users/1")
        
        # Валидация через pydantic
        user = UserResponse(**response.json())
        
        assert user.id == 1
        assert "@" in user.email
    
    def test_get_users_list_schema(self):
        """Проверяем схему списка пользователей"""
        response = requests.get("https://api.example.com/users")
        
        data = UsersListResponse(**response.json())
        
        assert data.total > 0
        assert len(data.users) <= data.total`
      }
    ],
    tips: [
      "pydantic удобнее jsonschema для Python-проектов",
      "Храните схемы отдельно от тестов",
      "Валидируйте и успешные ответы, и ошибки"
    ]
  },

  "3-11": {
    title: "Data-driven testing",
    sections: [
      {
        type: "text",
        title: "Что такое Data-driven testing?",
        content: `**Data-driven testing (DDT)** — подход, где тестовые данные отделены от логики тестов. Один тест запускается многократно с разными наборами данных.

**Преимущества:**
• Легко добавлять новые тест-кейсы (просто добавьте данные)
• Тестовая логика не дублируется
• Данные можно хранить в файлах (CSV, JSON, Excel)
• Удобно для тестирования граничных случаев`
      },
      {
        type: "code",
        title: "DDT с pytest.mark.parametrize",
        language: "python",
        code: `import pytest
import requests

BASE_URL = "https://api.example.com"

# Тестовые данные в коде
@pytest.mark.parametrize("user_id, expected_name", [
    (1, "John Doe"),
    (2, "Jane Smith"),
    (3, "Bob Wilson"),
])
def test_get_user_by_id(user_id, expected_name):
    response = requests.get(f"{BASE_URL}/users/{user_id}")
    assert response.status_code == 200
    assert response.json()["name"] == expected_name

# Негативные тесты
@pytest.mark.parametrize("invalid_data, expected_error", [
    ({"email": "not-email"}, "Invalid email format"),
    ({"name": ""}, "Name is required"),
    ({"age": -1}, "Age must be positive"),
    ({"age": 200}, "Age must be less than 150"),
])
def test_create_user_validation(invalid_data, expected_error):
    response = requests.post(f"{BASE_URL}/users", json=invalid_data)
    assert response.status_code == 400
    assert expected_error in response.json()["message"]`
      },
      {
        type: "code",
        title: "DDT из JSON-файла",
        language: "python",
        code: `# test_data/users.json
# [
#     {"input": {"name": "John", "email": "john@test.com"}, "expected_status": 201},
#     {"input": {"name": "", "email": "john@test.com"}, "expected_status": 400},
#     {"input": {"name": "John", "email": "invalid"}, "expected_status": 400}
# ]

import pytest
import requests
import json

def load_test_data(filename):
    """Загружает тестовые данные из JSON."""
    with open(f"test_data/{filename}", "r") as f:
        return json.load(f)

# Загружаем данные
user_test_cases = load_test_data("users.json")

@pytest.mark.parametrize("test_case", user_test_cases)
def test_create_user(test_case):
    response = requests.post(
        "https://api.example.com/users",
        json=test_case["input"]
    )
    assert response.status_code == test_case["expected_status"]`
      },
      {
        type: "code",
        title: "DDT из CSV-файла",
        language: "python",
        code: `# test_data/login_cases.csv
# username,password,expected_result
# admin,admin123,success
# admin,wrong,failure
# ,password,failure
# user,user123,success

import pytest
import csv
import requests

def load_csv_data(filename):
    """Загружает тестовые данные из CSV."""
    data = []
    with open(f"test_data/{filename}", "r") as f:
        reader = csv.DictReader(f)
        for row in reader:
            data.append(row)
    return data

login_cases = load_csv_data("login_cases.csv")

@pytest.mark.parametrize("case", login_cases)
def test_login(case):
    response = requests.post(
        "https://api.example.com/auth/login",
        json={
            "username": case["username"],
            "password": case["password"]
        }
    )
    
    if case["expected_result"] == "success":
        assert response.status_code == 200
    else:
        assert response.status_code == 401`
      }
    ],
    tips: [
      "Храните тестовые данные в отдельных файлах",
      "Используйте понятные имена для тест-кейсов",
      "Добавляйте граничные случаи и негативные сценарии"
    ]
  },

  "3-12": {
    title: "Практика: Тест-сьют для REST API",
    sections: [
      {
        type: "text",
        title: "Задание",
        content: `Создайте полноценный тест-сьют для API **reqres.in** (https://reqres.in).

Этот API поддерживает:
• Регистрацию и логин
• CRUD для пользователей
• Работу с ресурсами
• Delayed responses

Реализуйте тесты с фикстурами, параметризацией и валидацией.`
      },
      {
        type: "code",
        title: "Структура проекта",
        language: "text",
        code: `api_tests/
├── conftest.py           # Фикстуры
├── api_client.py         # API клиент
├── schemas.py            # Pydantic модели
├── test_users.py         # Тесты пользователей
├── test_auth.py          # Тесты авторизации
└── test_data/
    └── users.json        # Тестовые данные`
      },
      {
        type: "code",
        title: "API клиент",
        language: "python",
        code: `# api_client.py
import requests

class ReqresClient:
    """Клиент для Reqres API."""
    
    BASE_URL = "https://reqres.in/api"
    
    def __init__(self):
        self.session = requests.Session()
        self.session.headers["Content-Type"] = "application/json"
    
    def get_users(self, page=1):
        return self.session.get(f"{self.BASE_URL}/users", params={"page": page})
    
    def get_user(self, user_id):
        return self.session.get(f"{self.BASE_URL}/users/{user_id}")
    
    def create_user(self, name, job):
        return self.session.post(
            f"{self.BASE_URL}/users",
            json={"name": name, "job": job}
        )
    
    def update_user(self, user_id, name, job):
        return self.session.put(
            f"{self.BASE_URL}/users/{user_id}",
            json={"name": name, "job": job}
        )
    
    def delete_user(self, user_id):
        return self.session.delete(f"{self.BASE_URL}/users/{user_id}")
    
    def register(self, email, password):
        return self.session.post(
            f"{self.BASE_URL}/register",
            json={"email": email, "password": password}
        )
    
    def login(self, email, password):
        return self.session.post(
            f"{self.BASE_URL}/login",
            json={"email": email, "password": password}
        )`
      },
      {
        type: "code",
        title: "Тесты пользователей",
        language: "python",
        code: `# test_users.py
import pytest
from api_client import ReqresClient

@pytest.fixture
def client():
    return ReqresClient()

class TestGetUsers:
    def test_get_users_returns_200(self, client):
        response = client.get_users()
        assert response.status_code == 200
    
    def test_get_users_returns_list(self, client):
        response = client.get_users()
        data = response.json()
        
        assert "data" in data
        assert isinstance(data["data"], list)
    
    def test_get_single_user(self, client):
        response = client.get_user(2)
        assert response.status_code == 200
        
        user = response.json()["data"]
        assert user["id"] == 2

class TestCreateUser:
    def test_create_user_returns_201(self, client):
        response = client.create_user("morpheus", "leader")
        assert response.status_code == 201
    
    def test_create_user_returns_id(self, client):
        response = client.create_user("neo", "the one")
        data = response.json()
        
        assert "id" in data
        assert "createdAt" in data

class TestDeleteUser:
    def test_delete_user_returns_204(self, client):
        response = client.delete_user(2)
        assert response.status_code == 204`
      }
    ],
    tips: [
      "reqres.in — отличный API для практики",
      "Создавайте переиспользуемый API-клиент",
      "Проверяйте и позитивные, и негативные сценарии"
    ]
  }
};

export default lessonContent4;

