import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ekslibrisCover from '../assets/ekslibris-cover.png';
import { WorkCard, type WorkCardProps } from './WorkCard';

const description = `
Картка однієї роботи: обкладинка, мітка з номером і типом, назва й короткий опис. Веде на сторінку роботи.

### Параметри

Усі з описами наведені в таблиці під прикладом. \`title\`, \`summary\` і \`href\` обов'язкові.

### Варіанти і стани

Варіант один. Уся картка є одним посиланням, його назва для скрінрідера дорівнює \`title\`.

- **Звичайна**: фон \`surface\`, рамка \`line\`.
- **Наведення**: наведіть мишу, уся картка плавно трохи збільшується, а назва стає \`accent\`. Рамка \`line\` не змінюється. Якщо в системі увімкнено зменшення руху, картка не рухається.
- **Фокус**: натисніть Tab. Контур \`accent\` навколо всієї картки.
- **Без обкладинки**: замість картинки порожнє місце кольору \`line\`.
- **Без мітки**: якщо немає ні \`number\`, ні \`type\`, рядок мітки не показується.

### Токени

- Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent\`.
- Текст: \`text-label\` (мітка, звичайним регістром: як написано в \`number\` і \`type\`),\`text-title\` (назва), \`text-caption\` (опис, колір \`ink\`).
- Кути: \`rounded-card\`.
- Пропорція обкладинки: \`aspect-cover\`; картинка з іншими пропорціями обрізається по центру.
- Відступи: кроки 2, 3, 6. Від обкладинки до тексту крок 2, з боків і знизу крок 6.

### Коли використовувати

- Для списку робіт на головній і на сторінці Work.
- Не кладіть усередину інші посилання чи кнопки: картка вже є посиланням.
- Не використовуйте для тексту, який нікуди не веде.
- Назва має рівень \`h3\`, тому над списком потрібен заголовок \`h2\`.

### Як брати в код

\`\`\`tsx
import cover from "@/assets/ekslibris-cover.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  number="№ 01"
  type="Mobile app"
  title="Ekslibris"
  summary="A book club app for Ukrainian-speaking readers."
  href="/work/ekslibris"
  cover={cover}
/>
\`\`\`
`;

const meta = {
  title: 'Components/WorkCard',
  component: WorkCard,
  tags: ['autodocs'],
  parameters: {
    // Only the card's own props: nothing from Link or <img> shows up.
    controls: {
      include: ['title', 'summary', 'href', 'cover', 'number', 'type'],
    },
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: 'text' },
    summary: { control: 'text' },
    href: { control: 'text' },
    cover: {
      control: 'select',
      options: ['Ekslibris', 'без обкладинки'],
      mapping: { Ekslibris: ekslibrisCover, 'без обкладинки': undefined },
    },
    number: { control: 'text' },
    type: { control: 'text' },
  },
  args: {
    title: 'Ekslibris',
    summary:
      'A book club app for Ukrainian-speaking readers, from interviews to a design system and accessibility audit.',
    href: '/work/ekslibris',
    cover: 'Ekslibris' as unknown as WorkCardProps['cover'],
    number: '№ 01',
    type: 'Mobile app',
  },
  // About the width of one column on the home page.
  decorators: [
    (Story) => (
      <div className="grid max-w-text grid-cols-1 p-8 md:grid-cols-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<WorkCardProps>;

export default meta;
type Story = StoryObj<WorkCardProps>;

export const Playground: Story = {};
