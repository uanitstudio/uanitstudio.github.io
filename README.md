# Vibe Coding Guide - Сайт

Полноценный веб-сайт с информацией о AI-инструментах для разработки (vibe coding) 2025-2026 годов.

## Структура проекта

```
vibe-coding-site/
├── index.html           # Главная страница
├── tools.html           # Каталог инструментов (150+)
├── comparison.html      # Сравнение инструментов
├── recommendations.html # Рекомендации по выбору
├── css/
│   └── styles.css       # Главные стили
├── js/
│   └── main.js          # Интерактивность
├── images/              # Папка для изображений
└── README.md            # Этот файл
```

## Возможности сайта

### Главная страница (index.html)
- Hero секция с анимацией
- Статистика рынка vibe coding
- Обзор категорий инструментов
- Топ-4 инструментов
- Тренды 2025-2026
- Призыв к действию

### Каталог инструментов (tools.html)
- Поиск инструментов по названию
- Фильтрация по категориям
- 6 категорий инструментов:
  - AI IDE (Cursor, Windsurf, Claude Code, Zed, OpenCode, Codegen)
  - Browser платформы (Bolt.new, Replit, Lovable, v0, Emergent, Base44)
  - VS Code расширения (GitHub Copilot, Kilo Code, Roo Code, Tabnine, Continue, Sweep AI)
  - Y Combinator стартапы (Rebolt, OpenBuilder, Compyle, cubic, Vibe Kanban, Sweep)
  - Low-code/No-code (Glide, Softr, Airtable, Betty Blocks)
  - Enterprise решения (Tabnine Enterprise, Sourcegraph, Augment Code, JetBrains AI)

### Сравнение инструментов (comparison.html)
- 4 вкладки с детальными таблицами сравнения:
  - AI IDE (Cursor, Windsurf, Claude Code, Zed)
  - Browser платформы (Bolt.new, Replit, Lovable, v0)
  - VS Code расширения (GitHub Copilot, Kilo Code, Roo Code, Tabnine)
  - Enterprise решения (Tabnine Enterprise, Sourcegraph, Augment Code, JetBrains AI)
- Сравнение по ценам (Free / $0-20 / $20-100 / Enterprise)
- Итоги сравнения

### Рекомендации (recommendations.html)
- Селектор параметров (уровень, тип работы, бюджет)
- 4 секции рекомендаций:
  - Для начинающих
  - Для среднего уровня
  - Для продвинутых
  - Для Enterprise
- Рекомендации по сценариям использования
- Интерактивный чеклист для Enterprise

## Технические особенности

### CSS
- CSS Variables для темной темы
- Адаптивный дизайн (mobile-first)
- CSS Grid и Flexbox
- CSS Animations и Transitions
- Hover эффекты
- Glassmorphism элементы

### JavaScript
- Мобильное меню
- Фильтрация инструментов
- Табы для сравнения
- Поиск по инструментам
- Генератор рекомендаций
- Модальные окна
- Счетчики с анимацией
- Lazy loading
- Keyboard navigation
- Уведомления

### Производительность
- Минимальное использование внешних ресурсов
- CSS анимации вместо JavaScript где возможно
- Intersection Observer для lazy loading
- Оптимизированные шрифты

## Запуск сайта

### Локальный сервер

#### Python
```bash
cd /home/ubuntu/project/Vibecoding/tools/vibe-coding-site
python -m http.server 8000
```

#### Node.js (с npx)
```bash
npx serve /home/ubuntu/project/Vibecoding/tools/vibe-coding-site
```

#### PHP
```bash
cd /home/ubuntu/project/Vibecoding/tools/vibe-coding-site
php -S localhost:8000
```

После запуска откройте http://localhost:8000 в браузере.

### Статический хостинг

Сайт полностью статический и может быть размещён на:
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- Любой static hosting

## Кастомизация

### Цвета
Измените CSS Variables в начале файла `css/styles.css`:

```css
:root {
    --primary: #6366f1;
    --primary-light: #818cf8;
    --primary-dark: #4f46e5;
    --secondary: #10b981;
    --accent: #f59e0b;
    /* ... */
}
```

### Контент
Редактируйте соответствующие HTML файлы для изменения контента.

### Добавление инструментов
1. Откройте `tools.html`
2. Добавьте новый `.tool-card-large` в соответствующую секцию
3. Добавьте фильтр в `.filter-buttons` если нужно

## Поддержка браузеров

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Лицензия

MIT License - свободное использование и модификация.

## Автор

Создано на основе исследования рынка vibe coding инструментов 2025-2026 годов.

## Источники данных

- CB Insights Market Reports
- Y Combinator Company Directory
- Официальные сайты инструментов
- GitHub Statistics
- Product Hunt Trends
