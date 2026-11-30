# FORMA — Вариант 02 / 30 (Lab 5)

Реализация и доработка макета **FORMA** на стеке **React + TypeScript + Vite + CSS Modules** с переключением между разделами навигационной панели, оптимизированным 3D-ассетом, интерактивным выбором цветового акцента и замеренными метриками производительности.

## Стек технологий

- **React 19** — компонентный UI
- **TypeScript 5.8** — строгая типизация данных и пропсов
- **Vite 8** — быстрая сборка, code splitting и preview-сервер
- **React Router DOM 7** — клиентская маршрутизация между разделами (`Старт`, `Каталог`, `Решения`, `Кейсы`, `Команда`, `Связаться`)
- **CSS Modules + CSS Variables** — изоляция стилей и единые дизайн-токены без лишнего рантайма

## Архитектура проекта

```text
lab5/
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── favicon.svg             # Векторная иконка приложения
│   └── robots.txt              # Разрешение индексации для поисковых роботов
├── screenshots/                # Скриншоты интерфейса и отчётов Lighthouse
│   ├── start-desktop.png
│   ├── start-mobile.png
│   ├── lighthouse-desktop.png
│   └── lighthouse-mobile.png
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── vite-env.d.ts
    ├── assets/
    │   └── forma-polyhedron.webp # Оптимизированный анимированный 3D-икосаэдр
    ├── styles/
    │   ├── tokens.css          # Цвета, радиусы, тени, шрифты
    │   └── global.css          # Сброс стилей и базовые правила
    ├── data/
    │   └── navigation.ts       # Конфигурация разделов, текстов, акцентов и карточек
    ├── hooks/
    │   └── useDocumentTitle.ts # Динамический заголовок вкладки при навигации
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx      # Переиспользуемая кнопка (teal / amber)
    │   │   └── SurfaceCard.tsx # Базовая тёмная карточка с тенью
    │   └── layout/
    │       ├── Header.tsx      # Верхняя панель навигации FORMA
    │       ├── Footer.tsx      # Нижняя подпись варианта
    │       └── MainLayout.tsx  # Общий каркас страниц
    ├── pages/
    │   ├── StartPage.tsx       # Главный экран по макету + 3D-графика и SVG-иконки
    │   └── PlaceholderPage.tsx # Заглушка вторичных разделов (подгружается через React.lazy)
    └── routes/
        └── AppRoutes.tsx       # Таблица маршрутов с Suspense и code splitting
```

## Инструкция по запуску

### Требования
- **Node.js** `>= 20`
- **npm** `>= 10`

### Установка зависимостей

```bash
npm install
```

> Примечание: в средах без поддержки симлинков в файловой системе используйте `npm install --no-bin-links`.

### Запуск в режиме разработки

```bash
npm run dev
```

После запуска приложение доступно в браузере по адресу, который выведет Vite в консоль (по умолчанию `http://localhost:5173`, при необходимости можно указать порт: `npm run dev -- --port 4175`).

### Production-сборка и предпросмотр

```bash
npm run build
npm run preview -- --port 4175
```

### Проверка типов и линтер

```bash
npm run typecheck
npm run lint
```

## Измеренные метрики

Все замеры выполнены на production-сборке (`vite build` + `vite preview` на `http://127.0.0.1:4175/`) с помощью **Google Chrome** и **Lighthouse**.

### Размеры production-бандла (`dist/`)

| Ресурс | Исходный размер | Gzip | Назначение |
| --- | --- | --- | --- |
| `index.html` | `0.65 kB` | `0.42 kB` | Точка входа и метаданные |
| `assets/index-*.css` | `6.63 kB` | `2.02 kB` | Стили макета и токены |
| `assets/index-*.js` | `268.28 kB` | `85.75 kB` | Основной чанк (`React`, `Router`, `StartPage`) |
| `assets/PlaceholderPage-*.js` | `0.97 kB` | `0.52 kB` | Ленивый чанк вторичных разделов |
| `assets/PlaceholderPage-*.css` | `0.85 kB` | `0.42 kB` | Стили вторичных разделов |
| `assets/forma-polyhedron-*.webp` | `145.85 kB` | — | Анимированный 3D-икосаэдр (сжат с `822 kB` GIF) |

### Lighthouse и Core Web Vitals

| Метрика | Desktop (`--preset=desktop`) | Mobile (эмуляция 4G / CPU 4x) |
| --- | --- | --- |
| **Performance** | **100 / 100** | **98 / 100** |
| **Accessibility** | **100 / 100** | **100 / 100** |
| **Best Practices** | **100 / 100** | **100 / 100** |
| **SEO** | **100 / 100** | **100 / 100** |
| First Contentful Paint (`FCP`) | `0.2 s` | `0.8 s` |
| Largest Contentful Paint (`LCP`) | `0.5 s` | `2.3 s` |
| Total Blocking Time (`TBT`) | `0 ms` | `0 ms` |
| Cumulative Layout Shift (`CLS`) | `0` | `0` |
| Speed Index | `0.2 s` | `0.8 s` |

### Скриншоты интерфейса и замеров

#### Главная страница (Desktop и Mobile)

![Главная страница FORMA (Desktop)](./screenshots/start-desktop.png)

![Главная страница FORMA (Mobile)](./screenshots/start-mobile.png)

#### Отчёты Lighthouse (Desktop и Mobile)

![Отчёт Lighthouse Desktop](./screenshots/lighthouse-desktop.png)

![Отчёт Lighthouse Mobile](./screenshots/lighthouse-mobile.png)

## Статус выполнения

- **Итерация 1 (выполнена):** каркас приложения, дизайн-токены, шапка `FORMA`, главная страница `Старт` по макету, маршрутизация по всем 6 разделам с заглушками, базовая инструкция по запуску.
- **Итерация 2 (выполнена):** доработка макета (анимированный 3D-полиэдр в формате WebP, векторные SVG-иконки, переключение акцентов карточки, `React.lazy`, динамический `document.title`, `favicon.svg`, `robots.txt`), аудит Lighthouse (100/100/100/100 на desktop), сохранение скриншотов и фиксация измеренных метрик в документации.
