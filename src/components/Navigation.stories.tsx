import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Navigation } from './Navigation';

const description = `
Шапка сайту: ім'я зліва (веде на головну), праворуч пункти Work, About, Contact і завантаження CV.

### Параметри

Один, \`activeHref\`: наведений у таблиці під прикладом. На сайті його не передають, активний пункт визначається за адресою сторінки.

### Варіанти і стани

- **Звичайний**: текст \`ink\`; CV кольором \`accent\`.
- **Наведення**: ім'я й пункти стають \`accent\`, CV стає \`ink\`.
- **Фокус**: натисніть Tab. Контур \`accent\` навколо пункту.
- **Активний**: підкреслення (не лише колір) і \`aria-current\`. Лишається активним і на внутрішніх сторінках розділу.
- **Вузький екран** (менше \`md\`): пункти ховаються під кнопку Menu з іконкою. Відкрите меню лежить поверх контенту. Закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням, вибором пункту або коли фокус виходить із шапки. Перевірити: Viewport у тулбарі.

### Токени

- Кольори: \`canvas\`, \`ink\`, \`accent\`, \`line\`.
- Текст: \`text-title\` з \`font-serif\` (ім'я), \`text-body\` (пункти).
- Відступи: кроки 2, 4, 6, 8.

### Бокові поля

Компонент їх не має: задає сторінка (на сайті це \`layout.tsx\`), там само нижня лінія. Нижче \`md\` поля мають дорівнювати кроку 6, щоб відкрите меню стало на всю ширину.

### Коли використовувати

- Один раз на сторінці, зверху, перед \`main\`.
- Не використовуйте для посилань усередині контенту: для них є \`TextLink\`.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation />
\`\`\`

Пункти й адреса CV лежать у \`src/lib/site.ts\`.
`;

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    controls: { include: ['activeHref'] },
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      name: 'activeHref',
      control: {
        type: 'select',
        labels: { '/': 'немає', '/work': 'Work', '/#about': 'About', '/#contact': 'Contact' },
      },
      options: ['/', '/work', '/#about', '/#contact'],
    },
  },
  args: { activeHref: '/work' },
  // Content under the header shows that the open menu lies over it.
  decorators: [
    (Story) => (
      <div>
        {/* The same wrapper as in layout.tsx. */}
        <div className="border-b border-line">
          <div className="mx-auto box-content max-w-page px-gutter">
            <Story />
          </div>
        </div>
        <p className="px-gutter py-8 text-lead">
          Контент сторінки під навігацією. Відкрите меню перекриває його й не зсуває вниз.
        </p>
        <div className="h-64" />
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
