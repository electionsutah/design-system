import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Demo from './PatternDemo.svelte';
const meta = { title: "Patterns/Election information", component: Demo, tags: ['autodocs'], ...{} } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const AffiliationsAndResults = {};
