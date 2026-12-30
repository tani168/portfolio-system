import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button, type ButtonProps } from './Button';

const description = `
Кнопка для головних дій на сайті. З \`href\` це посилання, що виглядає як кнопка; без нього звичайна кнопка дії.

### Параметри

Усі з типовими значеннями наведені в таблиці під прикладом. Крім них приймає \`href\` (тоді це посилання) та звичайні атрибути \`<button>\` або \`Link\`.

### Варіанти і стани

- **Основна** (\`primary\`): фон \`ink\`, текст \`canvas\`; при наведенні фон \`accent\`.
- **Другорядна** (\`secondary\`): без заливки, межа \`ink-muted\`; при наведенні фон \`surface\`, межа \`ink\`.
- **Розміри**: \`md\` (звичайний) і \`lg\` (великий).
- **Наведення**: наведіть мишу на кнопку.
- **Фокус**: натисніть Tab. Контур \`accent\`, на темному фоні \`accent-inverse\`.
- **Вимкнена** (\`disabled\`): не реагує на натискання, але лишається у фокусі (\`aria-disabled\`). \`disabledHint\` показує під нею пояснення, зв'язане через \`aria-describedby\`.
- **На темному фоні** (\`onDark\`): основна має фон \`canvas\`, текст \`ink\`, при наведенні \`accent-inverse\`; другорядна має межу й текст \`canvas\`.

### Токени

- Кольори: \`ink\`, \`canvas\`, \`accent\`, \`accent-inverse\`, \`surface\`, \`line\`, \`ink-muted\`.
- Текст: \`text-button\`, \`text-caption\` (пояснення).
- Кути: \`rounded-control\`.
- Відступи: кроки 2, 3, 4, 6, 8.

### Коли використовувати

- Основна: одна головна дія на екрані чи в блоці.
- Другорядна: дія поруч з основною, менш важлива.
- Не використовуйте для посилань у тексті: для них є \`TextLink\`.
- Вимкнену кнопку беріть лише разом з поясненням, чому дія недоступна.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="/work">See my work</Button>
<Button variant="secondary" size="lg" onClick={save}>Save</Button>
<Button disabled disabledHint="Fill in your email first.">Send</Button>
\`\`\`
`;

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    // Without this the table also lists every prop inherited from Link.
    controls: {
      include: ['variant', 'size', 'onDark', 'disabled', 'disabledHint', 'children', 'href'],
    },
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'select',
      options: ['md', 'lg'],
      table: { defaultValue: { summary: 'md' } },
    },
    disabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    onDark: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    disabledHint: { control: 'text' },
    children: { control: 'text' },
    href: {
      control: 'text',
      description: 'Адреса переходу. З нею кнопка стає посиланням.',
    },
  },
  args: {
    children: 'See my work',
    variant: 'primary',
    size: 'md',
    disabled: false,
    onDark: false,
    disabledHint: 'Пояснення: чому дія зараз недоступна.',
  },
  // A dark backdrop for onDark, as on the Contact block.
  decorators: [
    (Story, { args }) => (
      <div className={args.onDark ? 'rounded-card bg-ink p-8' : 'p-8'}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<ButtonProps>;

export const Playground: Story = {};
