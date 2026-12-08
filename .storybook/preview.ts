import type { Preview } from '@storybook/svelte-vite';
import '../src/tokens.css';
import '../src/fonts.css';
import '../src/components.css';
import '../docs/docs.css';
const preview: Preview = {
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    options: { storySort: { order: ['Getting started', ['Welcome', 'Shared UI', 'Design', 'Installation', 'Editorial'], 'Foundations', ['Guidance', 'Logo', 'Colors', 'Typography', 'Spacing', 'Layout', 'Token explorer'], 'Components', ['Usage guidance', 'SiteHeader', 'IndexHeader', 'IndexCard', 'Avatar', 'ResultCardFrame', 'ResultCandidate', 'IndexControls', 'SearchField', 'Combobox', 'SortHeader', 'Breadcrumbs', 'Button', 'Card', 'Evidence popover', 'Affiliation', 'Result row', 'Icon'], 'Patterns', 'Utilities', 'Accessibility', 'Contributing', 'Migration'] } },
    controls: { expanded: true },
  },
};
export default preview;
