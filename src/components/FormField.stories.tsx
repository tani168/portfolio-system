import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField, type FormFieldProps } from './FormField';

const description = `
Однорядкове текстове поле з підписом. Для форм: ім'я, пошта, тема листа.

### Параметри

Свої параметри з типовими значеннями наведені в таблиці під прикладом. Крім них приймає звичайні атрибути \`<input>\`: \`name\`, \`type\`, \`required\`, \`placeholder\`, \`onChange\` тощо.

### Варіанти і стани

Варіант один. Підпис завжди над полем.

- **Звичайне**: фон \`surface\`, межа \`ink-muted\`.
- **Наведення**: наведіть мишу на поле, межа стає \`ink\`.
- **Фокус**: натисніть Tab. Контур \`accent\`.
- **Заповнене**: впишіть текст у \`defaultValue\`.
- **Помилка** (\`error\`): межа \`danger\`, під полем іконка й \`errorText\`, зв'язаний з полем через \`aria-describedby\`; поле має \`aria-invalid\`.
- **Вимкнене** (\`disabled\`): фон \`line\`, текст \`ink-muted\`; не редагується й не отримує фокус. Помилка не показується.

### Токени

- Кольори: \`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, \`danger\`, \`line\`.
- Текст: \`text-body\` (підпис і значення), \`text-caption\` (помилка).
- Кути: \`rounded-card\`.
- Відступи: кроки 2, 3, 6.

### Коли використовувати

- Коли потрібна коротка відповідь в один рядок.
- Завжди з підписом: \`placeholder\` його не замінює.
- Не використовуйте для довгого тексту, наприклад повідомлення: для цього потрібне окреме багаторядкове поле, його в системі ще немає.
- У тексті помилки пишіть, як її виправити.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Name" name="name" />
<FormField label="Email" name="email" type="email" error errorText="Enter an email like name@example.com." />
<FormField label="Company" name="company" disabled />
\`\`\`
`;

const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    // Without this the table also lists every attribute inherited from <input>.
    controls: {
      include: ['label', 'defaultValue', 'error', 'errorText', 'disabled'],
    },
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: 'text' },
    defaultValue: { control: 'text' },
    error: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    errorText: { control: 'text' },
    disabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    label: 'Email',
    defaultValue: '',
    error: false,
    errorText: 'Enter an email like name@example.com.',
    disabled: false,
  },
  // The key remounts the field: a new defaultValue alone would not change its text.
  render: (args) => <FormField {...args} key={args.defaultValue} />,
  decorators: [
    (Story) => (
      <div className="max-w-text p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<FormFieldProps>;

export default meta;
type Story = StoryObj<FormFieldProps>;

export const Playground: Story = {};
