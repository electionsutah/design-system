import type { StorybookConfig } from '@storybook/svelte-vite';
const config: StorybookConfig = {
  staticDirs: ['./public'],
  stories: ['../docs/**/*.mdx', '../docs/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/svelte-vite',
  core: { disableTelemetry: true },
  features: { docgenServer: false },
};
export default config;
