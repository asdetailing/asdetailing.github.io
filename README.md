# AS Detailing — одностраничный сайт детейлинг-центра

Флагманский лендинг для детейлинг-центра **AS Detailing** (Москва, ул. Киевская, 14 стр. 7,
тел. +7 985 368-85-32). Стиль **Stealth Luxury**: угольно-графитовый фон `#0A0B0D`,
стеклянные карточки с бордером `white/10`, янтарный акцент `#F59E0B`, крупная
типографика `tracking-tight` и моноширинные цифры `tabular-nums`.

## Стек

- React 19 + TypeScript (strict)
- Vite 8
- Tailwind CSS 3 (конфиг в `tailwind.config.js`)
- Framer Motion
- Lucide Icons
- three.js + `@react-three/fiber` + `@react-three/drei`

## Быстрый старт

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # сборка в dist/
npm run preview  # локальный просмотр сборки
```

## Структура проекта

```
.
├─ .github/workflows/deploy.yml   # сборка + деплой на GitHub Pages
├─ public/
│  ├─ favicon.svg
│  └─ models/                     # место под car.glb (файл добавите позже)
├─ src/
│  ├─ main.tsx                    # точка входа
│  ├─ App.tsx                     # композиция секций, ленивая загрузка 3D-блока
│  ├─ index.css                   # Tailwind + стелс-стили (.glass, .num, .eyebrow)
│  ├─ data/
│  │  └─ services.ts              # услуги, классы авто, контакты, блок доверия
│  ├─ lib/
│  │  └─ format.ts                # форматирование цен и телефона
│  ├─ hooks/
│  │  ├─ useCalculator.ts         # логика расчёта + текст заявки в WhatsApp
│  │  └─ useMediaQuery.ts
│  └─ components/
│     ├─ 3d/
│     │  ├─ CarStage.tsx          # свет, отражения на полу, OrbitControls
│     │  ├─ CarPlaceholder.tsx    # каркасный силуэт на подиуме (пока нет .glb)
│     │  └─ CarModel.tsx          # загрузка /models/car.glb + ErrorBoundary
│     ├─ ui/                      # слоты под компоненты с 21st.dev
│     │  ├─ Spotlight.tsx         # прожектор за курсором
│     │  ├─ ShimmerButton.tsx     # кнопка со световым бликом
│     │  ├─ BorderBeam.tsx        # бегущий луч по рамке карточки
│     │  ├─ NumberTicker.tsx      # анимированный счётчик цены
│     │  ├─ CoverflowCarousel.tsx # карусель услуг с эффектом coverflow
│     │  ├─ GlassCard.tsx
│     │  ├─ Reveal.tsx
│     │  └─ SectionHeading.tsx
│     └─ sections/
│        ├─ Navbar.tsx
│        ├─ Hero.tsx
│        ├─ Garage.tsx            # отдельный блок 3D-студии
│        ├─ Services.tsx          # карусель + сетка услуг
│        ├─ Calculator.tsx        # интерактивный расчёт
│        ├─ Trust.tsx             # гарантии, материалы, рейтинг, процесс
│        ├─ Contacts.tsx          # адрес, телефон, схема, карты
│        └─ Footer.tsx (+ MobileCallBar)
├─ vite.config.ts                 # base: '/as-detailing/'
├─ tailwind.config.js
├─ postcss.config.js
└─ tsconfig*.json
```

## Деплой на GitHub Pages

`base` в `vite.config.ts` равен `/` — репозиторий называется `asdetailing.github.io`,
поэтому сайт публикуется в корень домена, а ассеты резолвятся как
`https://asdetailing.github.io/assets/...` и ничего не ломается.

Два способа:

1. **GitHub Actions (рекомендуется).** Workflow `.github/workflows/deploy.yml` уже лежит
   в проекте: сборка → артефакт → деплой. В репозитории останется включить
   **Settings → Pages → Source: GitHub Actions**, затем сделать push в `main`.
2. **Ветка gh-pages.**

   ```bash
   npm run deploy      # npm run build + gh-pages -d dist
   ```

   И выставить **Settings → Pages → Source: Deploy from a branch → gh-pages / (root)**.

Workflow дополнительно создаёт `dist/404.html` (SPA-fallback) и `.nojekyll`.

## Как добавить свою 3D-модель

1. Положите файл `car.glb` в `public/models/car.glb`.
2. Соберите проект заново — `CarStage` сам обнаружит файл (HEAD-запрос к
   `models/car.glb` относительно `base`) и вместо каркасного макета покажет модель.
3. Модель автоматически центрируется и масштабируется под сцену (≈3,9 юнита в длину).
   Если файл битый или не загрузился — сработает `ModelErrorBoundary` и вернётся
   плейсхолдер: сцена не падает.

Путь к модели: `src/components/3d/CarModel.tsx` → `CAR_MODEL_URL`.

## Слоты под компоненты с 21st.dev

Все обёртки лежат в `src/components/ui/` с сохранённым API — можно заменить
внутреннюю реализацию, не трогая секции:

| Файл | Что подменить | Пропсы, которые нужно сохранить |
| --- | --- | --- |
| `Spotlight.tsx` | луч за курсором | `children`, `className`, `size`, `color` |
| `ShimmerButton.tsx` | блик по кнопке | `children`, `href`, `variant`, `shimmer` |
| `BorderBeam.tsx` | луч по рамке | `children`, `className`, `duration`, `alwaysOn` |
| `NumberTicker.tsx` | анимация цифр | `value`, `prefix`, `suffix`, `className` |
| `CoverflowCarousel.tsx` | карусель | `items`, `renderItem`, `ariaLabel` |

## Калькулятор и WhatsApp

- 5 услуг с ценами «от … ₽»: оклейка зон риска полиуретаном, полная оклейка кузова,
  полировка + 2 слоя керамики, детейлинг-химчистка салона, антихром.
- Классы авто: Седан ×1.00, Кроссовер ×1.12, Внедорожник ×1.28, Премиум-купе ×1.45.
- Скидка 10% включается тумблером «Онлайн-запись».
- Кнопка **«Зафиксировать цену в WhatsApp»** формирует сообщение с составом работ
  и суммой и открывает чат на номере `+7 985 368-85-32` (`https://wa.me/79853688532`).

## Контент

Все тексты, цены и контакты собраны в одном файле — `src/data/services.ts`.
Фотографий на сайте нет намеренно: вместо стоковых «до/после» используются
3D-сцена и честные условия работы. Когда появятся реальные фото работ,
их стоит класть в `public/` и добавлять отдельной секцией.

---

Цены на сайте не являются публичной офертой: итоговая стоимость подтверждается
мастером после осмотра автомобиля.
