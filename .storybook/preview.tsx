import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { inter, literata } from '../src/app/fonts';
import '../src/app/globals.css';

// Same classes as <html> in layout.tsx. They go on the root element, not on a
// story decorator, so that body styles and MDX pages get the fonts too.
document.documentElement.classList.add(
  inter.variable,
  literata.variable,
  'antialiased',
);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
