# 🥐 Éclair & Délice

<div align="center">

![Éclair & Délice](public/img/logo-eclair.png)

*French Pastry Shop — Artisan délices in the heart of Paris*

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Zustand](https://img.shields.io/badge/Zustand-5.0-8B5CF6?logo=react&logoColor=white)](https://zustand-demo.pmnd.rs/)
[![Zod](https://img.shields.io/badge/Zod-3.24-3E67B1?logo=zod&logoColor=white)](https://zod.dev/)
[![SCSS](https://img.shields.io/badge/SCSS-1.83-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[![Status](https://img.shields.io/badge/Status-In%20Development-FF6B6B?style=for-the-badge)](https://github.com)

</div>

---

## ✨ О проекте

<div align="center">

**Éclair & Délice** — это элегантный онлайн-магазин французской кондитерской, 
где традиции парижских pâtisseries встречаются с современными веб-технологиями.

*"Сладкая элегантность в сердце Парижа"*

</div>

---

## 🎨 Интерфейс

<div align="center">

| | | |
|:---:|:---:|:---:|
| 🏠 **Главная** | 🛒 **Корзина** | 👤 **Профиль** |
| Hero секция | Добавление товаров | Регистрация / Вход |
| Меню (30+ десертов) | Изменение количества | История заказов |
| О нас | Оформление заказа | Личные данные |

</div>

---

## 🚀 Технологический стек

<details open>
<summary><b>Frontend</b></summary>

| Технология | Назначение |
|:---|:---|
| **Next.js 16** | React фреймворк с SSR/SSG |
| **TypeScript** | Типизация проекта |
| **SCSS** | Стилизация (без Tailwind) |
| **Zustand** | Управление состоянием корзины и пользователя |
| **React Hook Form** | Формы с валидацией |
| **Intersection Observer** | Плавные анимации при скролле |

</details>

<details open>
<summary><b>Backend</b></summary>

| Технология | Назначение |
|:---|:---|
| **Next.js API Routes** | REST API эндпоинты |
| **Zod** | Серверная валидация данных |
| **JSON Storage** | Временное хранение данных |

</details>

<details>
<summary><b>Планируется добавить</b></summary>

| Технология | Назначение |
|:---|:---|
| **Prisma + PostgreSQL** | Постоянная база данных |
| **NextAuth.js** | Полноценная аутентификация |
| **Stripe** | Платёжная система |
| **React Query** | Кэширование запросов |
| **Jest + Cypress** | Unit и E2E тесты |
| **Docker** | Контейнеризация |
| **Storybook** | Документация компонентов |

</details>

---

## 📂 Структура проекта

```
eclair-delice/
├── src/
│   ├── app/                    # 📄 Страницы и API
│   │   ├── api/orders/         # 🔧 API заказов
│   │   ├── cart/               # 🛒 Корзина
│   │   ├── checkout/           # 💳 Оформление
│   │   ├── profile/            # 👤 Профиль
│   │   ├── globals.scss        # 🎨 Глобальные стили
│   │   ├── layout.tsx          # 📐 Главный layout
│   │   └── page.tsx            # 🏠 Главная страница
│   │
│   ├── components/             # 🧩 React компоненты
│   │   ├── About.tsx           # ℹ️ О нас
│   │   ├── CartIcon.tsx        # 🛒 Иконка корзины
│   │   ├── Contact.tsx         # 📞 Контакты
│   │   ├── Features.tsx        # ✨ Преимущества
│   │   ├── Footer.tsx          # 📝 Футер
│   │   ├── Header.tsx          # 🎯 Шапка с навигацией
│   │   ├── Hero.tsx            # 🎪 Главный баннер
│   │   ├── MenuCard.tsx        # 🍰 Карточка товара
│   │   ├── MenuGrid.tsx        # 🧁 Сетка меню
│   │   ├── OrderForm.tsx       # 📋 Форма заказа
│   │   └── ProfileForm.tsx     # 👤 Форма профиля
│   │
│   ├── store/                  # 🗄️ Zustand хранилища
│   │   ├── cartStore.ts        # 🛒 Корзина
│   │   └── userStore.ts        # 👤 Пользователь
│   │
│   ├── data/                   # 💾 Данные (временно JSON)
│   │   ├── products.json       # 🍰 30+ десертов
│   │   ├── users.json          # 👥 Пользователи
│   │   └── orders.json         # 📦 Заказы
│   │
│   ├── types/                  # 📐 TypeScript типы
│   │   └── index.ts            # Интерфейсы и типы
│   │
│   └── lib/                    # 🛠️ Утилиты
│       └── validators.ts       # ✅ Zod схемы валидации
│
├── public/                     # 🌐 Статические файлы
│   └── img/                    # 🖼️ Изображения
│       ├── logo-eclair.png     # Логотип
│       ├── background.png      # Hero фон
│       ├── fruit-cake.jpg      # About фото
│       └── *.jpg               # Фото десертов (30+)
│
├── next.config.ts              # ⚙️ Конфигурация Next.js
├── tsconfig.json               # 📘 Конфигурация TypeScript
└── package.json                # 📦 Зависимости
```

---

## 🚀 Быстрый старт

### Предварительные требования
- **Node.js** 18+
- **npm** 9+

### Установка

```bash
# Клонируем репозиторий
git clone https://github.com/your-username/eclair-delice.git
cd eclair-delice

# Устанавливаем зависимости
npm install

# Запускаем в режиме разработки
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшена

```bash
npm run build
npm start
```

---

## 📱 Скриншоты

<div align="center">

| | |
|:---:|:---:|
| **Hero секция** | **Меню десертов** |
| Красивый заголовок, CTA кнопки, фото | Сетка с карточками товаров |
| | |
| **Корзина** | **Оформление заказа** |
| Список товаров, счётчик, сумма | Форма с валидацией |

</div>

---

## 🎯 Функциональность

<details open>
<summary><b>✅ Готово</b></summary>

- [x] Адаптивная вёрстка (мобильная, планшет, десктоп)
- [x] Анимации появления элементов при скролле
- [x] Корзина покупок (добавление, удаление, изменение количества)
- [x] Счётчики товаров прямо в карточках
- [x] Оформление заказа с валидацией
- [x] Регистрация и вход пользователя
- [x] API для создания заказов
- [x] Сохранение корзины между сессиями

</details>

<details>
<summary><b>🚧 В разработке</b></summary>

- [ ] База данных (Prisma + PostgreSQL)
- [ ] Система платежей (Stripe)
- [ ] Полноценная аутентификация (NextAuth.js)
- [ ] Админ-панель для управления заказами
- [ ] Поиск и фильтрация товаров
- [ ] Система рейтингов и отзывов
- [ ] Программа лояльности
- [ ] Мультиязычность (FR/EN/RU)

</details>

<details>
<summary><b>📋 Планируется</b></summary>

- [ ] Unit и E2E тесты
- [ ] Docker-контейнеризация
- [ ] CI/CD пайплайн
- [ ] Storybook документация
- [ ] PWA поддержка
- [ ] Мониторинг (Sentry)

</details>

---

## 🎨 Цветовая палитра

| Цвет | Hex | Использование |
|:---|:---|:---|
| 🥐 Карамельный | `#C88952` | Акцентный цвет, ссылки |
| 🍫 Шоколадный | `#5B331D` | Текст, навигация |
| 🍰 Кремовый | `#FFF9F3` | Фон страницы |
| 🍪 Золотой | `#D9A46E` | Кнопки, градиенты |
| 🌸 Розовый | `#F8D7C2` | Декоративный фон |
| ☕ Кофейный | `#6B4F3D` | Вторичный текст |

---

## 🤝 Контрибьютинг

Проект в активной разработке! Хотите помочь?

1. 🍴 Форкните репозиторий
2. 🌿 Создайте ветку (`git checkout -b feature/amazing-feature`)
3. 💾 Закоммитьте изменения (`git commit -m '✨ Add amazing feature'`)
4. 📤 Запушьте ветку (`git push origin feature/amazing-feature`)
5. 🎉 Откройте Pull Request

---

## 📜 Лицензия

MIT © 2026 [Éclair & Délice](https://eclairdelice.fr)

---

## 👩‍🍳 Контакты

<div align="center">

| 📍 Адрес | 🕐 Часы работы | 📞 Телефон | ✉️ Email |
|:---|:---|:---|:---|
| 12 Rue de Paris | Пн-Сб: 08:00-20:00 | +33 1 23 45 67 89 | hello@eclairdelice.fr |
| 75001 Paris, France | Вс: 09:00-18:00 | | |

</div>

---

## 👩‍💻 Автор

<div align="center">

**Белла Манкиева**

[![GitHub](https://img.shields.io/badge/-GitHub-181717?logo=github)](https://github.com/bellatrisa1)
[![Telegram](https://img.shields.io/badge/-Telegram-26A5E4?logo=telegram)](https://t.me/bellatrix_bb)

</div>

---

<div align="center">
  <sub>Сделано с ❤️ для портфолио</sub>
</div>

