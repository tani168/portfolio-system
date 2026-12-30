@AGENTS.md

# Портфоліо: дизайн-система

## Проєкт і стек

- Сайт-портфоліо UX/UI-дизайнерки (Tetiana Tukash): головна `/` і `/work`.
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Storybook 11.
- Токени: блок `@theme` у `src/app/globals.css`. Шрифти: `src/app/fonts.ts`.
- Дані: `src/lib/site.ts` (ім'я, меню, CV, профілі), `src/lib/cases.ts` (роботи).
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run storybook`.

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Стандартну палітру Tailwind скинуто. Тема одна, світла. Класи: `bg-*`, `text-*`, `border-*`, `outline-*`.

| Токен | Значення | Для чого | Приклад |
|---|---|---|---|
| `--color-canvas` | `#F6F2EA` | фон сторінки; текст на темному | `bg-canvas` |
| `--color-surface` | `#FBF8F2` | фон карток і полів; наведення на другорядну кнопку | `bg-surface` |
| `--color-line` | `#D9D1C3` | декоративні розділювачі й рамки карток; вимкнений фон | `border-line` |
| `--color-accent` | `#9E3B26` | посилання, наведення, фокус, надзаголовки, номери | `bg-accent` |
| `--color-accent-inverse` | `#E59A84` | акцент і фокус на темному фоні | `outline-accent-inverse` |
| `--color-ink` | `#1D1C1A` | основний текст; основна кнопка; темний блок | `text-ink` |
| `--color-ink-muted` | `#625D55` | приглушений текст; межі полів і другорядної кнопки | `text-ink-muted` |
| `--color-danger` | `#A8105C` | помилка: текст і межа поля | `border-danger` |

- Темний блок: фон `ink`, текст `canvas`, посилання й фокус `accent-inverse`, розділювач `ink-muted`.
- `ink-muted` на `ink` не для тексту (контраст 2,61:1).
- `line` не годиться для меж полів форми: там `ink-muted`.

## Типографіка

- `font-serif` (Literata): заголовки, назви, логотип. `h1`–`h3` отримують його автоматично.
- `font-sans` (Inter): решта тексту.
- Клас `text-*` задає розмір, висоту рядка, трекінг і жирність. Мобільні значення діють нижче 768px.

| Клас | px, десктоп / мобільний | Жирність | Для чого |
|---|---|---|---|
| `text-display` | 68 / 38 | 400 | головний заголовок, заголовок Contact |
| `text-heading` | 48 / 30 | 400 | заголовки секцій і кейсу |
| `text-title` | 28 / 22 | 500 | назви робіт, карток і кроків, цифри фактів, логотип |
| `text-lead` | 20 / 17 | 400 | лід під головним заголовком |
| `text-body` | 16 / 15 | 400 | основний текст, меню, описи |
| `text-caption` | 13 / 12 | 400 | підписи, доступність, футер |
| `text-button` | 16 | 500 | текст кнопок |
| `text-label` | 12 | 500 | надзаголовки, номери й типи робіт, дати |

## Відступи, радіуси й пропорції

- Відступи в компонентах: 8, 12, 16, 24, 32 px, тобто `p-2`, `p-3`, `gap-4`, `px-6`, `py-8`.
- Радіуси: `rounded-control` (999px, кнопки), `rounded-card` (10px, картки, картинки, поля).
- Пропорції: `aspect-cover` (3/2), `aspect-cover-lg` (4/3), `aspect-sketch` (3/4, скетч в About).
- Ширина абзацу: `max-w-text` (640px).
- Тіней немає: `--shadow-*` скинуто. Переходи: 150ms (`transition-colors`).

Токени розкладки, лише для сторінок (`src/app`):

| Клас | Десктоп / мобільний | Призначення |
|---|---|---|
| `max-w-page` | 1280px | ширина контенту; з `px-gutter` додавай `box-content` |
| `px-gutter` | 80 / 24px | бокові поля |
| `py-section` | 96 / 56px | вертикальні поля секцій |
| `gap-block`, `pt-block` | 64 / 32px | проміжки між блоками |

## Компоненти

Лежать у `src/components`, історії поруч (`*.stories.tsx`), сторінка токенів: `src/foundations/Tokens.mdx`.

| Компонент | Варіанти й параметри | Стани |
|---|---|---|
| `Button` | `variant`: `primary`, `secondary`; `size`: `md`, `lg`; `onDark`; `disabledHint`; з `href` це посилання | default, hover, focus, disabled |
| `FormField` | `label`, `defaultValue`, `error`, `errorText`, `disabled`, атрибути `<input>` | default, hover, focus, disabled, помилка |
| `WorkCard` | `title`, `summary`, `href`, `cover`, `number`, `type` | default, hover, focus |
| `Navigation` | `activeHref` | default, hover, focus, активний, мобільне меню |
| `TextLink` | атрибути `Link`; посилання в тексті; історії немає | default, hover, focus |
| `Footer` | без параметрів; історії немає | стани посилань `TextLink` |

- `Button`: `primary` має фон `ink`, при наведенні `accent`; `secondary` має межу `ink-muted`, при наведенні `ink` і фон `surface`.
- `FormField`: при наведенні межа `ink`; з помилкою межа лишається `danger`, під полем текст з іконкою. Вимкнене поле має атрибут `disabled`, фон `line`, помилку не показує.
- `WorkCard`: клікабельна вся; при наведенні назва `accent`, картка трохи більшає (`motion-safe:`).
- `Navigation`: ім'я й пункти при наведенні `accent`, CV `ink`; активний пункт підкреслений, `aria-current`. Нижче `md` меню під кнопкою «Menu», Escape закриває.
- Фокус за замовчуванням: контур `accent` (`:focus-visible` у `globals.css`).

## Правила

- Кольори, розміри тексту, радіуси й пропорції тільки з токенів.
- Не використовуй класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg`, `shadow-md`).
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах).
- `max-w-page`, `px-gutter`, `py-section`, `gap-block` тільки на сторінках, не в компонентах.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Нових кольорів не додавай.
- Використовуй готові компоненти замість нових.
- Якщо елемент повторюється (два й більше однакових блоки зі своєю структурою), це компонент, навіть якщо його код лежить на сторінці. Якщо такого компонента в системі немає, спершу запитай мене; новий компонент одразу отримує історію й docs у Storybook і запис у розділі «Компоненти».
- Кнопка (`Button`, також з `href`) має стани default, hover, focus, disabled; поле форми ще й помилку.
- Посилання, картки й навігація мають лише default, hover і focus: стану disabled у них немає.
- Вимкнена кнопка: `aria-disabled` і пояснення (`disabled` + `disabledHint` у `Button`).
- Картинки лежать у `src/assets` і імпортуються.
- Після змін у компоненті онови його історію й документацію в Storybook.

## Посилання

- План сайту: [portfolio-plan.html](portfolio-plan.html)
- Макет: [Figma, перший екран](https://www.figma.com/design/mRPGZYiQnZOercm87leXnR/Portfolio-%E2%80%94-first-screen-concept--Tukash-?node-id=32-54). Де макет і токени різняться, діють токени.
- Storybook, опублікований: [portfolio-system-ashy.vercel.app/storybook/](https://portfolio-system-ashy.vercel.app/storybook/) (з'явиться після кроку публікації).
- Storybook, локально: [http://localhost:6006](http://localhost:6006) (`npm run storybook`), розділи `Components/…` і `Foundations/Tokens`.
