@AGENTS.md

# Портфоліо: опорні правила для Claude

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Затверджений набір (29.12.2026). Джерело макета: [Figma, перший екран](https://www.figma.com/design/mRPGZYiQnZOercm87leXnR/Portfolio-%E2%80%94-first-screen-concept--Tukash-?node-id=32-54). Де макет і ця таблиця різняться, діє таблиця.

Значення в коді: блок `@theme` у `src/app/globals.css`, шрифти в `src/app/fonts.ts`.

Назви токенів і класи:

- Кольори: `--color-canvas`, `--color-surface`, `--color-line`, `--color-accent`, `--color-accent-inverse`, `--color-ink`, `--color-ink-muted`, `--color-danger` (`bg-*`, `text-*`, `border-*`).
- Текст: `text-display`, `text-heading`, `text-title`, `text-lead`, `text-body`, `text-caption`, `text-button`, `text-label`.
- Шрифти: `font-serif`, `font-sans`.
- Радіуси: `rounded-control`, `rounded-card`.
- Пропорції: `aspect-cover`, `aspect-cover-lg`, `aspect-sketch`.
- Лише для сторінок, не для компонентів: `--container-page`, `--spacing-gutter`, `--spacing-section`, `--spacing-block` (`max-w-page`, `px-gutter`, `py-section`, `gap-block`). `max-w-page` на блоці з `px-gutter` потребує `box-content`.
- `--container-text` (`max-w-text`, 640px): ширина абзацу.
- Відступи окремих токенів не мають: кроки 8, 12, 16, 24, 32 px це числа 2, 3, 4, 6, 8 (`p-4`).

### Кольори (8)

| Роль | Значення |
|---|---|
| `canvas` | `#F6F2EA` |
| `surface` | `#FBF8F2` |
| `line` | `#D9D1C3` |
| `accent` | `#9E3B26` |
| `accent-inverse` | `#E59A84` |
| `ink` | `#1D1C1A` |
| `ink-muted` | `#625D55` |
| `danger` | `#A8105C` |

- Темний блок Contact: фон `ink`, текст (і футер) `canvas`, посилання `accent-inverse`, розділювач `ink-muted`, фокус `accent-inverse`.
- `ink-muted` на `ink` не для тексту (2,61:1).
- Риска над кроками: `ink`.
- Межі полів форми: `ink-muted`, у стані помилки `danger`. `line` лише для декоративних розділювачів і рамок карток.

### Шрифти

- `--font-serif`: Literata (заголовки, назви, логотип), підмножини `latin`, `latin-ext`, `cyrillic`.
- `--font-sans`: Inter (решта тексту).

### Текст (8)

Мобільні значення діють нижче 768px і перевизначають ті самі змінні.

| Токен | Шрифт | Розмір, десктоп / мобільний | `--line-height` | `--letter-spacing` | `--font-weight` |
|---|---|---|---|---|---|
| `--text-display` | serif | 68 / 38 | 1.05 / 1.08 | −0.015em / −0.01em | 400 |
| `--text-heading` | serif | 48 / 30 | 1.1 / 1.12 | −0.01em / 0 | 400 |
| `--text-title` | serif | 28 / 22 | 1.2 | 0 | 500 |
| `--text-lead` | sans | 20 / 17 | 1.45 / 1.5 | 0 | 400 |
| `--text-body` | sans | 16 / 15 | 1.5 | 0 | 400 |
| `--text-caption` | sans | 13 / 12 | 1.4 | 0 | 400 |
| `--text-button` | sans | 16 | 1.2 | 0 | 500 |
| `--text-label` | sans | 12 | 1.25 | 0 | 500 |

Відповідність макету:

- `display`: також заголовок Contact.
- `heading`: усі заголовки секцій і великий заголовок кейсу.
- `title`: назви робіт, карток і кроків, цифри фактів, логотип (500, без винятків).
- `body`: меню, описи, текст кейсу.
- `caption`: підписи фактів і картинок, рядок про доступність, футер.
- `label`: надзаголовки, номери й типи робіт, дати.

### Радіуси й пропорції

| Токен | Значення |
|---|---|
| `--radius-control` | 999px (кнопки) |
| `--radius-card` | 10px (картки, картинки й поля форми) |
| `--aspect-cover` | 3 / 2 |
| `--aspect-cover-lg` | 4 / 3 |
| `--aspect-sketch` | 3 / 4 |

### Відступи

У компонентах тільки 8, 12, 16, 24, 32.

### Розкладка сторінки

| Токен | Десктоп / мобільний | Призначення |
|---|---|---|
| `--container-page` | 1280px | ширина контенту |
| `--spacing-gutter` | 80 / 24 | бокові поля |
| `--spacing-section` | 96 / 56 | вертикальні поля секцій, зокрема Contact |
| `--spacing-block` | 64 / 32 | проміжки між блоками сторінки |

## Компоненти

Історії й документація: Storybook, `Components/…`.

### Button (`src/components/Button.tsx`)

Кнопка для головних дій. З `href` це посилання, без нього кнопка дії. Для посилань у тексті є `TextLink`.

| Параметр | Значення (перше за замовчуванням) | Призначення |
|---|---|---|
| `variant` | `primary`, `secondary` | основна: фон `ink`, текст `canvas`, при наведенні `accent`; другорядна: без заливки, межа `ink-muted`, при наведенні `ink` |
| `size` | `md`, `lg` | звичайний, великий |
| `onDark` | `false`, `true` | кнопка на темному фоні (`bg-ink`): світлі кольори, фокус `accent-inverse` |
| `disabled` | `false`, `true` | через `aria-disabled`: не діє, але лишається у фокусі |
| `disabledHint` | текст, необов'язковий | пояснення під вимкненою кнопкою, зв'язане через `aria-describedby` |
| `children` | вміст | напис на кнопці |
| `href` | адреса, необов'язкова | робить кнопку посиланням |

### FormField (`src/components/FormField.tsx`)

Однорядкове текстове поле з підписом над ним. Фон `surface`, межа `ink-muted` (при наведенні `ink`), кути `rounded-card`, фокус `accent`. Приймає також звичайні атрибути `<input>`.

| Параметр | Значення (перше за замовчуванням) | Призначення |
|---|---|---|
| `label` | текст, обов'язковий | підпис над полем |
| `defaultValue` | порожньо, текст | початкове значення (стан «заповнене») |
| `error` | `false`, `true` | стан помилки: межа `danger`, `aria-invalid` |
| `errorText` | текст, необов'язковий | повідомлення під полем: колір `danger`, з іконкою, лише коли `error` |
| `disabled` | `false`, `true` | не редагується й не у фокусі; фон `line`, помилка не показується |

### WorkCard (`src/components/WorkCard.tsx`)

Картка роботи, вся клікабельна. Фон `surface`, рамка `line` (при наведенні не змінюється; назва стає `accent`, уся картка плавно трохи збільшується, якщо не ввімкнено зменшення руху), кути `rounded-card`, фокус `accent` навколо картки. Обкладинка `aspect-cover`; картинки з `src/assets`.

| Параметр | Значення | Призначення |
|---|---|---|
| `title` | текст, обов'язковий | назва (`text-title`, `h3`), вона ж посилання |
| `summary` | текст, обов'язковий | опис (`text-caption`, `ink`) |
| `href` | адреса, обов'язкова | сторінка роботи |
| `cover` | імпортована картинка, необов'язкова | без неї порожнє місце кольору `line` |
| `number` | текст, необов'язковий | номер у мітці (`text-label`, `accent`) |
| `type` | текст, необов'язковий | тип роботи в мітці (`text-label`, `ink-muted`) |

### Navigation (`src/components/Navigation.tsx`)

Шапка сайту: ім'я зліва, праворуч Work, About, Contact і CV ↓ (`accent`). Пункти й адреса CV у `src/lib/site.ts`. Активний пункт підкреслений і має `aria-current`. Ім'я й пункти при наведенні `accent`, фокус `accent`. Нижче `md` пункти сховані під кнопкою «Menu» з іконкою; меню лежить поверх контенту, Escape закриває його й повертає фокус на кнопку. Бокові поля, ширину й нижню лінію задає `src/app/layout.tsx`.

| Параметр | Значення | Призначення |
|---|---|---|
| `activeHref` | адреса, необов'язкова | активний пункт; без неї за адресою сторінки |

## Правила

заповнимо далі

## Посилання

- План сайту: [portfolio-plan.html](portfolio-plan.html)
