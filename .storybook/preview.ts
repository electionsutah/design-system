import type { Preview } from '@storybook/svelte-vite';
import '../src/tokens.css';
import '../src/fonts.css';
import '../src/components.css';
import '../docs/docs.css';
const preview: Preview = {
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    options: { storySort: { order: ['Getting started', 'Foundations', 'Components', 'Patterns', 'Accessibility', 'Contributing'] } },
    controls: { expanded: true },
  },
};
export default preview;
