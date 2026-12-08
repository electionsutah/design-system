import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Component from '../src/Icon.svelte';
const meta = { title: 'Components/Icon', component: Component, tags: ['autodocs'], parameters: { docs: { description: { component: "Decorative icons from the existing self-hosted Material Symbols subset, plus inline SVG variants. The containing control or adjacent text must supply the accessible name. See THIRD_PARTY_NOTICES.md for font licensing." } } }, args: { name: 'search' } } satisfies Meta<typeof Component>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
